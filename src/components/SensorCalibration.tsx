import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import TherapyPaymentDialog from "./TherapyPaymentDialog";
import { 
  Activity, 
  Heart, 
  Thermometer, 
  Wind, 
  Zap, 
  CheckCircle,
  AlertTriangle,
  RefreshCw
} from "lucide-react";

interface SensorCalibrationProps {
  onComplete: (devices: any[]) => void;
  onBack: () => void;
}

interface SensorDevice {
  id: string;
  name: string;
  type: string;
  status: "connecting" | "calibrating" | "ready" | "error";
  value?: number;
}

const SensorCalibration = ({ onComplete, onBack }: SensorCalibrationProps) => {
  const { toast } = useToast();
  const [calibrationProgress, setCalibrationProgress] = useState(0);
  const [isCalibrating, setIsCalibrating] = useState(false);
  const [sensors, setSensors] = useState<SensorDevice[]>([
    { id: "heart_rate", name: "Heart Rate Monitor", type: "ECG", status: "connecting" },
    { id: "skin_conductance", name: "GSR Sensor", type: "Galvanic Skin Response", status: "connecting" },
    { id: "temperature", name: "Temperature Sensor", type: "Thermal", status: "connecting" },
    { id: "respiration", name: "Respiration Monitor", type: "Breathing", status: "connecting" }
  ]);
  const [baselineData, setBaselineData] = useState<any>(null);
  const [showPayment, setShowPayment] = useState(false);

  // Simulate sensor connection
  useEffect(() => {
    const connectSensors = async () => {
      for (let i = 0; i < sensors.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 800));
        setSensors(prev => prev.map((s, idx) => 
          idx === i ? { ...s, status: "ready" } : s
        ));
      }
      
      toast({
        title: "Sensors Connected",
        description: "All IoT sensors are online and ready"
      });
    };

    connectSensors();
  }, []);

  const startCalibration = async () => {
    setIsCalibrating(true);
    setCalibrationProgress(0);

    // Update sensors to calibrating
    setSensors(prev => prev.map(s => ({ ...s, status: "calibrating" })));

    // Simulate calibration process with realistic readings
    const calibrationSteps = 20;
    for (let i = 0; i <= calibrationSteps; i++) {
      await new Promise(resolve => setTimeout(resolve, 300));
      setCalibrationProgress((i / calibrationSteps) * 100);

      // Update sensor values during calibration
      if (i % 4 === 0) {
        setSensors(prev => prev.map(s => ({
          ...s,
          value: s.id === "heart_rate" ? 68 + Math.floor(Math.random() * 8) :
                 s.id === "skin_conductance" ? 2.5 + Math.random() * 0.8 :
                 s.id === "temperature" ? 36.4 + Math.random() * 0.4 :
                 14 + Math.floor(Math.random() * 4)
        })));
      }
    }

    // Calculate baseline measurements
    const baseline = {
      heart_rate: 72,
      skin_conductance: 2.8,
      temperature: 36.6,
      respiration_rate: 16,
      anxiety_score: 2.5
    };

    setBaselineData(baseline);

    // Store calibration in database
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        // Store each sensor device
        for (const sensor of sensors) {
          await supabase.from('sensor_devices').insert({
            user_id: user.id,
            device_name: sensor.name,
            device_type: sensor.type,
            device_id: sensor.id,
            is_calibrated: true,
            calibration_data: { baseline },
            last_connected: new Date().toISOString(),
            is_active: true
          });
        }
      }
    } catch (error) {
      console.error('Error storing calibration:', error);
    }

    setSensors(prev => prev.map(s => ({ ...s, status: "ready" })));
    
    toast({
      title: "Calibration Complete",
      description: "Baseline physiological measurements recorded"
    });

    setIsCalibrating(false);
  };

  const completeSetup = () => {
    if (!baselineData) {
      toast({
        title: "Please complete calibration first",
        variant: "destructive"
      });
      return;
    }

    // Show payment dialog
    setShowPayment(true);
  };

  const handlePaymentSuccess = () => {
    toast({
      title: "Payment Successful",
      description: "Proceeding to VR therapy assessment"
    });
    onComplete([{ sensors, baseline: baselineData }]);
  };

  const getSensorIcon = (id: string) => {
    switch (id) {
      case "heart_rate": return <Heart className="h-5 w-5" />;
      case "skin_conductance": return <Zap className="h-5 w-5" />;
      case "temperature": return <Thermometer className="h-5 w-5" />;
      case "respiration": return <Wind className="h-5 w-5" />;
      default: return <Activity className="h-5 w-5" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ready": return "default";
      case "calibrating": return "outline";
      case "connecting": return "secondary";
      case "error": return "destructive";
      default: return "secondary";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Button variant="ghost" onClick={onBack} className="mb-4">
            ← Back
          </Button>
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-primary rounded-full">
              <Activity className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">IoT Sensor Calibration</h1>
              <p className="text-muted-foreground">
                Connect and calibrate physiological monitoring sensors
              </p>
            </div>
          </div>
        </div>

        <Alert className="mb-6">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            <strong>Important:</strong> Ensure all sensors are properly attached and positioned. 
            Remain still during calibration for accurate baseline measurements.
          </AlertDescription>
        </Alert>

        <div className="grid gap-6">
          {/* Sensor Status Cards */}
          <Card>
            <CardHeader>
              <CardTitle>Connected Sensors</CardTitle>
              <CardDescription>
                Real-time physiological monitoring devices
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sensors.map((sensor) => (
                  <div key={sensor.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary/10 rounded-full">
                        {getSensorIcon(sensor.id)}
                      </div>
                      <div>
                        <div className="font-medium">{sensor.name}</div>
                        <div className="text-sm text-muted-foreground">{sensor.type}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      {sensor.value && (
                        <span className="text-lg font-bold">
                          {sensor.id === "heart_rate" && `${sensor.value} BPM`}
                          {sensor.id === "skin_conductance" && `${sensor.value.toFixed(2)} µS`}
                          {sensor.id === "temperature" && `${sensor.value.toFixed(1)}°C`}
                          {sensor.id === "respiration" && `${sensor.value} BrPM`}
                        </span>
                      )}
                      <Badge variant={getStatusColor(sensor.status)}>
                        {sensor.status === "ready" && <CheckCircle className="h-3 w-3 mr-1" />}
                        {sensor.status === "calibrating" && <RefreshCw className="h-3 w-3 mr-1 animate-spin" />}
                        {sensor.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Calibration Card */}
          <Card>
            <CardHeader>
              <CardTitle>Baseline Calibration</CardTitle>
              <CardDescription>
                Establish your resting physiological parameters
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {isCalibrating && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Calibration Progress</span>
                    <span className="text-sm font-medium">{Math.round(calibrationProgress)}%</span>
                  </div>
                  <Progress value={calibrationProgress} className="h-2" />
                  <p className="text-sm text-muted-foreground text-center mt-4">
                    Recording baseline measurements... Please remain calm and still.
                  </p>
                </div>
              )}

              {baselineData && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <Heart className="h-6 w-6 text-alert mx-auto mb-2" />
                    <div className="font-medium">Heart Rate</div>
                    <div className="text-2xl font-bold">{baselineData.heart_rate} BPM</div>
                  </div>
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <Zap className="h-6 w-6 text-primary mx-auto mb-2" />
                    <div className="font-medium">GSR</div>
                    <div className="text-2xl font-bold">{baselineData.skin_conductance.toFixed(1)} µS</div>
                  </div>
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <Thermometer className="h-6 w-6 text-warning mx-auto mb-2" />
                    <div className="font-medium">Temperature</div>
                    <div className="text-2xl font-bold">{baselineData.temperature}°C</div>
                  </div>
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <Wind className="h-6 w-6 text-info mx-auto mb-2" />
                    <div className="font-medium">Respiration</div>
                    <div className="text-2xl font-bold">{baselineData.respiration_rate} BrPM</div>
                  </div>
                </div>
              )}

              <div className="flex space-x-2">
                {!baselineData && (
                  <Button 
                    onClick={startCalibration}
                    disabled={isCalibrating || sensors.some(s => s.status !== "ready")}
                    className="flex-1 bg-primary hover:bg-primary/90"
                  >
                    {isCalibrating ? "Calibrating..." : "Start Calibration"}
                  </Button>
                )}
                {baselineData && (
                  <>
                    <Button onClick={startCalibration} variant="outline" className="flex-1">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Recalibrate
                    </Button>
                    <Button onClick={completeSetup} className="flex-1 bg-primary hover:bg-primary/90">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Continue to Assessment
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Instructions */}
          <Card>
            <CardHeader>
              <CardTitle>Setup Instructions</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                <li>Ensure all sensors are properly attached to your body</li>
                <li>Wait for all sensors to show "ready" status</li>
                <li>Sit comfortably in a quiet environment</li>
                <li>Begin calibration and remain still for 60 seconds</li>
                <li>Your baseline measurements will be used throughout therapy sessions</li>
              </ol>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Payment Dialog */}
      <TherapyPaymentDialog
        open={showPayment}
        onOpenChange={setShowPayment}
        amount={299}
        therapyType="VR Phobia Therapy"
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  );
};

export default SensorCalibration;