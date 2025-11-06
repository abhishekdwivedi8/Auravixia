import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Volume2, Play, Pause, SkipBack, Music, CheckCircle, AlertTriangle, ArrowLeft, IndianRupee, Headphones } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { VitalsMonitor } from "./VitalsMonitor";
import { ReportActions } from "./ReportActions";
import PaymentDialog from "./PaymentDialog";

interface SoundTherapySessionProps {
  modality: string;
  onComplete: () => void;
  onBack: () => void;
}

interface Track {
  id: string;
  modality: string;
  title: string;
  description: string;
  duration_seconds: number;
  file_url: string | null;
}

export const SoundTherapySession = ({ modality, onComplete, onBack }: SoundTherapySessionProps) => {
  const [phase, setPhase] = useState<"pre" | "payment" | "active" | "complete">("pre");
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [patientName, setPatientName] = useState("");
  const audioRef = useRef<HTMLAudioElement | null>(null);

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

  // Fetch all tracks for selected modality
  useEffect(() => {
    const fetchTracks = async () => {
      const { data, error } = await supabase
        .from("sound_therapy_tracks")
        .select("*")
        .eq("modality", modality)
        .order('created_at', { ascending: true });

      if (error) {
        console.error("Error fetching tracks:", error);
        toast.error("Failed to load sound therapy tracks");
        return;
      }

      if (data && data.length > 0) {
        setTracks(data);
        setSelectedTrack(data[0]); // Select first track by default
        setDuration(data[0].duration_seconds);
      }
    };

    fetchTracks();
  }, [modality]);

  const startSession = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user || !selectedTrack) return;

    const { data, error } = await supabase
      .from("sound_therapy_sessions")
      .insert({
        user_id: user.id,
        track_id: selectedTrack.id,
        modality: modality,
      })
      .select()
      .single();

    if (error) {
      console.error("Error creating session:", error);
      toast.error("Failed to start session");
      return;
    }

    setSessionId(data.id);
    setPhase("active");
    toast.success("Sound therapy session started");
  };

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleAudioEnd = async () => {
    setIsPlaying(false);
    const { data: { user } } = await supabase.auth.getUser();
    
    if (sessionId) {
      const { error } = await supabase
        .from("sound_therapy_sessions")
        .update({
          completed: true,
          end_time: new Date().toISOString(),
          duration_seconds: Math.floor(currentTime),
        })
        .eq("id", sessionId);

      if (error) {
        console.error("Error updating session:", error);
      }
    }
    
    // Save to session history
    if (user && selectedTrack) {
      try {
        await supabase
          .from('session_history')
          .insert({
            user_id: user.id,
            session_type: 'sound_therapy',
            therapy_name: `${modalityLabels[modality]} - ${selectedTrack.title}`,
            session_date: new Date().toISOString(),
            duration_minutes: Math.floor(currentTime / 60),
            status: 'completed',
            notes: `Sound therapy session completed using ${modalityLabels[modality]} modality. Track: ${selectedTrack.title}`
          });
      } catch (error) {
        console.error('Error saving session history:', error);
      }
    }
    
    setPhase("complete");
    toast.success("Session completed!");
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const modalityLabels: Record<string, string> = {
    binaural_beats: "Binaural Beats",
    brainwave: "Brainwave Entrainment",
    guided_imagery_music: "Guided Imagery & Music",
    guided_meditation: "Guided Meditation",
    mantra: "Mantra Meditation",
    rhythm_stabilizer: "Rhythm Stabilizer",
    solfeggio: "Solfeggio Frequencies",
    sound_bath: "Sound Bath",
  };

  const modalityPrices: Record<string, number> = {
    binaural_beats: 129,
    brainwave: 179,
    guided_imagery_music: 249,
    guided_meditation: 159,
    mantra: 119,
    rhythm_stabilizer: 169,
    solfeggio: 199,
    sound_bath: 279,
  };

  const modalityInstructions: Record<string, string[]> = {
    binaural_beats: ["Use stereo headphones for optimal effect", "Find a quiet, comfortable space", "Close your eyes and relax"],
    brainwave: ["Wear comfortable headphones", "Sit or lie down comfortably", "Allow 10-15 minutes for the session"],
    guided_imagery_music: ["Use headphones for immersive experience", "Sit in a relaxed position", "Follow the guided visualizations"],
    guided_meditation: ["Find a peaceful environment", "Wear comfortable headphones", "Focus on your breath and the guidance"],
    mantra: ["Sit in a comfortable meditation posture", "Use headphones or speakers", "Repeat the mantras mentally or aloud"],
    rhythm_stabilizer: ["Use quality headphones", "Maintain a comfortable sitting position", "Allow the rhythm to guide your breathing"],
    solfeggio: ["Use stereo headphones for best results", "Relax in a quiet space", "Let the frequencies resonate through your body"],
    sound_bath: ["Lie down in a comfortable position", "Use headphones for immersive experience", "Allow the sounds to wash over you"],
  };

  const handleStartSession = () => {
    setShowPaymentDialog(true);
  };

  const handlePaymentSuccess = () => {
    setPhase("payment");
    startSession();
  };

  if (phase === "pre") {
    return (
      <div className="min-h-screen bg-gradient-subtle p-4">
        <div className="max-w-4xl mx-auto animate-fade-in">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 bg-gradient-calm rounded-full">
                <Music className="h-8 w-8 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">{modalityLabels[modality]}</h1>
            <p className="text-muted-foreground">Prepare for your sound therapy session</p>
          </div>

          {/* Track Selection */}
          {tracks.length > 0 && (
            <Card className="shadow-card mb-6">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Music className="h-6 w-6 text-primary" />
                  <span>Select Your Track</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {tracks.map((track) => (
                    <div
                      key={track.id}
                      onClick={() => {
                        setSelectedTrack(track);
                        setDuration(track.duration_seconds);
                      }}
                      className={`p-4 rounded-lg border cursor-pointer transition-all ${
                        selectedTrack?.id === track.id
                          ? "border-primary bg-primary/10"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">{track.title}</p>
                          <p className="text-sm text-muted-foreground mt-1">{track.description}</p>
                        </div>
                        <span className="text-sm font-semibold">{formatTime(track.duration_seconds)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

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
                {(modalityInstructions[modality] || modalityInstructions.guided_meditation).map((instruction, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-success" />
                    <span className="text-sm">{instruction}</span>
                  </div>
                ))}
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-success" />
                  <span className="text-sm">Ensure your device is fully charged or plugged in</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-success" />
                  <span className="text-sm">Set your phone to Do Not Disturb mode</span>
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
                    You can stop the session at any time by pressing the "End Session" button. 
                    If you feel uncomfortable or experience any adverse effects, stop immediately.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Session Details */}
          <Card className="shadow-card mb-6">
            <CardContent className="p-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Duration</p>
                  <p className="font-semibold">{selectedTrack ? formatTime(selectedTrack.duration_seconds) : "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Session Fee</p>
                  <p className="font-semibold">₹{modalityPrices[modality] || 199}</p>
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
            <Button 
              variant="default" 
              onClick={handleStartSession} 
              size="lg"
              disabled={!selectedTrack}
            >
              <IndianRupee className="h-4 w-4 mr-2" />
              Start Session - ₹{modalityPrices[modality] || 199}
            </Button>
          </div>
        </div>

        <PaymentDialog
          open={showPaymentDialog}
          onOpenChange={setShowPaymentDialog}
          amount={modalityPrices[modality] || 199}
          therapyType={modalityLabels[modality]}
          onPaymentSuccess={handlePaymentSuccess}
        />
      </div>
    );
  }

  if (phase === "active") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20 p-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Player */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Volume2 className="h-6 w-6 text-primary" />
                {modalityLabels[modality]}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Audio Element */}
              {selectedTrack?.file_url ? (
                <audio
                  ref={audioRef}
                  src={selectedTrack.file_url}
                  onTimeUpdate={handleTimeUpdate}
                  onEnded={handleAudioEnd}
                  onLoadedMetadata={() => {
                    if (audioRef.current) {
                      setDuration(audioRef.current.duration);
                      console.log("Audio loaded:", selectedTrack.file_url, "Duration:", audioRef.current.duration);
                    }
                  }}
                  onError={(e) => {
                    console.error("Audio error:", e);
                    toast.error("Failed to load audio. Please check the file.");
                  }}
                />
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <p>Audio file will be available soon.</p>
                  <p className="text-sm mt-2">Placeholder session running...</p>
                </div>
              )}

              {/* Visualization Area */}
              <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg p-12 text-center">
                <div className="animate-pulse">
                  <Music className="h-24 w-24 mx-auto text-primary/60" />
                </div>
              </div>

              {/* Progress */}
              <div className="space-y-2">
                <Progress value={(currentTime / duration) * 100} />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => {
                    if (audioRef.current) {
                      audioRef.current.currentTime = 0;
                      setCurrentTime(0);
                    }
                  }}
                >
                  <SkipBack className="h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  onClick={togglePlayPause}
                  disabled={!selectedTrack?.file_url}
                  className="h-16 w-16 rounded-full"
                >
                  {isPlaying ? (
                    <Pause className="h-8 w-8" />
                  ) : (
                    <Play className="h-8 w-8 ml-1" />
                  )}
                </Button>
              </div>

              <Button variant="outline" onClick={handleAudioEnd} className="w-full">
                End Session
              </Button>
            </CardContent>
          </Card>

          {/* Vitals Monitor */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="text-lg">Vital Signs</CardTitle>
            </CardHeader>
            <CardContent>
              <VitalsMonitor />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Complete phase
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20 p-8">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Session Complete</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center py-6">
            <div className="bg-green-500/20 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
              <Music className="h-12 w-12 text-green-600" />
            </div>
            <h3 className="text-2xl font-semibold mb-2">Great Session!</h3>
            <p className="text-muted-foreground">
              You completed {formatTime(currentTime)} of {modalityLabels[modality]}
            </p>
          </div>

          <ReportActions
            reportType="sound-therapy"
            sessionData={{
              modality: modalityLabels[modality],
              duration: formatTime(currentTime),
              sessionId: sessionId || "",
            }}
            patientName="Patient"
          />

          <div className="flex gap-4">
            <Button variant="outline" onClick={onBack} className="flex-1">
              Back to Dashboard
            </Button>
            <Button onClick={onComplete} className="flex-1">
              Done
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
