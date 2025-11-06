import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/integrations/supabase/client";
import { ReportActions } from "@/components/ReportActions";
import { 
  Heart, 
  AlertTriangle, 
  CheckCircle, 
  Play, 
  Square, 
  Timer, 
  Activity,
  Eye,
  Headphones,
  RefreshCw,
  FileText,
  ArrowLeft,
  LogOut,
  IndianRupee
} from "lucide-react";
import WalletPaymentDialog from "./WalletPaymentDialog";

interface TherapySessionProps {
  therapyType: string;
  onComplete: () => void;
  onBack: () => void;
}

type SessionPhase = "pre" | "payment" | "active" | "complete";

const TherapySession = ({ therapyType, onComplete, onBack }: TherapySessionProps) => {
  const [phase, setPhase] = useState<SessionPhase>("pre");
  const [sessionTime, setSessionTime] = useState(0);
  const [sessionDuration] = useState(30 * 60); // 30 minutes in seconds
  const [vitals, setVitals] = useState({
    heartRate: 72,
    bloodPressure: "120/80",
    oxygenLevel: 98
  });
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [patientName, setPatientName] = useState("");

  // Get patient name
  useEffect(() => {
    const getPatientName = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setPatientName(user.user_metadata?.full_name || user.email?.split('@')[0] || 'Patient');
      }
    };
    getPatientName();
  }, []);

  // Mock therapy configurations
  const therapyConfig = {
    "light-therapy": {
      name: "Light Therapy",
      instructions: ["Wear protective goggles", "Sit comfortably", "Keep eyes closed during treatment"],
      icon: Eye,
      price: 149
    },
    "phobia-therapy": {
      name: "Phobia Therapy", 
      instructions: ["Wear VR headset", "Follow guided instructions", "Use emergency stop if needed"],
      icon: Headphones,
      price: 249
    },
    "stress-relief": {
      name: "Stress Relief",
      instructions: ["Close your eyes", "Focus on breathing", "Let your mind relax"],
      icon: Heart,
      price: 129
    },
    "pain-management": {
      name: "Pain Management",
      instructions: ["Position comfortably", "Wear monitoring sensors", "Communicate pain levels"],
      icon: Activity,
      price: 199
    }
  };

  const config = therapyConfig[therapyType as keyof typeof therapyConfig] || therapyConfig["light-therapy"];

  // Simulate session timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (phase === "active") {
      interval = setInterval(() => {
        setSessionTime(prev => {
          if (prev >= sessionDuration) {
            setPhase("complete");
            return sessionDuration;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [phase, sessionDuration]);

  // Simulate vital signs monitoring
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (phase === "active") {
      interval = setInterval(() => {
        setVitals(prev => ({
          heartRate: prev.heartRate + (Math.random() - 0.5) * 4,
          bloodPressure: prev.bloodPressure, // Simplified for demo
          oxygenLevel: Math.max(95, Math.min(100, prev.oxygenLevel + (Math.random() - 0.5) * 2))
        }));
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [phase]);

  const handleStartSession = () => {
    setShowPaymentDialog(true);
  };

  const handlePaymentSuccess = () => {
    setPhase("active");
  };

  const handleStopSession = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    
    // Save to session history
    if (user) {
      try {
        await supabase
          .from('session_history')
          .insert({
            user_id: user.id,
            session_type: 'pain_management',
            therapy_name: config.name,
            session_date: new Date().toISOString(),
            duration_minutes: Math.floor(sessionTime / 60),
            status: 'completed',
            vitals_summary: {
              avg_heart_rate: Math.round(vitals.heartRate),
              blood_pressure: vitals.bloodPressure,
              oxygen_saturation: Math.round(vitals.oxygenLevel)
            },
            notes: `${config.name} session completed successfully. Patient vital signs remained stable throughout the session.`
          });
      } catch (error) {
        console.error('Error saving session history:', error);
      }
    }
    
    setPhase("complete");
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const sessionProgress = (sessionTime / sessionDuration) * 100;

  if (phase === "pre") {
    return (
      <div className="min-h-screen bg-gradient-subtle p-4">
        <div className="max-w-4xl mx-auto animate-fade-in">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 bg-gradient-calm rounded-full">
                <config.icon className="h-8 w-8 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">{config.name}</h1>
            <p className="text-muted-foreground">Prepare for your therapy session</p>
          </div>

          {/* Pre-session Instructions */}
          <Card className="shadow-card mb-6">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CheckCircle className="h-6 w-6 text-success" />
                <span>Session Preparation</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {config.instructions.map((instruction, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-success" />
                    <span className="text-sm">{instruction}</span>
                  </div>
                ))}
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-success" />
                  <span className="text-sm">Secure vital monitoring band on wrist</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Emergency Reminder */}
          <Card className="shadow-card border-l-4 border-l-alert mb-6">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="h-6 w-6 text-alert" />
                <div>
                  <p className="font-semibold text-sm">Emergency Stop</p>
                  <p className="text-sm text-muted-foreground">
                    Press the RED button on the left armrest if you need to stop immediately
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex justify-between">
            <Button variant="outline" onClick={onBack} size="lg">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
            <Button variant="default" onClick={handleStartSession} size="lg">
              <IndianRupee className="h-4 w-4 mr-2" />
              Start Session - ₹{config.price}
            </Button>
          </div>
        </div>

        <WalletPaymentDialog
          open={showPaymentDialog}
          onOpenChange={setShowPaymentDialog}
          amount={config.price}
          therapyType={config.name}
          onPaymentSuccess={handlePaymentSuccess}
        />
      </div>
    );
  }

  if (phase === "active") {
    return (
      <div className="min-h-screen bg-gradient-subtle p-4">
        <div className="max-w-4xl mx-auto animate-fade-in">
          {/* Session Header */}
          <Card className="shadow-card mb-6">
            <CardHeader>
              <CardTitle className="text-center text-xl">{config.name} Session</CardTitle>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">
                  {formatTime(sessionTime)}
                </div>
                <Progress value={sessionProgress} className="w-full" />
                <p className="text-sm text-muted-foreground mt-2">
                  {formatTime(sessionDuration - sessionTime)} remaining
                </p>
              </div>
            </CardHeader>
          </Card>

          {/* Vital Signs Monitoring */}
          <Card className="shadow-card mb-6">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="h-6 w-6 text-primary" />
                <span>Real-time Vital Signs</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-clinical-gray rounded-lg">
                  <Heart className="h-8 w-8 text-alert mx-auto mb-2" />
                  <div className="text-2xl font-bold">{Math.round(vitals.heartRate)}</div>
                  <div className="text-sm text-muted-foreground">BPM</div>
                </div>
                <div className="text-center p-4 bg-clinical-gray rounded-lg">
                  <Activity className="h-8 w-8 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold">{vitals.bloodPressure}</div>
                  <div className="text-sm text-muted-foreground">Blood Pressure</div>
                </div>
                <div className="text-center p-4 bg-clinical-gray rounded-lg">
                  <CheckCircle className="h-8 w-8 text-success mx-auto mb-2" />
                  <div className="text-2xl font-bold">{Math.round(vitals.oxygenLevel)}%</div>
                  <div className="text-sm text-muted-foreground">Oxygen Level</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Emergency Stop */}
          <Card className="shadow-card border-l-4 border-l-alert mb-6">
            <CardContent className="p-6 text-center">
              <Button variant="alert" size="lg" onClick={handleStopSession}>
                <Square className="h-6 w-6 mr-2" />
                Emergency Stop Session
              </Button>
              <p className="text-sm text-muted-foreground mt-2">
                Press to immediately terminate the session
              </p>
            </CardContent>
          </Card>

          {/* Session Status */}
          <Card className="shadow-card">
            <CardContent className="p-6 text-center">
              <div className="animate-pulse-therapy">
                <config.icon className="h-16 w-16 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Session in Progress</h3>
                <p className="text-muted-foreground">
                  Relax and follow the guided instructions. Your vitals are being monitored for safety.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (phase === "complete") {
    return (
      <div className="min-h-screen bg-gradient-subtle p-4">
        <div className="max-w-4xl mx-auto animate-fade-in">
          {/* Success Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="p-4 bg-success rounded-full">
                <CheckCircle className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Session Successfully Completed</h1>
            <p className="text-muted-foreground">
              Your {config.name} session has been completed successfully
            </p>
          </div>

          {/* Session Summary */}
          <Card className="shadow-card mb-6">
            <CardHeader>
              <CardTitle>Session Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p><span className="font-semibold">Therapy Type:</span> {config.name}</p>
                  <p><span className="font-semibold">Duration:</span> {formatTime(sessionTime)}</p>
                  <p><span className="font-semibold">Date:</span> {new Date().toLocaleDateString()}</p>
                </div>
                <div className="space-y-2">
                  <p><span className="font-semibold">Average Heart Rate:</span> {Math.round(vitals.heartRate)} BPM</p>
                  <p><span className="font-semibold">Session Status:</span> <span className="text-success">Completed</span></p>
                  <p><span className="font-semibold">Safety Status:</span> <span className="text-success">Normal</span></p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Options */}
          <div className="space-y-4">
            <div className="border-t pt-4">
              <h4 className="font-medium mb-3 text-center">Medical Report Options</h4>
              <ReportActions
                reportType="therapy-session"
                sessionData={{
                  therapyType: config.name,
                  duration: Math.floor(sessionTime / 60),
                  avgHeartRate: Math.round(vitals.heartRate),
                  bloodPressure: vitals.bloodPressure,
                  oxygenLevel: vitals.oxygenLevel,
                  notes: `${config.name} session completed successfully. Patient vital signs remained stable throughout the session. Treatment administered according to protocol.`,
                  recommendations: `Patient tolerated ${config.name} well. Continue with prescribed therapy schedule. Follow-up appointment recommended within 2 weeks to monitor progress and adjust treatment plan as needed.`
                }}
                patientName={patientName}
              />
            </div>
            
            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <Button variant="medical" size="lg" onClick={() => setPhase("pre")}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Restart Session
              </Button>
              <Button variant="outline" size="lg" onClick={onBack}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
              <Button variant="outline" size="lg" onClick={onComplete}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default TherapySession;