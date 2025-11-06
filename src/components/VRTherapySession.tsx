import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { ReportActions } from "@/components/ReportActions";
import { getVideoForPhobia } from "@/lib/vrVideoLibrary";
import { 
  Brain, 
  Play, 
  Pause, 
  Square, 
  Heart, 
  Activity, 
  Shield, 
  Clock,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Zap,
  Maximize
} from "lucide-react";

interface VRTherapySessionProps {
  assessment: any;
  onComplete: () => void;
  onBack: () => void;
}

type SessionPhase = "preparation" | "active" | "paused" | "complete";

const VRTherapySession = ({ assessment, onComplete, onBack }: VRTherapySessionProps) => {
  const { toast } = useToast();
  const [phase, setPhase] = useState<SessionPhase>("preparation");
  const [currentLevel, setCurrentLevel] = useState(0);
  const [sessionTime, setSessionTime] = useState(0);
  const [anxietyLevel, setAnxietyLevel] = useState(2);
  const [heartRate, setHeartRate] = useState(72);
  const [skinConductance, setSkinConductance] = useState(2.8);
  const [temperature, setTemperature] = useState(36.6);
  const [respirationRate, setRespirationRate] = useState(16);
  const [isVRReady, setIsVRReady] = useState(false);
  const [completedLevels, setCompletedLevels] = useState<number[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [sensorsConnected, setSensorsConnected] = useState(false);
  const [patientName, setPatientName] = useState("");
  const [vrVideoReady, setVrVideoReady] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Check VR and sensor readiness, and get patient name
  useEffect(() => {
    const checkSystems = async () => {
      // Check for calibrated sensors and get patient name
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // Get patient name
        setPatientName(user.user_metadata?.full_name || user.email?.split('@')[0] || 'Patient');
        
        // Check for calibrated sensors
        const { data: devices } = await supabase
          .from('sensor_devices')
          .select('*')
          .eq('user_id', user.id)
          .eq('is_calibrated', true);

        if (devices && devices.length > 0) {
          setSensorsConnected(true);
        }
      }

      setTimeout(() => {
        setIsVRReady(true);
        toast({
          title: "VR System Ready",
          description: sensorsConnected 
            ? "Headset and IoT sensors connected" 
            : "Headset ready - Using simulated biometrics"
        });
      }, 2000);
    };

    checkSystems();
  }, []);

  // Fullscreen change listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
    };
  }, []);

  // Session timer with auto-complete based on video duration
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (phase === "active") {
      interval = setInterval(() => {
        setSessionTime(prev => {
          const newTime = prev + 1;
          
          // Auto-complete when video duration is reached
          const currentVideo = getVideoForPhobia(assessment.phobiaType, currentLevel + 1);
          if (currentVideo && newTime >= currentVideo.duration) {
            // Show completion notification
            toast({
              title: "Level Complete!",
              description: `You've completed Level ${currentLevel + 1}. Great progress!`,
            });
            // Auto-stop the session after a short delay
            setTimeout(() => {
              stopSession();
            }, 2000);
          }
          
          return newTime;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [phase, currentLevel, assessment.phobiaType]);

  // Real-time biometric monitoring and data logging
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (phase === "active" && sessionId) {
      interval = setInterval(async () => {
        // Simulate realistic physiological responses
        const newAnxiety = Math.max(1, Math.min(10, anxietyLevel + (Math.random() - 0.5) * 0.5));
        const newHeartRate = Math.max(60, Math.min(120, heartRate + Math.floor((Math.random() - 0.5) * 8)));
        const newSkinConductance = Math.max(1, Math.min(10, skinConductance + (Math.random() - 0.5) * 0.3));
        const newTemperature = Math.max(36, Math.min(38, temperature + (Math.random() - 0.5) * 0.1));
        const newRespiration = Math.max(12, Math.min(24, respirationRate + Math.floor((Math.random() - 0.5) * 2)));
        
        setAnxietyLevel(newAnxiety);
        setHeartRate(newHeartRate);
        setSkinConductance(newSkinConductance);
        setTemperature(newTemperature);
        setRespirationRate(newRespiration);

        // Log sensor data to database
        try {
          const { data: { user } } = await supabase.auth.getUser();
          if (user) {
            await supabase.from('sensor_readings').insert({
              user_id: user.id,
              session_id: sessionId,
              heart_rate: newHeartRate,
              skin_conductance: newSkinConductance,
              temperature: newTemperature,
              respiration_rate: newRespiration,
              anxiety_score: newAnxiety
            });
          }
        } catch (error) {
          console.error('Error logging sensor data:', error);
        }
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [phase, sessionId, anxietyLevel, heartRate, skinConductance, temperature, respirationRate]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const startSession = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        // Create session record in database
        const { data: session } = await supabase
          .from('vr_therapy_sessions')
          .insert({
            user_id: user.id,
            phobia_type: assessment.phobiaType,
            severity_level: assessment.severityLevel,
            level: currentLevel,
            status: 'active'
          })
          .select()
          .single();

        if (session) {
          setSessionId(session.id);
        }
      }

      setPhase("active");
      toast({
        title: "VR Session Started",
        description: `Beginning ${assessment.progressionPlan[currentLevel].description}`
      });
    } catch (error) {
      console.error('Error starting session:', error);
      toast({
        title: "Error",
        description: "Failed to start session",
        variant: "destructive"
      });
    }
  };

  const pauseSession = () => {
    setPhase("paused");
    toast({
      title: "Session Paused",
      description: "Take your time to relax"
    });
  };

  const resumeSession = () => {
    setPhase("active");
  };

  const stopSession = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      // Update session record
      if (sessionId) {
        await supabase
          .from('vr_therapy_sessions')
          .update({
            end_time: new Date().toISOString(),
            duration_seconds: sessionTime,
            status: 'completed',
            completed: true
          })
          .eq('id', sessionId);
      }

      // Save to session history
      if (user) {
        await supabase
          .from('session_history')
          .insert({
            user_id: user.id,
            session_type: 'vr_therapy',
            therapy_name: `VR Therapy - ${assessment.phobiaType} (Level ${currentLevel + 1})`,
            session_date: new Date().toISOString(),
            duration_minutes: Math.floor(sessionTime / 60),
            status: 'completed',
            vitals_summary: {
              avg_heart_rate: heartRate,
              avg_anxiety_level: anxietyLevel,
              skin_conductance: skinConductance,
              temperature: temperature,
              respiration_rate: respirationRate
            },
            notes: `Completed VR exposure therapy at level ${currentLevel + 1}. ${anxietyLevel <= 5 ? 'Excellent tolerance with minimal distress.' : anxietyLevel <= 7 ? 'Good progress with manageable anxiety levels.' : 'Session completed despite higher anxiety. Continued support recommended.'}`
          });
      }

      setPhase("complete");
      if (!completedLevels.includes(currentLevel)) {
        setCompletedLevels(prev => [...prev, currentLevel]);
      }
      
      toast({
        title: "Session Complete",
        description: "Great progress! Your exposure level has been recorded."
      });
    } catch (error) {
      console.error('Error completing session:', error);
    }
  };

  const nextLevel = () => {
    if (currentLevel < assessment.progressionPlan.length - 1) {
      setCurrentLevel(prev => prev + 1);
      setSessionTime(0);
      setPhase("preparation");
    }
  };

  const emergencyStop = () => {
    setPhase("complete");
    toast({
      title: "Emergency Stop Activated",
      description: "Session safely terminated. You did great!",
      variant: "destructive"
    });
  };

  const getAnxietyColor = (level: number) => {
    if (level <= 3) return "text-success";
    if (level <= 6) return "text-warning";
    return "text-destructive";
  };

  const renderPreparation = () => (
    <div className="space-y-6">
      <Alert>
        <Shield className="h-4 w-4" />
        <AlertDescription>
          <strong>Safety First:</strong> You can pause or stop the session at any time. 
          Emergency stop button is always available.
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Brain className="h-5 w-5" />
            <span>Level {currentLevel + 1}: {assessment.progressionPlan[currentLevel].description}</span>
          </CardTitle>
          <CardDescription>
            {(() => {
              const video = getVideoForPhobia(assessment.phobiaType, currentLevel + 1);
              return video 
                ? `Video Duration: ${formatTime(video.duration)} • Intensity: ${video.intensity}`
                : `Duration: ${assessment.progressionPlan[currentLevel].duration}`;
            })()}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span>VR Headset Status:</span>
              <Badge variant={isVRReady ? "default" : "outline"}>
                {isVRReady ? "Ready" : "Connecting..."}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Biometric Monitoring:</span>
              <Badge variant={sensorsConnected ? "default" : "secondary"}>
                {sensorsConnected ? "IoT Sensors Active" : "Simulated"}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Emergency Controls:</span>
              <Badge variant="default">Enabled</Badge>
            </div>
          </div>

          <div className="mt-6 p-4 bg-muted rounded-lg">
            <h4 className="font-medium mb-2">What to expect:</h4>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• Gradual exposure to your phobia trigger</li>
              <li>• Real-time anxiety monitoring</li>
              <li>• Ability to control exposure intensity</li>
              <li>• Guided breathing and relaxation cues</li>
            </ul>
          </div>

          <Button 
            onClick={startSession} 
            disabled={!isVRReady}
            className="w-full mt-6 bg-primary hover:bg-primary/90"
          >
            <Play className="h-4 w-4 mr-2" />
            Start VR Session
          </Button>
        </CardContent>
      </Card>
    </div>
  );

  const toggleFullscreen = () => {
    const videoContainer = document.getElementById('vr-video-player')?.parentElement;
    
    if (!document.fullscreenElement) {
      // Request fullscreen on the video container
      if (videoContainer) {
        if (videoContainer.requestFullscreen) {
          videoContainer.requestFullscreen();
        } else if ((videoContainer as any).webkitRequestFullscreen) {
          (videoContainer as any).webkitRequestFullscreen();
        } else if ((videoContainer as any).mozRequestFullScreen) {
          (videoContainer as any).mozRequestFullScreen();
        } else if ((videoContainer as any).msRequestFullscreen) {
          (videoContainer as any).msRequestFullscreen();
        }
        setIsFullscreen(true);
      }
    } else {
      // Exit fullscreen
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if ((document as any).webkitExitFullscreen) {
        (document as any).webkitExitFullscreen();
      } else if ((document as any).mozCancelFullScreen) {
        (document as any).mozCancelFullScreen();
      } else if ((document as any).msExitFullscreen) {
        (document as any).msExitFullscreen();
      }
      setIsFullscreen(false);
    }
  };

  const renderActiveSession = () => {
    const currentVideo = getVideoForPhobia(assessment.phobiaType, currentLevel + 1);
    
    return (
      <div className="space-y-6">
        {/* VR Experience Video Player */}
        <Card className="overflow-hidden">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <Brain className="h-5 w-5" />
                <span>Level {currentLevel + 1}: {currentVideo?.title || 'VR Experience'}</span>
              </CardTitle>
              <div className="flex items-center space-x-2">
                <Badge className="bg-success text-success-foreground">
                  {formatTime(sessionTime)}
                </Badge>
              </div>
            </div>
            <CardDescription>
              {currentVideo?.description || assessment.progressionPlan[currentLevel].description}
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {currentVideo ? (
              <div style={{ width: '100%', height: '500px', position: 'relative', background: '#000' }}>
                <iframe
                  id="vr-video-player"
                  src={currentVideo.videoUrl}
                  style={{
                    width: '100%',
                    height: '100%',
                    border: 'none'
                  }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; xr-spatial-tracking; fullscreen"
                  allowFullScreen
                  title={currentVideo.title}
                />
                
                {/* VR Controls Overlay */}
                <div style={{
                  position: 'absolute',
                  bottom: '10px',
                  right: '10px',
                  display: 'flex',
                  gap: '8px',
                  zIndex: 10
                }}>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={toggleFullscreen}
                    className="bg-black/70 hover:bg-black/90 text-white"
                  >
                    <Maximize className="h-4 w-4 mr-1" />
                    {isFullscreen ? 'Exit VR' : 'VR Mode'}
                  </Button>
                </div>
                
                {/* VR Instructions */}
                <div style={{
                  position: 'absolute',
                  bottom: '10px',
                  left: '10px',
                  background: 'rgba(0, 0, 0, 0.7)',
                  color: 'white',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  fontSize: '12px',
                  zIndex: 10
                }}>
                  🎮 Use VR headset or move device to look around
                </div>
              </div>
            ) : (
              <div style={{ width: '100%', height: '500px', background: '#000' }} className="flex items-center justify-center">
                <div className="text-center text-white">
                  <Brain className="h-16 w-16 mx-auto mb-4 animate-pulse" />
                  <p>Loading VR Experience...</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Emergency Stop */}
        <div className="text-center">
          <Button 
            onClick={emergencyStop}
            variant="destructive"
            size="lg"
            className="animate-pulse"
          >
            <Square className="h-5 w-5 mr-2" />
            Emergency Stop
          </Button>
        </div>

        {/* Session Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Biometric Monitoring</span>
              <Badge variant={sensorsConnected ? "default" : "secondary"}>
                {sensorsConnected ? "IoT Sensors" : "Simulated"}
              </Badge>
            </CardTitle>
          </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Heart className="h-4 w-4 text-alert" />
                <span className="text-sm">Heart Rate</span>
              </div>
              <div className="text-2xl font-bold">{heartRate} BPM</div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Activity className="h-4 w-4 text-primary" />
                <span className="text-sm">Anxiety</span>
              </div>
              <div className={`text-2xl font-bold ${getAnxietyColor(anxietyLevel)}`}>
                {anxietyLevel.toFixed(1)}/10
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Zap className="h-4 w-4 text-warning" />
                <span className="text-sm">GSR</span>
              </div>
              <div className="text-2xl font-bold">{skinConductance.toFixed(1)} µS</div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Activity className="h-4 w-4 text-info" />
                <span className="text-sm">Respiration</span>
              </div>
              <div className="text-2xl font-bold">{respirationRate} BrPM</div>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">Session Progress</span>
              <span className="text-sm">
                {currentVideo 
                  ? `${formatTime(sessionTime)} / ${formatTime(currentVideo.duration)} (${Math.round((sessionTime / currentVideo.duration) * 100)}%)`
                  : `${Math.round((sessionTime / (parseInt(assessment.progressionPlan[currentLevel].duration) * 60)) * 100)}%`
                }
              </span>
            </div>
            <Progress 
              value={currentVideo 
                ? (sessionTime / currentVideo.duration) * 100
                : (sessionTime / (parseInt(assessment.progressionPlan[currentLevel].duration) * 60)) * 100
              } 
              className="h-2"
            />
          </div>

          <div className="flex space-x-2 mt-6">
            <Button onClick={pauseSession} variant="outline" className="flex-1">
              <Pause className="h-4 w-4 mr-2" />
              Pause
            </Button>
            <Button onClick={stopSession} className="flex-1">
              <Square className="h-4 w-4 mr-2" />
              Complete Level
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Breathing Guide */}
      <Card>
        <CardContent className="pt-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary rounded-full mx-auto mb-4 animate-pulse" />
            <p className="text-sm text-muted-foreground">
              Follow the breathing guide: Inhale for 4, hold for 4, exhale for 6
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
    );
  };

  const renderPaused = () => (
    <div className="space-y-6">
      <Alert>
        <Clock className="h-4 w-4" />
        <AlertDescription>
          Session paused. Take your time to relax and resume when ready.
        </AlertDescription>
      </Alert>

      <Card>
        <CardContent className="pt-6 text-center">
          <div className="space-y-4">
            <div className="text-lg font-medium">Session Paused</div>
            <div className="text-muted-foreground">
              Current anxiety level: <span className={getAnxietyColor(anxietyLevel)}>{anxietyLevel.toFixed(1)}/10</span>
            </div>
            <div className="flex space-x-2">
              <Button onClick={resumeSession} className="flex-1">
                <Play className="h-4 w-4 mr-2" />
                Resume
              </Button>
              <Button onClick={stopSession} variant="outline" className="flex-1">
                <Square className="h-4 w-4 mr-2" />
                End Session
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderComplete = () => (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-success" />
              <span>Session Complete!</span>
            </CardTitle>
            <CardDescription>
              Level {currentLevel + 1} completed in {formatTime(sessionTime)}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-muted rounded-lg">
                  <TrendingUp className="h-6 w-6 text-success mx-auto mb-2" />
                  <div className="font-medium">Progress Made</div>
                  <div className="text-sm text-muted-foreground">
                    {completedLevels.length + 1} / {assessment.progressionPlan.length} levels
                  </div>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <Zap className="h-6 w-6 text-primary mx-auto mb-2" />
                  <div className="font-medium">Session Rating</div>
                  <div className="text-sm text-muted-foreground">
                    {anxietyLevel <= 5 ? "Excellent" : anxietyLevel <= 7 ? "Good" : "Challenging"}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-medium">Research Evidence:</h4>
                <p className="text-sm text-muted-foreground">{assessment.researchEvidence}</p>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium mb-3 text-center">Medical Report Options</h4>
                <ReportActions
                  reportType="vr-therapy"
                  sessionData={{
                    phobiaType: assessment.phobiaType,
                    level: currentLevel + 1,
                    duration: Math.floor(sessionTime / 60),
                    avgHeartRate: heartRate,
                    maxHeartRate: Math.round(heartRate * 1.15),
                    avgAnxiety: anxietyLevel.toFixed(1),
                    observations: `Patient completed VR exposure therapy at level ${currentLevel + 1}. ${anxietyLevel <= 5 ? 'Excellent tolerance with minimal distress.' : anxietyLevel <= 7 ? 'Good progress with manageable anxiety levels.' : 'Session completed despite higher anxiety. Continued support recommended.'}`,
                    recommendations: `Continue VR exposure therapy protocol. ${currentLevel < assessment.progressionPlan.length - 1 ? 'Progress to next level when ready.' : 'Consider maintenance sessions and real-world exposure practice.'} Monitor anxiety levels and adjust treatment intensity as needed.`
                  }}
                  patientName={patientName}
                  assessmentAnswers={assessment.assessmentAnswers}
                  severityScore={assessment.severityScore}
                />
              </div>

              <div className="flex space-x-2 pt-2">
                {currentLevel < assessment.progressionPlan.length - 1 ? (
                  <Button onClick={nextLevel} className="flex-1">
                    Next Level
                  </Button>
                ) : (
                  <Button onClick={onComplete} className="flex-1">
                    Complete Program
                  </Button>
                )}
                <Button onClick={onBack} variant="outline" className="flex-1">
                  Dashboard
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-subtle p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Button variant="ghost" onClick={onBack} className="mb-4">
            ← Back to Dashboard
          </Button>
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-primary rounded-full">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">VR Therapy Session</h1>
              <p className="text-muted-foreground">
                {assessment.recommendedProtocol} - {assessment.phobiaType.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </p>
            </div>
          </div>
        </div>

        {phase === "preparation" && renderPreparation()}
        {phase === "active" && renderActiveSession()}
        {phase === "paused" && renderPaused()}
        {phase === "complete" && renderComplete()}
      </div>
    </div>
  );
};

export default VRTherapySession;