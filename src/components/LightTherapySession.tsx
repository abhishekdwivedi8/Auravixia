import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Zap, Clock, Play, Pause, StopCircle, CheckCircle, Info } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { ReportActions } from '@/components/ReportActions';

interface LightTherapyRecommendation {
  therapyType: string;
  wavelength: string;
  duration: string;
  frequency: string;
  researchEvidence: string;
  therapeuticBenefits: string[];
  contraindications?: string[];
}

interface LightTherapySessionProps {
  concern: string;
  therapy: LightTherapyRecommendation;
  onComplete: () => void;
  onBack: () => void;
  skinAnalysisData?: {
    analyzedImageUrl?: string;
    skinAnalysis?: any;
  };
}

const LightTherapySession: React.FC<LightTherapySessionProps> = ({
  concern,
  therapy,
  onComplete,
  onBack,
  skinAnalysisData,
}) => {
  const [sessionState, setSessionState] = useState<'ready' | 'running' | 'paused' | 'completed' | 'stopped'>('ready');
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [totalTime, setTotalTime] = useState(0);
  const [patientName, setPatientName] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    // Parse duration (e.g., "15-20 minutes per session" -> use middle value)
    const durationMatch = therapy.duration.match(/(\d+)(-(\d+))?/);
    if (durationMatch) {
      const min = parseInt(durationMatch[1]);
      const max = durationMatch[3] ? parseInt(durationMatch[3]) : min;
      const avgMinutes = Math.round((min + max) / 2);
      const seconds = avgMinutes * 60;
      setTimeRemaining(seconds);
      setTotalTime(seconds);
    }
    
    const getPatientName = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setPatientName(user.user_metadata?.full_name || user.email?.split('@')[0] || 'Patient');
      }
    };
    getPatientName();
  }, [therapy.duration]);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (sessionState === 'running' && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            setSessionState('completed');
            
            // Save to session history with skin analysis data
            (async () => {
              const { data: { user } } = await supabase.auth.getUser();
              if (user) {
                try {
                  await supabase
                    .from('session_history')
                    .insert({
                      user_id: user.id,
                      session_type: 'light_therapy',
                      therapy_name: therapy.therapyType,
                      session_date: new Date().toISOString(),
                      duration_minutes: Math.floor(totalTime / 60),
                      status: 'completed',
                      notes: `Light therapy session completed using ${therapy.wavelength} wavelength for ${concern}.`
                    });
                } catch (error) {
                  console.error('Error saving session history:', error);
                }
              }
            })();
            
            toast({
              title: "Session Complete!",
              description: "Your light therapy session has finished.",
            });
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [sessionState, timeRemaining, toast]);

  const startSession = () => {
    setSessionState('running');
    toast({
      title: "Session Started",
      description: "Your light therapy session is now active.",
    });
  };

  const pauseSession = () => {
    setSessionState('paused');
    toast({
      title: "Session Paused",
      description: "Your session has been paused.",
    });
  };

  const resumeSession = () => {
    setSessionState('running');
  };

  const stopSession = async () => {
    const completedTime = totalTime - timeRemaining;
    setSessionState('stopped');
    
    // Save partial session to history
    const { data: { user } } = await supabase.auth.getUser();
    if (user && completedTime > 0) {
      try {
        await supabase
          .from('session_history')
          .insert({
            user_id: user.id,
            session_type: 'light_therapy',
            therapy_name: therapy.therapyType,
            session_date: new Date().toISOString(),
            duration_minutes: Math.floor(completedTime / 60),
            status: 'stopped_early',
            notes: `Light therapy session stopped early. Completed ${Math.floor(completedTime / 60)} minutes of ${Math.floor(totalTime / 60)} minutes using ${therapy.wavelength} wavelength for ${concern}.`
          });
      } catch (error) {
        console.error('Error saving session history:', error);
      }
    }
    
    toast({
      title: "Session Stopped",
      description: "Your session data has been saved. You can view the report below.",
    });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = totalTime > 0 ? ((totalTime - timeRemaining) / totalTime) * 100 : 0;

  const getWavelengthColor = (wavelength: string) => {
    if (wavelength.includes('415') || wavelength.toLowerCase().includes('blue')) return 'bg-blue-500';
    if (wavelength.includes('630') || wavelength.includes('660') || wavelength.toLowerCase().includes('red')) return 'bg-red-500';
    if (wavelength.includes('525') || wavelength.includes('550') || wavelength.toLowerCase().includes('green')) return 'bg-green-500';
    if (wavelength.includes('590') || wavelength.toLowerCase().includes('yellow')) return 'bg-yellow-500';
    if (wavelength.includes('810') || wavelength.includes('850') || wavelength.toLowerCase().includes('infrared')) return 'bg-rose-800';
    return 'bg-gradient-to-r from-blue-500 via-green-500 to-red-500';
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <Button onClick={onBack} variant="outline">
            ← Back to Analysis
          </Button>
        </div>

        <Alert className="mb-6">
          <Info className="h-4 w-4" />
          <AlertDescription>
            Position yourself comfortably 12-18 inches from your screen. This simulation provides educational guidance about light therapy protocols.
          </AlertDescription>
        </Alert>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              {therapy.therapyType}
            </CardTitle>
            <CardDescription>
              Treating: {concern} • Wavelength: {therapy.wavelength}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Light visualization */}
            <div className="relative h-64 rounded-lg overflow-hidden border-4 border-primary">
              <div 
                className={`absolute inset-0 ${getWavelengthColor(therapy.wavelength)} transition-opacity duration-1000 ${
                  sessionState === 'running' ? 'animate-pulse opacity-80' : 'opacity-40'
                }`}
              />
              <div className="absolute inset-0 flex items-center justify-center text-white text-6xl font-bold drop-shadow-lg">
                {formatTime(timeRemaining)}
              </div>
            </div>

            {/* Progress bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Progress</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-3" />
            </div>

            {/* Controls */}
            <div className="flex gap-3">
              {sessionState === 'ready' && (
                <Button onClick={startSession} className="flex-1" size="lg">
                  <Play className="h-5 w-5 mr-2" />
                  Start Session
                </Button>
              )}

              {sessionState === 'running' && (
                <>
                  <Button onClick={pauseSession} className="flex-1" size="lg" variant="outline">
                    <Pause className="h-5 w-5 mr-2" />
                    Pause
                  </Button>
                  <Button onClick={stopSession} variant="destructive" size="lg">
                    <StopCircle className="h-5 w-5 mr-2" />
                    Stop
                  </Button>
                </>
              )}

              {sessionState === 'paused' && (
                <>
                  <Button onClick={resumeSession} className="flex-1" size="lg">
                    <Play className="h-5 w-5 mr-2" />
                    Resume
                  </Button>
                  <Button onClick={stopSession} variant="destructive" size="lg">
                    <StopCircle className="h-5 w-5 mr-2" />
                    Stop
                  </Button>
                </>
              )}

              {(sessionState === 'completed' || sessionState === 'stopped') && (
                <Button onClick={onComplete} className="w-full" size="lg">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  {sessionState === 'completed' ? 'Complete Session' : 'Return to Dashboard'}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Research Evidence */}
        <Card className="mb-6 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="h-5 w-5 text-primary" />
              Research Evidence
            </CardTitle>
            <CardDescription>Scientific basis for this therapy protocol</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed">{therapy.researchEvidence}</p>
          </CardContent>
        </Card>

        {/* Therapy details */}
        <Card>
          <CardHeader>
            <CardTitle>Session Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="font-medium text-sm">Duration</p>
                  <p className="text-sm text-muted-foreground">{therapy.duration}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="font-medium text-sm">Frequency</p>
                  <p className="text-sm text-muted-foreground">{therapy.frequency}</p>
                </div>
              </div>
            </div>

            <div>
              <p className="font-medium mb-2">Therapeutic Benefits</p>
              <div className="flex flex-wrap gap-2">
                {therapy.therapeuticBenefits.map((benefit, idx) => (
                  <Badge key={idx} variant="secondary">
                    {benefit}
                  </Badge>
                ))}
              </div>
            </div>

            {therapy.contraindications && therapy.contraindications.length > 0 && (
              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  <p className="font-medium mb-1">Contraindications:</p>
                  <ul className="list-disc list-inside text-sm">
                    {therapy.contraindications.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Report Actions - Available after session completion or early stop */}
        {(sessionState === 'completed' || sessionState === 'stopped') && (
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-success" />
                {sessionState === 'completed' ? 'Generate Medical Report' : 'Session Report'}
              </CardTitle>
              <CardDescription>
                {sessionState === 'completed' 
                  ? 'View, download, or email your therapy session report'
                  : 'Your session was stopped early. View, download, or email your partial session report'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ReportActions
                reportType="light-therapy"
                sessionData={{
                  therapyType: therapy.therapyType,
                  wavelength: therapy.wavelength,
                  duration: therapy.duration,
                  concern: concern,
                  notes: sessionState === 'completed' 
                    ? `Light therapy session completed using ${therapy.wavelength} wavelength for ${therapy.duration}. Treatment administered according to protocol for ${concern}.`
                    : `Light therapy session stopped early. Completed ${Math.floor((totalTime - timeRemaining) / 60)} minutes of ${Math.floor(totalTime / 60)} minutes planned using ${therapy.wavelength} wavelength for ${concern}.`,
                  recommendations: `Continue light therapy protocol at ${therapy.frequency}. ${therapy.therapeuticBenefits.join(', ')}. Follow-up recommended to monitor progress.`,
                  skinAnalysis: skinAnalysisData?.skinAnalysis,
                  analyzedImageUrl: skinAnalysisData?.analyzedImageUrl,
                  sessionStatus: sessionState
                }}
                patientName={patientName}
              />
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default LightTherapySession;
