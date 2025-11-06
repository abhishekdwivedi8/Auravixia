-- Drop the old check constraint on modality
ALTER TABLE public.sound_therapy_tracks DROP CONSTRAINT IF EXISTS sound_therapy_tracks_modality_check;

-- Drop foreign key temporarily
ALTER TABLE public.sound_therapy_sessions DROP CONSTRAINT IF EXISTS sound_therapy_sessions_track_id_fkey;

-- Update all sessions to null their track_id
UPDATE public.sound_therapy_sessions SET track_id = NULL;

-- Clear existing tracks
DELETE FROM public.sound_therapy_tracks;

-- Add new check constraint with the 8 modalities (using underscores)
ALTER TABLE public.sound_therapy_tracks 
  ADD CONSTRAINT sound_therapy_tracks_modality_check 
  CHECK (modality IN (
    'binaural_beats',
    'brainwave',
    'guided_imagery_music',
    'guided_meditation',
    'mantra',
    'rhythm_stabilizer',
    'solfeggio',
    'sound_bath'
  ));

-- Add the 8 new sound therapy modalities (using underscores in modality field)
INSERT INTO public.sound_therapy_tracks (modality, title, description, duration_seconds, file_url) VALUES
  ('binaural_beats', 'Binaural Beats', 'Brainwave synchronization through frequency differences', 1800, '/audio/binaural-beats.mp3'),
  ('brainwave', 'Brainwave Entrainment', 'Activate your superbrain with specialized frequencies', 1800, '/audio/brainwave-genius-wave.mp3'),
  ('guided_imagery_music', 'Guided Imagery & Music', 'Therapeutic music combined with guided visualization', 1800, '/audio/guided-imagery-music.mp3'),
  ('guided_meditation', 'Guided Meditation', 'Deep relaxation through guided mindfulness practice', 1800, '/audio/guided-meditation.mp3'),
  ('mantra', 'Mantra Meditation', 'Sacred sound vibrations for mental clarity', 1800, '/audio/mantra.mp3'),
  ('rhythm_stabilizer', 'Rhythm Stabilizer', 'Stabilizing rhythmic patterns for balance', 1800, '/audio/rhythm-stabilizer.mp3'),
  ('solfeggio', 'Solfeggio Frequencies', 'Ancient healing frequencies for wellness', 1800, '/audio/solfeggio.mp3'),
  ('sound_bath', 'Sound Bath', 'Immersive healing sound experience', 1800, '/audio/sound-bath.mp3');

-- Re-add foreign key with cascade
ALTER TABLE public.sound_therapy_sessions 
  ADD CONSTRAINT sound_therapy_sessions_track_id_fkey 
  FOREIGN KEY (track_id) 
  REFERENCES public.sound_therapy_tracks(id) 
  ON DELETE SET NULL;