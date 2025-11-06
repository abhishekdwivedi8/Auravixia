import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Shield, CheckCircle, AlertTriangle, Heart, Eye, Headphones } from "lucide-react";

interface ConsentPageProps {
  onAccept: () => void;
  onBack: () => void;
}

const ConsentPage = ({ onAccept, onBack }: ConsentPageProps) => {
  const [hasReadConsent, setHasReadConsent] = useState(false);

  const instructions = [
    {
      icon: Heart,
      title: "Sit Comfortably",
      description: "Position yourself in a comfortable, relaxed position in the therapy chair.",
    },
    {
      icon: CheckCircle,
      title: "Wear the Vital Band",
      description: "Secure the provided vital monitoring band around your wrist for safety monitoring.",
    },
    {
      icon: Eye,
      title: "For Light Therapy",
      description: "Please wear the provided protective goggles to ensure eye safety during treatment.",
    },
    {
      icon: Headphones,
      title: "For Phobia Therapy",
      description: "Wear the VR headset as instructed for immersive therapy experience.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle p-4">
      <div className="max-w-4xl mx-auto animate-fade-in">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 bg-gradient-calm rounded-full">
              <Shield className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Pre-Therapy Instructions</h1>
          <p className="text-muted-foreground">
            Please read these important safety instructions before beginning your therapy session
          </p>
        </div>

        <div className="grid gap-6 mb-8">
          {/* Safety Instructions */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CheckCircle className="h-6 w-6 text-success" />
                <span>Preparation Instructions</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {instructions.map((instruction, index) => (
                  <div key={index} className="flex items-start space-x-3 p-4 bg-clinical-gray rounded-lg">
                    <div className="p-2 bg-accent rounded-full">
                      <instruction.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm mb-1">{instruction.title}</h3>
                      <p className="text-sm text-muted-foreground">{instruction.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Emergency Protocol */}
          <Card className="shadow-card border-l-4 border-l-alert">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-alert">
                <AlertTriangle className="h-6 w-6" />
                <span>Emergency Protocol</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-alert/10 p-4 rounded-lg">
                <p className="text-sm font-medium mb-2">
                  <strong>IMPORTANT:</strong> Emergency Stop Procedure
                </p>
                <p className="text-sm text-muted-foreground">
                  If you experience any discomfort, dizziness, or need to stop the session immediately, 
                  press the <strong className="text-alert">RED EMERGENCY BUTTON</strong> located on the 
                  left armrest of your therapy chair. This will immediately terminate the session and 
                  alert medical staff.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Safety Monitoring */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Heart className="h-6 w-6 text-primary" />
                <span>Continuous Safety Monitoring</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-success mt-1" />
                  <div>
                    <p className="text-sm">
                      <strong>Vital Signs Monitoring:</strong> Your heart rate, blood pressure, and other vital signs 
                      will be continuously monitored throughout the session for your safety.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-success mt-1" />
                  <div>
                    <p className="text-sm">
                      <strong>Automatic Safety Stop:</strong> The system will automatically terminate the session 
                      if any concerning changes in your vitals are detected.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-success mt-1" />
                  <div>
                    <p className="text-sm">
                      <strong>Medical Staff Alert:</strong> Qualified medical personnel are on standby and will 
                      be immediately notified in case of any emergency.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Consent */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Informed Consent</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-muted p-4 rounded-lg text-sm">
                <p className="mb-3">
                  By proceeding with this therapy session, I acknowledge that:
                </p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>I have read and understood all pre-therapy instructions</li>
                  <li>I understand the emergency stop procedures</li>
                  <li>I consent to vital signs monitoring during the session</li>
                  <li>I have disclosed all relevant medical conditions and medications</li>
                  <li>I understand this is a therapeutic treatment and not a medical diagnosis</li>
                </ul>
              </div>
              
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="consent"
                  checked={hasReadConsent}
                  onCheckedChange={(checked) => setHasReadConsent(checked as boolean)}
                />
                <label htmlFor="consent" className="text-sm font-medium cursor-pointer">
                  I have read, understood, and agree to all the above terms and conditions
                </label>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between">
          <Button variant="outline" onClick={onBack} size="lg">
            Back to Assessment
          </Button>
          <Button 
            variant="medical" 
            onClick={onAccept} 
            disabled={!hasReadConsent}
            size="lg"
          >
            Accept & Continue to Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConsentPage;