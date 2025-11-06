import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { Activity, Heart, Droplets, Thermometer } from "lucide-react";

interface VitalsData {
  heartRate: number;
  skinConductance: number;
  temperature: number;
  anxietyScore: number;
}

export const VitalsMonitor = () => {
  const [vitals, setVitals] = useState<VitalsData>({
    heartRate: 0,
    skinConductance: 0,
    temperature: 0,
    anxietyScore: 0,
  });

  useEffect(() => {
    const fetchLatestVitals = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: readings } = await supabase
        .from('sensor_readings')
        .select('*')
        .eq('user_id', user.id)
        .order('timestamp', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (readings) {
        setVitals({
          heartRate: readings.heart_rate || 0,
          skinConductance: readings.skin_conductance || 0,
          temperature: readings.temperature || 0,
          anxietyScore: readings.anxiety_score || 0,
        });
      }
    };

    // Fetch initially
    fetchLatestVitals();

    // Subscribe to real-time updates
    const channel = supabase
      .channel('vitals-monitor')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'sensor_readings'
        },
        (payload) => {
          const reading = payload.new;
          setVitals({
            heartRate: reading.heart_rate || 0,
            skinConductance: reading.skin_conductance || 0,
            temperature: reading.temperature || 0,
            anxietyScore: reading.anxiety_score || 0,
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const getHeartRateColor = (hr: number) => {
    if (hr < 60 || hr > 100) return "text-destructive";
    if (hr > 90) return "text-warning";
    return "text-success";
  };

  const getAnxietyColor = (score: number) => {
    if (score >= 7) return "text-destructive";
    if (score >= 4) return "text-warning";
    return "text-success";
  };

  return (
    <Card className="bg-background/95 backdrop-blur-sm border-2">
      <CardContent className="p-4 space-y-3">
        <h3 className="text-sm font-semibold flex items-center gap-2 mb-3">
          <Activity className="h-4 w-4" />
          Live Vitals
        </h3>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5">
              <Heart className={`h-4 w-4 ${getHeartRateColor(vitals.heartRate)}`} />
              <span className="text-xs text-muted-foreground">Heart Rate</span>
            </div>
            <p className={`text-lg font-bold ${getHeartRateColor(vitals.heartRate)}`}>
              {vitals.heartRate || '--'} <span className="text-xs">bpm</span>
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1.5">
              <Droplets className="h-4 w-4 text-primary" />
              <span className="text-xs text-muted-foreground">Skin GSR</span>
            </div>
            <p className="text-lg font-bold text-primary">
              {vitals.skinConductance?.toFixed(2) || '--'} <span className="text-xs">μS</span>
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1.5">
              <Thermometer className="h-4 w-4 text-info" />
              <span className="text-xs text-muted-foreground">Temp</span>
            </div>
            <p className="text-lg font-bold text-info">
              {vitals.temperature?.toFixed(1) || '--'} <span className="text-xs">°F</span>
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1.5">
              <Activity className={`h-4 w-4 ${getAnxietyColor(vitals.anxietyScore)}`} />
              <span className="text-xs text-muted-foreground">Anxiety</span>
            </div>
            <p className={`text-lg font-bold ${getAnxietyColor(vitals.anxietyScore)}`}>
              {vitals.anxietyScore?.toFixed(1) || '--'} <span className="text-xs">/10</span>
            </p>
          </div>
        </div>

        <div className="pt-2 border-t">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Status:</span>
            <span className="text-success font-medium flex items-center gap-1">
              <span className="h-2 w-2 bg-success rounded-full animate-pulse"></span>
              Monitoring
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
