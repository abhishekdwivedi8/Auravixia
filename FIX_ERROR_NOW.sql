-- ⚠️ COPY THIS ENTIRE FILE AND RUN IN SUPABASE SQL EDITOR ⚠️
-- URL: https://supabase.com/dashboard/project/itdqbxvaiwspdbbooqpu/sql

-- This will fix the "Failed to load sound therapy tracks" error

-- Create the sound_therapy_tracks table
CREATE TABLE IF NOT EXISTS public.sound_therapy_tracks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  modality TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  duration_seconds INTEGER NOT NULL,
  file_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.sound_therapy_tracks ENABLE ROW LEVEL SECURITY;

-- Allow everyone to read tracks (no login required)
DROP POLICY IF EXISTS "Anyone can view sound therapy tracks" ON public.sound_therapy_tracks;
CREATE POLICY "Anyone can view sound therapy tracks" 
ON public.sound_therapy_tracks 
FOR SELECT 
USING (true);

-- Insert the 9 default sound therapy tracks
INSERT INTO public.sound_therapy_tracks (modality, title, description, duration_seconds, file_url) VALUES
('binaural_beats', 'Deep Focus Binaural Beats', 'Enhance concentration and mental clarity', 1800, '/audio/brainwave-genius-wave.mp3'),
('brainwave', 'Genius Wave Activation', 'Activate your superbrain potential', 1800, '/audio/brainwave-genius-wave.mp3'),
('brainwave', 'Headache Relief Frequency', 'Natural pain relief through brainwave entrainment', 1200, '/audio/brainwave-headache-relief.mp3'),
('guided_imagery_music', 'Peaceful Journey', 'Guided visualization with therapeutic music', 1800, '/audio/guided-imagery.mp3'),
('guided_meditation', 'Mindful Relaxation', 'Deep meditation for stress relief', 1800, '/audio/guided-meditation.mp3'),
('mantra', 'Sacred Mantras', 'Traditional healing mantras', 1800, '/audio/guided-meditation.mp3'),
('rhythm_stabilizer', 'Rhythmic Balance', 'Stabilizing rhythmic patterns', 1800, '/audio/guided-meditation.mp3'),
('solfeggio', '528Hz Love Frequency', 'Ancient healing frequency for transformation', 1800, '/audio/solfeggio-frequencies.mp3'),
('sound_bath', 'Crystal Bowl Sound Bath', 'Immersive healing sound experience', 1800, '/audio/sound-bath.mp3')
ON CONFLICT DO NOTHING;

-- Verify the tracks were added
SELECT 'SUCCESS! Sound therapy tracks added:' as message, COUNT(*) as track_count FROM public.sound_therapy_tracks;
