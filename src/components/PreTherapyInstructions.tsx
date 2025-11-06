import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Info, AlertTriangle, CheckCircle, Clock, Zap, Shield } from 'lucide-react';

interface LightTherapyRecommendation {
  therapyType: string;
  wavelength: string;
  duration: string;
  frequency: string;
  researchEvidence: string;
  therapeuticBenefits: string[];
  contraindications?: string[];
}

interface PreTherapyInstructionsProps {
  therapy: LightTherapyRecommendation;
  concern: string;
  onProceedToPayment: () => void;
  onBack: () => void;
}

export const PreTherapyInstructions: React.FC<PreTherapyInstructionsProps> = ({
  therapy,
  concern,
  onProceedToPayment,
  onBack,
}) => {
  const sessionAmount = 149; // ₹149 per session

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <Button onClick={onBack} variant="outline">
            ← Back to Analysis
          </Button>
        </div>

        <Alert className="mb-6 border-primary bg-primary/5">
          <Info className="h-4 w-4" />
          <AlertDescription className="text-sm">
            <strong>ALH Medical Center</strong> - Advanced Light Therapy Protocol
          </AlertDescription>
        </Alert>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              Pre-Therapy Instructions
            </CardTitle>
            <CardDescription>
              Please read carefully before proceeding with {therapy.therapyType}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Treatment Overview */}
            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Info className="h-4 w-4 text-blue-500" />
                Treatment Overview
              </h3>
              <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Therapy Type:</span>
                  <span className="font-medium">{therapy.therapyType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Target Concern:</span>
                  <span className="font-medium">{concern}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Wavelength:</span>
                  <Badge variant="outline">{therapy.wavelength}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Session Duration:</span>
                  <span className="font-medium">{therapy.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Recommended Frequency:</span>
                  <span className="font-medium">{therapy.frequency}</span>
                </div>
              </div>
            </div>

            <Separator />

            {/* Before Your Session */}
            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                Before Your Session
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5" />
                  <span>Remove all makeup, skincare products, and jewelry from the treatment area</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5" />
                  <span>Cleanse your skin thoroughly with a gentle cleanser</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5" />
                  <span>Avoid sun exposure or tanning 24 hours before treatment</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5" />
                  <span>Stay well-hydrated before your session</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5" />
                  <span>Inform staff of any photosensitizing medications</span>
                </li>
              </ul>
            </div>

            <Separator />

            {/* During Your Session */}
            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Clock className="h-4 w-4 text-blue-500" />
                During Your Session
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5" />
                  <span>Position yourself 12-18 inches from the light source</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5" />
                  <span>Wear protective eyewear if provided</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5" />
                  <span>Relax and remain still during the treatment</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5" />
                  <span>Notify staff immediately if you experience any discomfort</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5" />
                  <span>Do not look directly at the light source</span>
                </li>
              </ul>
            </div>

            <Separator />

            {/* After Your Session */}
            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Shield className="h-4 w-4 text-purple-500" />
                After Your Session
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5" />
                  <span>Apply a gentle, fragrance-free moisturizer</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5" />
                  <span>Use broad-spectrum SPF 30+ sunscreen for 24 hours</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5" />
                  <span>Avoid harsh skincare products for 24 hours</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5" />
                  <span>Stay hydrated and maintain a healthy skin routine</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5" />
                  <span>Follow your recommended treatment schedule for best results</span>
                </li>
              </ul>
            </div>

            {therapy.contraindications && therapy.contraindications.length > 0 && (
              <>
                <Separator />
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <p className="font-semibold mb-2">Contraindications - Do Not Proceed If:</p>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      {therapy.contraindications.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </AlertDescription>
                </Alert>
              </>
            )}

            <Separator />

            {/* Therapeutic Benefits */}
            <div>
              <h3 className="font-semibold mb-3">Expected Benefits</h3>
              <div className="flex flex-wrap gap-2">
                {therapy.therapeuticBenefits.map((benefit, idx) => (
                  <Badge key={idx} variant="secondary">
                    {benefit}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Session Cost */}
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-muted-foreground">Session Fee</p>
                  <p className="text-2xl font-bold text-primary">₹{sessionAmount}</p>
                </div>
                <Button onClick={onProceedToPayment} size="lg">
                  Proceed to Payment
                </Button>
              </div>
            </div>

            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription className="text-xs">
                By proceeding, you confirm that you have read and understood all pre-therapy instructions 
                and that you do not have any contraindications. This treatment is provided for educational 
                and wellness purposes. Consult a healthcare professional for medical advice.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
