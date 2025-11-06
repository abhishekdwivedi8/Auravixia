-- Create update_updated_at_column function if it doesn't exist
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create table for sound therapy tracks
CREATE TABLE public.sound_therapy_tracks (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  modality TEXT NOT NULL CHECK (modality IN ('binaural_beats', 'brainwave', 'guided_imagery_music', 'guided_meditation', 'mantra', 'rhythm_stabilizer', 'solfeggio', 'sound_bath')),
  title TEXT NOT NULL,
  description TEXT,
  duration_seconds INTEGER NOT NULL,
  file_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create table for sound therapy sessions
CREATE TABLE public.sound_therapy_sessions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  track_id UUID REFERENCES public.sound_therapy_tracks(id),
  modality TEXT NOT NULL,
  duration_seconds INTEGER NOT NULL DEFAULT 0,
  completed BOOLEAN NOT NULL DEFAULT false,
  session_notes TEXT,
  avg_heart_rate DECIMAL(6,2),
  avg_anxiety_level DECIMAL(4,2),
  start_time TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  end_time TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.sound_therapy_tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sound_therapy_sessions ENABLE ROW LEVEL SECURITY;

-- RLS policies for sound_therapy_tracks (public read access)
CREATE POLICY "Anyone can view sound therapy tracks"
ON public.sound_therapy_tracks
FOR SELECT
USING (true);

-- RLS policies for sound_therapy_sessions
CREATE POLICY "Users can view their own sound therapy sessions"
ON public.sound_therapy_sessions
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own sound therapy sessions"
ON public.sound_therapy_sessions
FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own sound therapy sessions"
ON public.sound_therapy_sessions
FOR UPDATE
USING (auth.uid() = user_id);

-- Trigger for updated_at
CREATE TRIGGER update_sound_therapy_tracks_updated_at
BEFORE UPDATE ON public.sound_therapy_tracks
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_sound_therapy_sessions_updated_at
BEFORE UPDATE ON public.sound_therapy_sessions
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert default placeholder tracks for each modality
INSERT INTO public.sound_therapy_tracks (modality, title, description, duration_seconds) VALUES
('binaural_beats', 'Binaural Beats Therapy', 'Synchronize brainwaves using binaural audio frequencies', 1200),
('brainwave', 'Brainwave Entrainment', 'Stimulate specific brainwave patterns for relaxation', 900),
('guided_imagery_music', 'Guided Imagery with Music', 'Combine visualization with therapeutic music', 1500),
('guided_meditation', 'Guided Meditation', 'Follow voice-guided meditation for stress relief', 1200),
('mantra', 'Mantra Meditation', 'Repetitive sound patterns for focused meditation', 1000),
('rhythm_stabilizer', 'Rhythm Stabilizer', 'Stabilize heart rate and breathing patterns', 800),
('solfeggio', 'Solfeggio Frequencies', 'Ancient healing frequencies for energy balance', 1100),
('sound_bath', 'Sound Bath Therapy', 'Immersive therapeutic sound experience', 1800);