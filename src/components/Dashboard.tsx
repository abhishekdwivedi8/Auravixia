import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Heart, 
  Wallet, 
  History, 
  BookmarkCheck, 
  Settings, 
  LogOut, 
  Brain, 
  Sun,
  Target,
  TrendingUp,
  Shield,
  Volume2,
  Waves,
  Music,
  Headphones,
  Radio,
  AlertTriangle,
  Edit,
  Save
} from "lucide-react";
import { useState, useEffect } from "react";
import { getTherapyRecommendations, checkContraindications, getFilteredTherapies } from "@/lib/therapyRecommendations";
import SessionHistory from "./SessionHistory";
import SavedPlans from "./SavedPlans";
import { supabase } from "@/integrations/supabase/client";
import { walletService } from "@/lib/walletService";
import { demographicsService } from "@/lib/demographicsService";
import { useToast } from "@/hooks/use-toast";
import SettingsDialog from "./SettingsDialog";
import { useLanguage } from "@/contexts/LanguageContext";

interface IntakeData {
  medicalConditions: string[];
  primaryConcern: string;
  concernSeverity: number;
  hasSensitivities: boolean;
  recentHealthStatus: boolean;
}

interface DashboardProps {
  userType: "user" | "admin";
  userName: string;
  onTherapySelect: (therapy: string) => void;
  onLogout: () => void;
  onWalletClick?: () => void;
  intakeData: IntakeData | null;
}

