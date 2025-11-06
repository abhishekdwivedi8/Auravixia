import { useState, useEffect } from "react";
import AuthPage from "@/components/AuthPage";
import IntakeQuestionnaire from "@/components/IntakeQuestionnaire";
import ConsentPage from "@/components/ConsentPage";
import Dashboard from "@/components/Dashboard";
import TherapySession from "@/components/TherapySession";
import { SkinAnalysis } from "@/components/SkinAnalysis";
import LightTherapySession from "@/components/LightTherapySession";
import PhobiaAssessment from "@/components/PhobiaAssessment";
import VRTherapySession from "@/components/VRTherapySession";
import SensorCalibration from "@/components/SensorCalibration";
import { SoundTherapySession } from "@/components/SoundTherapySession";
import WalletDashboard from "@/components/WalletDashboard";
import { supabase } from "@/integrations/supabase/client";
import { LanguageProvider } from "@/contexts/LanguageContext";

type AppState = "auth" | "questionnaire" | "consent" | "dashboard" | "therapy" | "skin-analysis" | "light-therapy-session" | "phobia-assessment" | "vr-therapy" | "sensor-calibration" | "sound-therapy" | "wallet";

interface IntakeData {
  medicalConditions: string[];
  primaryConcern: string;
  concernSeverity: number;
  hasSensitivities: boolean;
  recentHealthStatus: boolean;
}

