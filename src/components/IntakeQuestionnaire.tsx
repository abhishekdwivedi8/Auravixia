import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { ChevronRight, ChevronLeft, AlertTriangle, Heart, Brain, Zap } from "lucide-react";

interface IntakeData {
  medicalConditions: string[];
  primaryConcern: string;
  concernSeverity: number;
  hasSensitivities: boolean;
  recentHealthStatus: boolean;
}

interface IntakeQuestionnaireProps {
  open: boolean;
  onComplete: (data: IntakeData) => void;
}

const IntakeQuestionnaire = ({ open, onComplete }: IntakeQuestionnaireProps) => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<IntakeData>({
    medicalConditions: [],
    primaryConcern: "",
    concernSeverity: 5,
    hasSensitivities: false,
    recentHealthStatus: false,
  });

  const totalSteps = 5;
  const progress = (step / totalSteps) * 100;

  const medicalConditions = [
    { id: "epilepsy", label: "Epilepsy or seizures/stroke", icon: Brain },
    { id: "pacemaker", label: "Pacemaker or ICD implanted", icon: Heart },
    { id: "pregnancy", label: "Pregnancy", icon: Heart },
    { id: "skin_infection", label: "Active skin infection/open wound on face", icon: AlertTriangle },
    { id: "none", label: "None of the above", icon: null },
  ];

  const primaryConcerns = [
    { id: "stress", label: "Stress/Anxiety/Insomnia", icon: Brain },
    { id: "sleep", label: "Poor Sleep/Fatigue", icon: Brain },
    { id: "skin", label: "Skin Concern", icon: Zap },
    { id: "pain", label: "Pain/Muscle tension", icon: AlertTriangle },
    { id: "wellness", label: "General relaxation/Wellness", icon: Heart },
    { id: "phobia", label: "Phobia assessment/therapy", icon: Brain },
  ];

  const handleMedicalConditionChange = (conditionId: string, checked: boolean) => {
    if (conditionId === "none") {
      setData({ ...data, medicalConditions: checked ? ["none"] : [] });
    } else {
      const newConditions = checked
        ? [...data.medicalConditions.filter(c => c !== "none"), conditionId]
        : data.medicalConditions.filter(c => c !== conditionId);
      setData({ ...data, medicalConditions: newConditions });
    }
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onComplete(data);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1: return data.medicalConditions.length > 0;
      case 2: return data.primaryConcern !== "";
      case 3: return true;
      case 4: return true;
      case 5: return true;
      default: return false;
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <AlertTriangle className="h-12 w-12 text-alert mx-auto" />
              <h3 className="text-lg font-semibold">Medical Conditions</h3>
              <p className="text-sm text-muted-foreground">
                Please select any applicable medical conditions. This information helps us ensure your safety.
              </p>
            </div>
            <div className="space-y-3">
              {medicalConditions.map((condition) => (
                <Card key={condition.id} className="p-4 hover:shadow-clinical transition-shadow">
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id={condition.id}
                      checked={data.medicalConditions.includes(condition.id)}
                      onCheckedChange={(checked) => 
                        handleMedicalConditionChange(condition.id, checked as boolean)
                      }
                    />
                    <div className="flex items-center space-x-3 flex-1">
                      {condition.icon && <condition.icon className="h-5 w-5 text-primary" />}
                      <Label htmlFor={condition.id} className="text-sm font-medium cursor-pointer">
                        {condition.label}
                      </Label>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <Heart className="h-12 w-12 text-primary mx-auto" />
              <h3 className="text-lg font-semibold">Primary Concern</h3>
              <p className="text-sm text-muted-foreground">
                What is your main reason for seeking therapy today?
              </p>
            </div>
            <RadioGroup
              value={data.primaryConcern}
              onValueChange={(value) => setData({ ...data, primaryConcern: value })}
              className="space-y-3"
            >
              {primaryConcerns.map((concern) => (
                <Card key={concern.id} className="p-4 hover:shadow-clinical transition-shadow">
                  <div className="flex items-center space-x-3">
                    <RadioGroupItem value={concern.id} id={concern.id} />
                    <div className="flex items-center space-x-3 flex-1">
                      <concern.icon className="h-5 w-5 text-primary" />
                      <Label htmlFor={concern.id} className="text-sm font-medium cursor-pointer">
                        {concern.label}
                      </Label>
                    </div>
                  </div>
                </Card>
              ))}
            </RadioGroup>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <Brain className="h-12 w-12 text-primary mx-auto" />
              <h3 className="text-lg font-semibold">Concern Severity</h3>
              <p className="text-sm text-muted-foreground">
                How would you rate the severity of your concern?
              </p>
            </div>
            <div className="space-y-6">
              <div className="px-4">
                <Slider
                  value={[data.concernSeverity]}
                  onValueChange={(value) => setData({ ...data, concernSeverity: value[0] })}
                  max={10}
                  min={1}
                  step={1}
                  className="w-full"
                />
              </div>
              <div className="flex justify-between text-sm text-muted-foreground px-2">
                <span>Mild (1)</span>
                <span className="font-semibold text-primary">Current: {data.concernSeverity}</span>
                <span>Severe (10)</span>
              </div>
              <div className="text-center">
                <div className="inline-flex px-4 py-2 bg-accent rounded-full">
                  <span className="text-sm font-medium">
                    {data.concernSeverity <= 3 ? "Mild" : 
                     data.concernSeverity <= 7 ? "Moderate" : "Severe"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <Zap className="h-12 w-12 text-primary mx-auto" />
              <h3 className="text-lg font-semibold">Sensitivities</h3>
              <p className="text-sm text-muted-foreground">
                Do you have any known sensitivities to light, sound, or VR?
              </p>
            </div>
            <RadioGroup
              value={data.hasSensitivities ? "yes" : "no"}
              onValueChange={(value) => setData({ ...data, hasSensitivities: value === "yes" })}
              className="space-y-4"
            >
              <Card className="p-4">
                <div className="flex items-center space-x-3">
                  <RadioGroupItem value="no" id="no-sensitivities" />
                  <Label htmlFor="no-sensitivities" className="text-sm font-medium cursor-pointer">
                    No, I have no known sensitivities
                  </Label>
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center space-x-3">
                  <RadioGroupItem value="yes" id="yes-sensitivities" />
                  <Label htmlFor="yes-sensitivities" className="text-sm font-medium cursor-pointer">
                    Yes, I have sensitivities to light, sound, or VR
                  </Label>
                </div>
              </Card>
            </RadioGroup>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <Heart className="h-12 w-12 text-primary mx-auto" />
              <h3 className="text-lg font-semibold">Recent Health Status</h3>
              <p className="text-sm text-muted-foreground">
                Have you had any recent surgery, major illness, or are you taking strong medication?
              </p>
            </div>
            <RadioGroup
              value={data.recentHealthStatus ? "yes" : "no"}
              onValueChange={(value) => setData({ ...data, recentHealthStatus: value === "yes" })}
              className="space-y-4"
            >
              <Card className="p-4">
                <div className="flex items-center space-x-3">
                  <RadioGroupItem value="no" id="no-recent" />
                  <Label htmlFor="no-recent" className="text-sm font-medium cursor-pointer">
                    No recent health changes
                  </Label>
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center space-x-3">
                  <RadioGroupItem value="yes" id="yes-recent" />
                  <Label htmlFor="yes-recent" className="text-sm font-medium cursor-pointer">
                    Yes, I have recent health changes
                  </Label>
                </div>
              </Card>
            </RadioGroup>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="space-y-4">
          <DialogTitle className="text-center text-xl">Health Assessment</DialogTitle>
          <DialogDescription className="text-center">
            This quick assessment helps us personalize your therapy experience safely and effectively.
          </DialogDescription>
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Step {step} of {totalSteps}</span>
              <span>{Math.round(progress)}% complete</span>
            </div>
            <Progress value={progress} className="w-full" />
          </div>
        </DialogHeader>

        <div className="py-6">
          {renderStep()}
        </div>

        <div className="flex justify-between pt-6 border-t">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={step === 1}
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <Button
            variant="medical"
            onClick={handleNext}
            disabled={!canProceed()}
          >
            {step === totalSteps ? "Complete Assessment" : "Next"}
            {step < totalSteps && <ChevronRight className="h-4 w-4 ml-2" />}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default IntakeQuestionnaire;