import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Camera, Upload, Loader2, Clock, Zap, AlertTriangle, Play, Info } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { PreTherapyInstructions } from '@/components/PreTherapyInstructions';
import PaymentDialog from '@/components/PaymentDialog';
import LightTherapySession from '@/components/LightTherapySession';
import { mockSkinAnalysis } from '@/lib/mockSkinAnalysis';

interface LightTherapyRecommendation {
  therapyType: string;
  wavelength: string;
  duration: string;
  frequency: string;
  researchEvidence: string;
  therapeuticBenefits: string[];
  contraindications?: string[];
}

interface SkinAnalysisResult {
  skinAnalysis: {
    primaryConcerns: string[];
    skinType: string;
    specificAreas: string[];
    severityAssessment: Record<string, string>;
    recommendedTherapyCategories: string[];
  };
  lightTherapyRecommendations: LightTherapyRecommendation[];
  analysisDate: string;
  analyzedImageUrl?: string;
}

interface SkinAnalysisProps {
  onBack: () => void;
  onStartTherapy?: (therapyData: { concern: string; therapy: LightTherapyRecommendation }) => void;
}

export const SkinAnalysis: React.FC<SkinAnalysisProps> = ({ onBack, onStartTherapy }) => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<SkinAnalysisResult | null>(null);
  const [showCamera, setShowCamera] = useState(false);
  const [currentView, setCurrentView] = useState<'input' | 'results' | 'instructions' | 'payment' | 'session'>('input');
  const [selectedTherapy, setSelectedTherapy] = useState<LightTherapyRecommendation | null>(null);
  const [showPayment, setShowPayment] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const { toast } = useToast();

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    const readAsDataURL = (file: File) =>
      new Promise<string>((resolve, reject) => {
        const fr = new FileReader();
        fr.onload = () => resolve(fr.result as string);
        fr.onerror = () => reject(new Error('Failed to read image'));
        fr.readAsDataURL(file);
      });

    const invokeAnalysis = async (imageDataUrl: string) => {
      const { data, error } = await supabase.functions.invoke('skin-analysis', {
        body: { imageData: imageDataUrl },
      });
      if (error) throw error as any;
      if (!data?.skinAnalysis || !data?.lightTherapyRecommendations) {
        throw new Error('Invalid analysis response');
      }
      return data;
    };

    try {
      const imageDataUrl = await readAsDataURL(selectedImage);

      let attempt = 0;
      const maxAttempts = 3;
      let lastErr: any = null;

      while (attempt < maxAttempts) {
        try {
          const data = await invokeAnalysis(imageDataUrl);

          const resultWithImage = {
            ...data,
            analyzedImageUrl: imageDataUrl,
          };

          setAnalysisResult(resultWithImage);
          setCurrentView('results');
          
          // Check if demo mode
          if (data.demoMode) {
            toast({
              title: '⚠️ Demo Mode Active',
              description: 'Using simulated AI analysis. Get a Gemini API key for real AI-powered results.',
            });
          } else {
            toast({
              title: 'Analysis Complete',
              description: 'Your skin analysis and light therapy recommendations are ready.',
            });
          }
          return;
        } catch (e: any) {
          lastErr = e;
          // Backoff and retry on transient errors (rate limits, timeouts, network)
          const msg = e?.message || '';
          const status = e?.status ?? e?.code;
          const isTransient = status === 429 || status === 402 || /rate limit|timeout|fetch|network/i.test(msg);
          await new Promise((r) => setTimeout(r, 600 * (attempt + 1)));
          attempt += 1;
          if (!isTransient && attempt >= maxAttempts) break;
        }
      }

      console.error('Analysis failed after retries:', lastErr);
      console.log('Falling back to local demo mode...');
      
      // Fallback to local mock analysis
      try {
        const mockData = await mockSkinAnalysis();
        const resultWithImage = {
          ...mockData,
          analyzedImageUrl: imageDataUrl,
        };
        
        setAnalysisResult(resultWithImage);
        setCurrentView('results');
        
        toast({
          title: '⚠️ Local Demo Mode',
          description: 'Using local simulated analysis. Deploy Supabase Edge Function for real AI.',
        });
        return;
      } catch (mockError) {
        console.error('Mock analysis also failed:', mockError);
        toast({
          title: 'Analysis Failed',
          description: 'Unable to analyze the image. Please try again.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Error:', error);
      
      // Final fallback to local mock
      try {
        const mockData = await mockSkinAnalysis();
        const resultWithImage = {
          ...mockData,
          analyzedImageUrl: imagePreview || '',
        };
        
        setAnalysisResult(resultWithImage);
        setCurrentView('results');
        
        toast({
          title: '⚠️ Local Demo Mode',
          description: 'Using local simulated analysis. Check console for errors.',
        });
      } catch (mockError) {
        toast({
          title: 'Error',
          description: 'Something went wrong. Please try again.',
          variant: 'destructive',
        });
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user', width: 1280, height: 720 } 
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setShowCamera(true);
    } catch (error) {
      console.error('Camera access error:', error);
      toast({
        title: "Camera Access Denied",
        description: "Please allow camera access to take a photo.",
        variant: "destructive",
      });
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setShowCamera(false);
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        canvas.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], 'camera-capture.jpg', { type: 'image/jpeg' });
            setSelectedImage(file);
            setImagePreview(URL.createObjectURL(blob));
            stopCamera();
          }
        }, 'image/jpeg', 0.9);
      }
    }
  };

  const resetAnalysis = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setAnalysisResult(null);
    setCurrentView('input');
    setSelectedTherapy(null);
    setShowPayment(false);
    stopCamera();
  };

  const handleViewInstructions = (therapy: LightTherapyRecommendation) => {
    setSelectedTherapy(therapy);
    setCurrentView('instructions');
  };

  const handleProceedToPayment = () => {
    setShowPayment(true);
  };

  const handlePaymentSuccess = () => {
    setShowPayment(false);
    setCurrentView('session');
    toast({
      title: "Payment Successful",
      description: "Starting your therapy session now.",
    });
  };

  const handlePaymentCancel = () => {
    setShowPayment(false);
  };

  const handleSessionComplete = () => {
    resetAnalysis();
  };

  // Show therapy session if in session view
  if (currentView === 'session' && selectedTherapy && analysisResult) {
    const primaryConcern = analysisResult.skinAnalysis.primaryConcerns[0] || 'General Wellness';
    return (
      <LightTherapySession
        concern={primaryConcern}
        therapy={selectedTherapy}
        onComplete={handleSessionComplete}
        onBack={() => setCurrentView('results')}
        skinAnalysisData={{
          analyzedImageUrl: analysisResult.analyzedImageUrl,
          skinAnalysis: analysisResult.skinAnalysis
        }}
      />
    );
  }

  // Show pre-therapy instructions if in instructions view
  if (currentView === 'instructions' && selectedTherapy && analysisResult) {
    const primaryConcern = analysisResult.skinAnalysis.primaryConcerns[0] || 'General Wellness';
    return (
      <>
        <PreTherapyInstructions
          therapy={selectedTherapy}
          concern={primaryConcern}
          onProceedToPayment={handleProceedToPayment}
          onBack={() => setCurrentView('results')}
        />
        <PaymentDialog
          open={showPayment}
          onOpenChange={handlePaymentCancel}
          amount={149}
          therapyType={selectedTherapy.therapyType}
          onPaymentSuccess={handlePaymentSuccess}
        />
      </>
    );
  }

  if (currentView === 'results' && analysisResult) {
    const isDemoMode = (analysisResult as any).demoMode === true;
    
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-4xl mx-auto">
          {isDemoMode && (
            <Alert className="mb-6 border-amber-500 bg-amber-50">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              <AlertDescription>
                <strong>⚠️ Demo Mode Active</strong> - This is a simulated AI analysis for demonstration purposes. 
                For real AI-powered skin analysis, please configure your Gemini API key. 
                See <strong>GET_API_KEY_NOW.md</strong> for instructions (takes 2 minutes).
              </AlertDescription>
            </Alert>
          )}
          
          <Alert className="mb-6 border-primary bg-primary/5">
            <Info className="h-4 w-4" />
            <AlertDescription>
              <strong>ALH Medical Center</strong> - This analysis provides educational guidance only and is not a substitute for professional medical advice. Consult a dermatologist for serious skin concerns.
            </AlertDescription>
          </Alert>

          <div className="flex items-center gap-4 mb-6">
            <Button onClick={onBack} variant="outline">
              ← Back to Dashboard
            </Button>
            <Button onClick={resetAnalysis} variant="outline">
              New Analysis
            </Button>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Skin Analysis Results
              </CardTitle>
              <CardDescription>
                AI-powered analysis with evidence-based light therapy recommendations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-3">Primary Concerns</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {analysisResult.skinAnalysis.primaryConcerns.map((concern, index) => (
                      <Badge key={index} variant="secondary">
                        {concern}
                      </Badge>
                    ))}
                  </div>
                  
                  <h3 className="font-semibold mb-2">Skin Type</h3>
                  <Badge variant="outline" className="mb-4">
                    {analysisResult.skinAnalysis.skinType}
                  </Badge>
                  
                  <h3 className="font-semibold mb-3">Areas of Focus</h3>
                  <ul className="list-disc list-inside space-y-1">
                    {analysisResult.skinAnalysis.specificAreas.map((area, index) => (
                      <li key={index} className="text-sm text-muted-foreground">
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-3">Severity Assessment</h3>
                  <div className="space-y-2">
                    {Object.entries(analysisResult.skinAnalysis.severityAssessment).map(([concern, severity]) => (
                      <div key={concern} className="flex justify-between items-center">
                        <span className="text-sm">{concern}</span>
                        <Badge 
                          variant={severity === 'severe' ? 'destructive' : severity === 'moderate' ? 'default' : 'secondary'}
                        >
                          {severity}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            {analysisResult.lightTherapyRecommendations.map((therapy, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-blue-500" />
                    {therapy.therapyType}
                  </CardTitle>
                  <CardDescription>
                    Wavelength: {therapy.wavelength}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-blue-500" />
                          <div>
                            <p className="font-medium">Treatment Duration</p>
                            <p className="text-sm text-muted-foreground">{therapy.duration}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Zap className="h-4 w-4 text-green-500" />
                          <div>
                            <p className="font-medium">Frequency</p>
                            <p className="text-sm text-muted-foreground">{therapy.frequency}</p>
                          </div>
                        </div>
                        
                        <div>
                          <p className="font-medium mb-2">Therapeutic Benefits</p>
                          <ul className="list-disc list-inside space-y-1">
                            {therapy.therapeuticBenefits.map((benefit, idx) => (
                              <li key={idx} className="text-sm text-muted-foreground">
                                {benefit}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="space-y-4">
                        <div>
                          <p className="font-medium mb-2">Research Evidence</p>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {therapy.researchEvidence}
                          </p>
                        </div>
                        
                         {therapy.contraindications && therapy.contraindications.length > 0 && (
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <AlertTriangle className="h-4 w-4 text-amber-500" />
                              <p className="font-medium">Contraindications</p>
                            </div>
                            <ul className="list-disc list-inside space-y-1">
                              {therapy.contraindications.map((contraindication, idx) => (
                                <li key={idx} className="text-sm text-amber-700">
                                  {contraindication}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        <Button 
                          onClick={() => handleViewInstructions(therapy)} 
                          className="w-full mt-4"
                        >
                          <Play className="h-4 w-4 mr-2" />
                          View Instructions & Proceed
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <Button onClick={onBack} variant="outline">
            ← Back to Dashboard
          </Button>
        </div>

        <Alert className="mb-6">
          <Info className="h-4 w-4" />
          <AlertDescription>
            This tool provides educational guidance only and is not a substitute for professional medical advice. Consult a dermatologist for serious skin concerns.
          </AlertDescription>
        </Alert>

        <Card>
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              <Camera className="h-6 w-6" />
              AI Skin Analysis
            </CardTitle>
            <CardDescription>
              Upload a clear photo of your skin for personalized light therapy recommendations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {showCamera ? (
                <div className="space-y-4">
                  <div className="relative rounded-lg overflow-hidden bg-black">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      className="w-full"
                    />
                  </div>
                  <div className="flex gap-3">
                    <Button onClick={capturePhoto} className="flex-1">
                      <Camera className="h-4 w-4 mr-2" />
                      Capture Photo
                    </Button>
                    <Button onClick={stopCamera} variant="outline">
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : !imagePreview ? (
                <div className="border-2 border-dashed border-muted rounded-lg p-8 text-center">
                  <Camera className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-lg font-medium mb-2">Capture or Upload Your Photo</p>
                  <p className="text-sm text-muted-foreground mb-4">
                    For best results, use good lighting and take a clear, close-up photo
                  </p>
                  <div className="flex gap-3 justify-center">
                    <Button onClick={startCamera} variant="default">
                      <Camera className="h-4 w-4 mr-2" />
                      Take Photo
                    </Button>
                    <label htmlFor="image-upload">
                      <Button asChild variant="outline">
                        <span className="cursor-pointer">
                          <Upload className="h-4 w-4 mr-2" />
                          Upload Photo
                        </span>
                      </Button>
                    </label>
                  </div>
                  <input
                    id="image-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageSelect}
                    className="hidden"
                  />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative">
                    <img
                      src={imagePreview}
                      alt="Selected skin image"
                      className="w-full max-h-64 object-cover rounded-lg"
                    />
                  </div>
                  
                  <div className="flex gap-3">
                    <Button
                      onClick={analyzeImage}
                      disabled={isAnalyzing}
                      className="flex-1"
                    >
                      {isAnalyzing ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <Zap className="h-4 w-4 mr-2" />
                          Analyze Skin
                        </>
                      )}
                    </Button>
                    
                    <Button onClick={resetAnalysis} variant="outline">
                      Change Photo
                    </Button>
                  </div>
                </div>
              )}
              
              <canvas ref={canvasRef} className="hidden" />
              
              {!showCamera && (
                <>
                  <Separator />
                  
                  <div className="text-sm text-muted-foreground space-y-2">
                    <p className="font-medium">Tips for best results:</p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Use natural lighting or bright indoor lighting</li>
                      <li>Take the photo straight-on, not at an angle</li>
                      <li>Ensure your skin is clean and makeup-free</li>
                      <li>Focus on your main area of concern</li>
                    </ul>
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};