const Dashboard = ({ userType, userName, onTherapySelect, onLogout, onWalletClick, intakeData }: DashboardProps) => {
  const { toast } = useToast();
  const { t, speak, narrationEnabled } = useLanguage();
  const [currentView, setCurrentView] = useState<"dashboard" | "history" | "plans">("dashboard");
  const [walletBalance, setWalletBalance] = useState<number>(0);
  const [completedSessions, setCompletedSessions] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [showPatientInfo, setShowPatientInfo] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Narrate welcome message and instructions on mount
  useEffect(() => {
    if (narrationEnabled && userName) {
      // Welcome message
      speak(`${t.dashboard.welcome}, ${userName}`);
      
      // Wait 2 seconds, then provide navigation instructions
      setTimeout(() => {
        if (narrationEnabled) {
          speak(t.narration.welcomeInstruction);
        }
      }, 3000);
      
      // Wait 6 seconds, then provide quick actions info
      setTimeout(() => {
        if (narrationEnabled) {
          speak(t.narration.quickActionsInstruction);
        }
      }, 7000);
    }
  }, []);
  const [demographics, setDemographics] = useState({
    fullName: userName || "",
    dateOfBirth: "",
    age: "",
    gender: "",
    bloodGroup: "",
    height: "",
    weight: "",
    bmi: "",
    phone: "",
    email: "",
    address: "",
    emergencyContact: "",
    emergencyPhone: "",
    allergies: "",
    currentMedications: "",
    chronicConditions: "",
    insuranceProvider: "",
    insuranceNumber: "",
    primaryPhysician: "",
    physicianPhone: ""
  });

  // Load demographics on mount
  useEffect(() => {
    const savedDemographics = demographicsService.getDemographics();
    if (savedDemographics) {
      setDemographics(savedDemographics);
    }
  }, []);

  // Auto-calculate BMI when height or weight changes
  useEffect(() => {
    if (demographics.height && demographics.weight) {
      const bmi = demographicsService.calculateBMI(demographics.height, demographics.weight);
      if (bmi && bmi !== demographics.bmi) {
        setDemographics(prev => ({ ...prev, bmi }));
      }
    }
  }, [demographics.height, demographics.weight]);

  // Save demographics function
  const handleSaveDemographics = () => {
    try {
      demographicsService.saveDemographics(demographics);
      setIsEditing(false);
      toast({
        title: "✅ Demographics Saved",
        description: "Your patient information has been updated successfully",
      });
    } catch (error) {
      toast({
        title: "❌ Save Failed",
        description: "Failed to save demographics. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Fetch real-time data from database
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          setLoading(false);
          return;
        }

        // Fetch wallet balance using walletService
        const balance = await walletService.getBalance(user.id);
        setWalletBalance(balance);

        // Fetch completed sessions count
        const { data: sessionsData, error: sessionsError } = await supabase
          .from('session_history')
          .select('id', { count: 'exact', head: false })
          .eq('user_id', user.id)
          .eq('status', 'completed');

        if (!sessionsError && sessionsData) {
          setCompletedSessions(sessionsData.length);
        }

        setLoading(false);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setLoading(false);
      }
    };

    fetchDashboardData();

    // Set up real-time subscription for wallet balance
    const walletSubscription = supabase
      .channel('wallet_balance_changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'wallet_balance' },
        async (payload) => {
          // Refetch balance when wallet changes
          const { data: { user } } = await supabase.auth.getUser();
          if (user) {
            const balance = await walletService.getBalance(user.id);
            setWalletBalance(balance);
          }
        }
      )
      .subscribe();

    // Set up real-time subscription for wallet transactions
    const transactionsSubscription = supabase
      .channel('wallet_transactions_changes')
      .on('postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'wallet_transactions' },
        async () => {
          // Refetch balance when new transaction is added
          const { data: { user } } = await supabase.auth.getUser();
          if (user) {
            const balance = await walletService.getBalance(user.id);
            setWalletBalance(balance);
          }
        }
      )
      .subscribe();

    // Set up real-time subscription for session history
    const sessionsSubscription = supabase
      .channel('sessions_changes')
      .on('postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'session_history' },
        () => {
          // Refetch session count when new session is added
          fetchDashboardData();
        }
      )
      .subscribe();

    return () => {
      walletSubscription.unsubscribe();
      transactionsSubscription.unsubscribe();
      sessionsSubscription.unsubscribe();
    };
  }, []);
  
  // Get recommendations based on intake data
  const recommendations = intakeData ? getTherapyRecommendations(intakeData) : [];
  const contraindications = intakeData ? checkContraindications(intakeData) : { blocked: false, warnings: [], message: "" };

  const therapyOptions = [
    {
      id: "light-therapy",
      name: t.therapies.lightTherapy,
      description: t.therapies.lightTherapyDesc,
      icon: Sun,
      recommended: true,
      duration: "30 min",
      price: 199,
      category: t.therapies.category
    },
    {
      id: "skin-analysis",
      name: t.therapies.skinAnalysis,
      description: t.therapies.skinAnalysisDesc,
      icon: Target,
      recommended: false,
      duration: "Analysis + Custom plan",
      price: 199,
      category: t.therapies.category
    },
    {
      id: "phobia-therapy", 
      name: t.therapies.phobiaTherapy,
      description: t.therapies.phobiaTherapyDesc,
      icon: Brain,
      recommended: false,
      duration: "45 min", 
      price: 299,
      category: t.therapies.category
    },
    {
      id: "binaural_beats",
      name: t.therapies.binauralBeats,
      description: t.therapies.binauralBeatsDesc,
      icon: Headphones,
      recommended: false,
      duration: "30 min",
      price: 99,
      category: t.therapies.category
    },
    {
      id: "brainwave",
      name: t.therapies.brainwave,
      description: t.therapies.brainwaveDesc,
      icon: Brain,
      recommended: false,
      duration: "30 min",
      price: 99,
      category: t.therapies.category
    },
    {
      id: "guided_imagery_music",
      name: t.therapies.guidedImagery,
      description: t.therapies.guidedImageryDesc,
      icon: Music,
      recommended: false,
      duration: "30 min",
      price: 99,
      category: t.therapies.category
    },
    {
      id: "guided_meditation",
      name: t.therapies.guidedMeditation,
      description: t.therapies.guidedMeditationDesc,
      icon: Waves,
      recommended: false,
      duration: "30 min",
      price: 99,
      category: t.therapies.category
    },
    {
      id: "mantra",
      name: t.therapies.mantra,
      description: t.therapies.mantraDesc,
      icon: Volume2,
      recommended: false,
      duration: "30 min",
      price: 99,
      category: t.therapies.category
    },
    {
      id: "rhythm_stabilizer",
      name: t.therapies.rhythmStabilizer,
      description: t.therapies.rhythmStabilizerDesc,
      icon: Radio,
      recommended: false,
      duration: "30 min",
      price: 99,
      category: t.therapies.category
    },
    {
      id: "solfeggio",
      name: t.therapies.solfeggio,
      description: t.therapies.solfeggioDesc,
      icon: Headphones,
      recommended: false,
      duration: "30 min",
      price: 99,
      category: t.therapies.category
    },
    {
      id: "sound_bath",
      name: t.therapies.soundBath,
      description: t.therapies.soundBathDesc,
      icon: Waves,
      recommended: false,
      duration: "30 min",
      price: 99,
      category: t.therapies.category
    },
    {
      id: "stress-relief",
      name: t.therapies.stressRelief,
      description: t.therapies.stressReliefDesc,
      icon: Heart,
      recommended: false,
      duration: "25 min",
      price: 99,
      category: t.therapies.category
    },
    {
      id: "pain-management",
      name: t.therapies.painManagement, 
      description: t.therapies.painManagementDesc,
      icon: Target,
      recommended: false,
      duration: "40 min",
      price: 99,
      category: t.therapies.category
    }
  ];

  const quickActions = [
    {
      title: t.dashboard.myWallet,
      description: `${t.dashboard.balance}: ₹${walletBalance}`,
      icon: Wallet,
      action: () => {
        if (narrationEnabled) speak(`${t.narration.navigatingTo} ${t.dashboard.myWallet}`);
        onWalletClick?.();
      },
      variant: "default" as const
    },
    {
      title: t.dashboard.sessionHistory,
      description: `${completedSessions} ${t.dashboard.completedSessions}`,
      icon: History, 
      action: () => {
        if (narrationEnabled) speak(`${t.narration.navigatingTo} ${t.dashboard.sessionHistory}`);
        setCurrentView("history");
      },
      variant: "outline" as const
    },
    {
      title: t.dashboard.savedPlans,
      description: t.dashboard.savedPlans,
      icon: BookmarkCheck,
      action: () => {
        if (narrationEnabled) speak(`${t.narration.navigatingTo} ${t.dashboard.savedPlans}`);
        setCurrentView("plans");
      },
      variant: "outline" as const
    },
    {
      title: t.dashboard.settings,
      description: t.dashboard.languageNarrationTheme,
      icon: Settings,
      action: () => {
        if (narrationEnabled) speak(t.narration.settingsOpened);
        setShowSettings(true);
      },
      variant: "outline" as const
    }
  ];

  // Handle navigation views
  if (currentView === "history") {
    return <SessionHistory onBack={() => setCurrentView("dashboard")} />;
  }

  if (currentView === "plans") {
    return <SavedPlans onBack={() => setCurrentView("dashboard")} />;
  }





  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <div className="bg-white shadow-clinical border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-gradient-calm rounded-full">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">ALH System</h1>
                <p className="text-sm text-muted-foreground">{t.dashboard.welcome}, {userName}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline" 
                onClick={() => setShowPatientInfo(true)}
                className="flex items-center space-x-1"
                onMouseEnter={() => narrationEnabled && speak(userType === "admin" ? t.dashboard.administrator : t.dashboard.patient)}
              >
                <Shield className="h-3 w-3" />
                <span>{userType === "admin" ? t.dashboard.administrator : t.dashboard.patient}</span>
              </Button>
              {onWalletClick && (
                <Button 
                  variant="outline" 
                  onClick={onWalletClick}
                  onMouseEnter={() => narrationEnabled && speak(t.dashboard.myWallet)}
                >
                  <Wallet className="h-4 w-4 mr-2" />
                  {t.dashboard.myWallet}
                </Button>
              )}
              <Button 
                variant="ghost" 
                onClick={onLogout}
                onMouseEnter={() => narrationEnabled && speak(t.dashboard.logout)}
              >
                <LogOut className="h-4 w-4 mr-2" />
                {t.dashboard.logout}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Medical-Grade Patient Demographics Dialog */}
      <Dialog open={showPatientInfo} onOpenChange={(open) => { setShowPatientInfo(open); if (!open) setIsEditing(false); }}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <div>
                <DialogTitle className="flex items-center gap-2 text-2xl">
                  <Shield className="h-6 w-6" />
                  Patient Demographics & Medical Record
                </DialogTitle>
                <DialogDescription>
                  Comprehensive medical-grade patient information
                </DialogDescription>
              </div>
              <Button
                variant={isEditing ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  if (isEditing) {
                    handleSaveDemographics();
                  } else {
                    setIsEditing(true);
                  }
                }}
              >
                {isEditing ? (
                  <><Save className="h-4 w-4 mr-2" /> Save Changes</>
                ) : (
                  <><Edit className="h-4 w-4 mr-2" /> Edit</>
                )}
              </Button>
            </div>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Personal Information */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg border-b pb-2">Personal Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="fullName">Full Name *</Label>
                  {isEditing ? (
                    <Input
                      id="fullName"
                      value={demographics.fullName}
                      onChange={(e) => setDemographics({...demographics, fullName: e.target.value})}
                      placeholder="Enter full name"
                    />
                  ) : (
                    <p className="font-medium mt-1">{demographics.fullName || userName}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                  {isEditing ? (
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={demographics.dateOfBirth}
                      onChange={(e) => setDemographics({...demographics, dateOfBirth: e.target.value})}
                    />
                  ) : (
                    <p className="font-medium mt-1">{demographics.dateOfBirth || "Not provided"}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="age">Age</Label>
                  {isEditing ? (
                    <Input
                      id="age"
                      type="number"
                      value={demographics.age}
                      onChange={(e) => setDemographics({...demographics, age: e.target.value})}
                      placeholder="Age"
                    />
                  ) : (
                    <p className="font-medium mt-1">{demographics.age || "Not provided"}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="gender">Gender *</Label>
                  {isEditing ? (
                    <Input
                      id="gender"
                      value={demographics.gender}
                      onChange={(e) => setDemographics({...demographics, gender: e.target.value})}
                      placeholder="Male/Female/Other"
                    />
                  ) : (
                    <p className="font-medium mt-1">{demographics.gender || "Not provided"}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Physical Measurements */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg border-b pb-2">Physical Measurements</h3>
              <div className="grid grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="bloodGroup">Blood Group</Label>
                  {isEditing ? (
                    <Input
                      id="bloodGroup"
                      value={demographics.bloodGroup}
                      onChange={(e) => setDemographics({...demographics, bloodGroup: e.target.value})}
                      placeholder="A+, B+, etc."
                    />
                  ) : (
                    <p className="font-medium mt-1">{demographics.bloodGroup || "Not provided"}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="height">Height (cm)</Label>
                  {isEditing ? (
                    <Input
                      id="height"
                      type="number"
                      value={demographics.height}
                      onChange={(e) => setDemographics({...demographics, height: e.target.value})}
                      placeholder="170"
                    />
                  ) : (
                    <p className="font-medium mt-1">{demographics.height ? `${demographics.height} cm` : "Not provided"}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="weight">Weight (kg)</Label>
                  {isEditing ? (
                    <Input
                      id="weight"
                      type="number"
                      value={demographics.weight}
                      onChange={(e) => setDemographics({...demographics, weight: e.target.value})}
                      placeholder="70"
                    />
                  ) : (
                    <p className="font-medium mt-1">{demographics.weight ? `${demographics.weight} kg` : "Not provided"}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="bmi">BMI</Label>
                  {isEditing ? (
                    <Input
                      id="bmi"
                      value={demographics.bmi}
                      onChange={(e) => setDemographics({...demographics, bmi: e.target.value})}
                      placeholder="Auto-calculated"
                      disabled
                    />
                  ) : (
                    <p className="font-medium mt-1">{demographics.bmi || "Not calculated"}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg border-b pb-2">Contact Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  {isEditing ? (
                    <Input
                      id="phone"
                      type="tel"
                      value={demographics.phone}
                      onChange={(e) => setDemographics({...demographics, phone: e.target.value})}
                      placeholder="+91 XXXXX XXXXX"
                    />
                  ) : (
                    <p className="font-medium mt-1">{demographics.phone || "Not provided"}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  {isEditing ? (
                    <Input
                      id="email"
                      type="email"
                      value={demographics.email}
                      onChange={(e) => setDemographics({...demographics, email: e.target.value})}
                      placeholder="email@example.com"
                    />
                  ) : (
                    <p className="font-medium mt-1">{demographics.email || "Not provided"}</p>
                  )}
                </div>
                <div className="col-span-2">
                  <Label htmlFor="address">Address</Label>
                  {isEditing ? (
                    <Textarea
                      id="address"
                      value={demographics.address}
                      onChange={(e) => setDemographics({...demographics, address: e.target.value})}
                      placeholder="Full address"
                      rows={2}
                    />
                  ) : (
                    <p className="font-medium mt-1">{demographics.address || "Not provided"}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg border-b pb-2">Emergency Contact</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="emergencyContact">Emergency Contact Name *</Label>
                  {isEditing ? (
                    <Input
                      id="emergencyContact"
                      value={demographics.emergencyContact}
                      onChange={(e) => setDemographics({...demographics, emergencyContact: e.target.value})}
                      placeholder="Contact person name"
                    />
                  ) : (
                    <p className="font-medium mt-1">{demographics.emergencyContact || "Not provided"}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="emergencyPhone">Emergency Phone *</Label>
                  {isEditing ? (
                    <Input
                      id="emergencyPhone"
                      type="tel"
                      value={demographics.emergencyPhone}
                      onChange={(e) => setDemographics({...demographics, emergencyPhone: e.target.value})}
                      placeholder="+91 XXXXX XXXXX"
                    />
                  ) : (
                    <p className="font-medium mt-1">{demographics.emergencyPhone || "Not provided"}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Medical History */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg border-b pb-2">Medical History</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="allergies">Known Allergies</Label>
                  {isEditing ? (
                    <Textarea
                      id="allergies"
                      value={demographics.allergies}
                      onChange={(e) => setDemographics({...demographics, allergies: e.target.value})}
                      placeholder="List any known allergies"
                      rows={2}
                    />
                  ) : (
                    <p className="font-medium mt-1">{demographics.allergies || "None reported"}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="currentMedications">Current Medications</Label>
                  {isEditing ? (
                    <Textarea
                      id="currentMedications"
                      value={demographics.currentMedications}
                      onChange={(e) => setDemographics({...demographics, currentMedications: e.target.value})}
                      placeholder="List current medications"
                      rows={2}
                    />
                  ) : (
                    <p className="font-medium mt-1">{demographics.currentMedications || "None reported"}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="chronicConditions">Chronic Conditions</Label>
                  {isEditing ? (
                    <Textarea
                      id="chronicConditions"
                      value={demographics.chronicConditions}
                      onChange={(e) => setDemographics({...demographics, chronicConditions: e.target.value})}
                      placeholder="List any chronic conditions"
                      rows={2}
                    />
                  ) : (
                    <p className="font-medium mt-1">{demographics.chronicConditions || "None reported"}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Insurance Information */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg border-b pb-2">Insurance Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="insuranceProvider">Insurance Provider</Label>
                  {isEditing ? (
                    <Input
                      id="insuranceProvider"
                      value={demographics.insuranceProvider}
                      onChange={(e) => setDemographics({...demographics, insuranceProvider: e.target.value})}
                      placeholder="Provider name"
                    />
                  ) : (
                    <p className="font-medium mt-1">{demographics.insuranceProvider || "Not provided"}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="insuranceNumber">Insurance Number</Label>
                  {isEditing ? (
                    <Input
                      id="insuranceNumber"
                      value={demographics.insuranceNumber}
                      onChange={(e) => setDemographics({...demographics, insuranceNumber: e.target.value})}
                      placeholder="Policy number"
                    />
                  ) : (
                    <p className="font-medium mt-1">{demographics.insuranceNumber || "Not provided"}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Primary Physician */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg border-b pb-2">Primary Physician</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="primaryPhysician">Physician Name</Label>
                  {isEditing ? (
                    <Input
                      id="primaryPhysician"
                      value={demographics.primaryPhysician}
                      onChange={(e) => setDemographics({...demographics, primaryPhysician: e.target.value})}
                      placeholder="Dr. Name"
                    />
                  ) : (
                    <p className="font-medium mt-1">{demographics.primaryPhysician || "Not provided"}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="physicianPhone">Physician Phone</Label>
                  {isEditing ? (
                    <Input
                      id="physicianPhone"
                      type="tel"
                      value={demographics.physicianPhone}
                      onChange={(e) => setDemographics({...demographics, physicianPhone: e.target.value})}
                      placeholder="+91 XXXXX XXXXX"
                    />
                  ) : (
                    <p className="font-medium mt-1">{demographics.physicianPhone || "Not provided"}</p>
                  )}
                </div>
              </div>
            </div>

            {/* System Information */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg border-b pb-2">System Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>User Type</Label>
                  <p className="font-medium mt-1">{userType === "admin" ? "Administrator" : "Patient"}</p>
                </div>
                <div>
                  <Label>Wallet Balance</Label>
                  <p className="font-medium mt-1">₹{walletBalance.toFixed(2)}</p>
                </div>
                <div>
                  <Label>Completed Sessions</Label>
                  <p className="font-medium mt-1">{completedSessions}</p>
                </div>
                <div>
                  <Label>Member Since</Label>
                  <p className="font-medium mt-1">{new Date().toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Settings Dialog */}
      <SettingsDialog open={showSettings} onOpenChange={setShowSettings} />

      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Safety Warnings */}
        {contraindications.warnings.length > 0 && (
          <div className="animate-fade-in">
            <Card className="border-alert bg-alert/5">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <AlertTriangle className="h-6 w-6 text-alert" />
                  <div>
                    <CardTitle className="text-lg text-alert">Safety Notice</CardTitle>
                    <CardDescription>{contraindications.message}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {contraindications.warnings.map((warning, index) => (
                    <li key={index} className="text-sm text-alert flex items-start space-x-2">
                      <span className="mt-1.5 w-1 h-1 bg-alert rounded-full flex-shrink-0" />
                      <span>{warning}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Recommended Therapy Section */}
        {recommendations.length > 0 && (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-foreground mb-4">{t.common.recommended}</h2>
            <div className="space-y-4">
              {recommendations.map((rec, index) => {
                const therapy = therapyOptions.find(t => t.id === rec.id);
                if (!therapy) return null;
                
                return (
                  <Card key={rec.id} className="shadow-therapy border-l-4 border-l-primary bg-gradient-therapy">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="p-3 bg-primary rounded-full">
                            <therapy.icon className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <CardTitle className="text-xl">{rec.name}</CardTitle>
                            <CardDescription className="text-base">{rec.reason}</CardDescription>
                          </div>
                        </div>
                        <Badge className="bg-success text-success-foreground">
                          Priority {rec.priority}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <p className="text-sm text-muted-foreground">{t.therapies.duration}: {therapy.duration}</p>
                          <p className="text-sm text-muted-foreground">{t.therapies.price}: ₹{therapy.price}</p>
                        </div>
                        <Button 
                          variant="medical" 
                          size="lg"
                          onClick={() => onTherapySelect(therapy.id)}
                          className="animate-pulse-therapy"
                          onMouseEnter={() => narrationEnabled && speak(t.common.startSession)}
                        >
                          {t.common.startSession}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {!intakeData && (
          <div className="animate-fade-in">
            <Card className="shadow-therapy border-l-4 border-l-primary bg-gradient-therapy">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Brain className="h-6 w-6 text-primary" />
                  <div>
                    <CardTitle className="text-xl">Complete Your Assessment</CardTitle>
                    <CardDescription className="text-base">
                      Take our quick health assessment to get personalized therapy recommendations
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </div>
        )}

        {/* Quick Actions */}
        <div className="animate-fade-in">
          <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <Card 
                key={index} 
                className="shadow-clinical hover:shadow-card transition-shadow cursor-pointer" 
                onClick={action.action}
                onMouseEnter={() => narrationEnabled && speak(`${action.title}. ${action.description}`)}
              >
                <CardContent className="p-4 text-center">
                  <action.icon className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h4 className="font-semibold text-sm mb-1">{action.title}</h4>
                  <p className="text-xs text-muted-foreground">{action.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* All Therapy Options */}
        <div className="animate-fade-in">
          <h3 className="text-lg font-semibold text-foreground mb-4">All Therapy Options</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {(intakeData ? getFilteredTherapies(intakeData, therapyOptions) : therapyOptions).map((therapy) => {
              const isRecommended = recommendations.some(rec => rec.id === therapy.id);
              return (
                <Card 
                  key={therapy.id} 
                  className="shadow-clinical hover:shadow-therapy transition-all duration-200"
                  onMouseEnter={() => narrationEnabled && speak(`${therapy.name}. ${therapy.description}`)}
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-full ${isRecommended ? 'bg-primary' : 'bg-secondary'}`}>
                          <therapy.icon className={`h-5 w-5 ${isRecommended ? 'text-white' : 'text-secondary-foreground'}`} />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{therapy.name}</CardTitle>
                          <Badge variant="outline" className="text-xs">
                            {therapy.category}
                          </Badge>
                        </div>
                      </div>
                      {isRecommended && (
                        <Badge className="bg-success text-success-foreground">
                          {t.common.recommended}
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{therapy.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">{t.therapies.duration}: {therapy.duration}</p>
                        <p className="text-sm font-semibold">₹{therapy.price}</p>
                      </div>
                      <Button 
                        variant={isRecommended ? "medical" : "outline"}
                        onClick={() => {
                          if (narrationEnabled) speak(`${t.narration.therapySelected}. ${therapy.name}`);
                          onTherapySelect(therapy.id);
                        }}
                        onMouseEnter={() => narrationEnabled && speak(t.common.startSession)}
                      >
                        {t.common.startSession}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Session Stats */}
        <div className="animate-fade-in">
          <h3 className="text-lg font-semibold text-foreground mb-4">Your Progress</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="shadow-clinical">
              <CardContent className="p-4 text-center">
                <TrendingUp className="h-8 w-8 text-success mx-auto mb-2" />
                <h4 className="font-semibold text-lg">{completedSessions}</h4>
                <p className="text-sm text-muted-foreground">Completed Sessions</p>
              </CardContent>
            </Card>
            <Card className="shadow-clinical hover:shadow-card transition-shadow cursor-pointer" onClick={() => onWalletClick?.()}>
              <CardContent className="p-4 text-center">
                <Wallet className="h-8 w-8 text-primary mx-auto mb-2" />
                <h4 className="font-semibold text-lg">₹{walletBalance}</h4>
                <p className="text-sm text-muted-foreground">Wallet Balance</p>
              </CardContent>
            </Card>
            <Card className="shadow-clinical">
              <CardContent className="p-4 text-center">
                <Heart className="h-8 w-8 text-alert mx-auto mb-2" />
                <h4 className="font-semibold text-lg">Excellent</h4>
                <p className="text-sm text-muted-foreground">Health Status</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;