const Index = () => {
  const [appState, setAppState] = useState<AppState>("auth");
  const [userType, setUserType] = useState<"user" | "admin">("user");
  const [userName, setUserName] = useState("");
  const [selectedTherapy, setSelectedTherapy] = useState("");
  const [showQuestionnaire, setShowQuestionnaire] = useState(false);
  const [phobiaAssessment, setPhobiaAssessment] = useState<any>(null);
  const [intakeData, setIntakeData] = useState<IntakeData | null>(null);
  const [lightTherapyData, setLightTherapyData] = useState<any>(null);
  const [soundTherapyModality, setSoundTherapyModality] = useState<string>("");

  // Load user's name on mount
  useEffect(() => {
    const loadUserName = async () => {
      try {
        const { data: { user: currentUser } } = await supabase.auth.getUser();
        if (currentUser) {
          // Try to get from demographics first
          const savedDemographics = localStorage.getItem('patient_demographics');
          if (savedDemographics) {
            const demographics = JSON.parse(savedDemographics);
            if (demographics.fullName) {
              setUserName(demographics.fullName);
              return;
            }
          }
          
          // Fallback to user metadata or email
          const fullName = currentUser.user_metadata?.full_name || 
                          currentUser.user_metadata?.name ||
                          currentUser.email?.split('@')[0] || 
                          'Patient';
          setUserName(fullName);
        }
      } catch (error) {
        console.error('Error loading user name:', error);
      }
    };
    
    loadUserName();
  }, []);

  const handleLogin = async (type: "user" | "admin", user: any) => {
    setUserType(type);
    
    // Get user's full name from demographics or user metadata
    try {
      const { data: { user: currentUser } } = await supabase.auth.getUser();
      if (currentUser) {
        // Try to get from demographics first
        const savedDemographics = localStorage.getItem('patient_demographics');
        if (savedDemographics) {
          const demographics = JSON.parse(savedDemographics);
          if (demographics.fullName) {
            setUserName(demographics.fullName);
          }
        }
        
        // Fallback to user metadata or email
        if (!userName) {
          const fullName = currentUser.user_metadata?.full_name || 
                          currentUser.user_metadata?.name ||
                          currentUser.email?.split('@')[0] || 
                          'Patient';
          setUserName(fullName);
        }
      }
    } catch (error) {
      console.error('Error fetching user name:', error);
      setUserName('Patient');
    }
    
    // Always show questionnaire for therapy recommendations
    setShowQuestionnaire(true);
    setAppState("questionnaire");
  };

  const handleQuestionnaireComplete = (data: IntakeData) => {
    console.log("Intake data:", data);
    setIntakeData(data);
    setShowQuestionnaire(false);
    setAppState("consent");
  };

  const handleConsentAccept = () => {
    setAppState("dashboard");
  };

  const handleTherapySelect = (therapy: string) => {
    setSelectedTherapy(therapy);
    if (therapy === "skin-analysis") {
      setAppState("skin-analysis");
    } else if (therapy === "phobia-therapy") {
      setAppState("sensor-calibration");
    } else if (therapy === "binaural_beats" || therapy === "brainwave" || 
               therapy === "guided_imagery_music" || therapy === "guided_meditation" ||
               therapy === "mantra" || therapy === "rhythm_stabilizer" ||
               therapy === "solfeggio" || therapy === "sound_bath") {
      // Direct mapping for the 8 sound therapy modalities
      setSoundTherapyModality(therapy);
      setAppState("sound-therapy");
    } else {
      setAppState("therapy");
    }
  };

  const handlePhobiaAssessmentComplete = (assessment: any) => {
    setPhobiaAssessment(assessment);
    setAppState("vr-therapy");
  };

  const handleStartLightTherapy = (therapyData: any) => {
    setLightTherapyData(therapyData);
    setAppState("light-therapy-session");
  };

  const handleTherapyComplete = () => {
    setAppState("dashboard");
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    // Clear all state
    setIntakeData(null);
    setPhobiaAssessment(null);
    setLightTherapyData(null);
    setSoundTherapyModality("");
    setSelectedTherapy("");
    setShowQuestionnaire(false);
    setAppState("auth");
  };

  const renderContent = () => {
    switch (appState) {
      case "auth":
        return <AuthPage onLogin={handleLogin} />;
    
    case "questionnaire":
      return (
        <div>
          <IntakeQuestionnaire 
            open={showQuestionnaire} 
            onComplete={handleQuestionnaireComplete} 
          />
        </div>
      );
    
    case "consent":
      return (
        <ConsentPage 
          onAccept={handleConsentAccept}
          onBack={() => setAppState("questionnaire")}
        />
      );
    
    case "dashboard":
      return (
        <Dashboard
          userType={userType}
          userName={userName}
          onTherapySelect={handleTherapySelect}
          onLogout={handleLogout}
          onWalletClick={() => setAppState("wallet")}
          intakeData={intakeData}
        />
      );
    
    case "wallet":
      return (
        <div className="min-h-screen bg-gradient-subtle p-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <button
                onClick={() => setAppState("dashboard")}
                className="text-primary hover:underline flex items-center gap-2"
              >
                ← Back to Dashboard
              </button>
            </div>
            <WalletDashboard />
          </div>
        </div>
      );
    
    case "therapy":
      return (
        <TherapySession
          therapyType={selectedTherapy}
          onComplete={handleTherapyComplete}
          onBack={() => setAppState("dashboard")}
        />
      );
    
    case "skin-analysis":
      return (
        <SkinAnalysis
          onBack={() => setAppState("dashboard")}
          onStartTherapy={handleStartLightTherapy}
        />
      );
    
    case "light-therapy-session":
      return lightTherapyData ? (
        <LightTherapySession
          concern={lightTherapyData.concern}
          therapy={lightTherapyData.therapy}
          onComplete={handleTherapyComplete}
          onBack={() => setAppState("skin-analysis")}
        />
      ) : null;
    
    case "phobia-assessment":
      return (
        <PhobiaAssessment
          onComplete={handlePhobiaAssessmentComplete}
          onBack={() => setAppState("dashboard")}
        />
      );
    
    case "sensor-calibration":
      return (
        <SensorCalibration
          onComplete={() => setAppState("phobia-assessment")}
          onBack={() => setAppState("dashboard")}
        />
      );
    
    case "vr-therapy":
      return (
        <VRTherapySession
          assessment={phobiaAssessment}
          onComplete={() => setAppState("dashboard")}
          onBack={() => setAppState("dashboard")}
        />
      );
    
    case "sound-therapy":
      return (
        <SoundTherapySession
          modality={soundTherapyModality}
          onComplete={handleTherapyComplete}
          onBack={() => setAppState("dashboard")}
        />
      );
    
    default:
        return <AuthPage onLogin={handleLogin} />;
    }
  };

  return (
    <LanguageProvider>
      {renderContent()}
    </LanguageProvider>
  );
};

export default Index;
