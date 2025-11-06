-- Update existing brainwave track with the first audio file
UPDATE public.sound_therapy_tracks
SET 
  file_url = '/audio/brainwave-headache-relief.mp3',
  title = '10 Minute Headache Relief - Brainwave Entrainment',
  description = 'Brainwave entrainment music for headache relief and deep relaxation',
  duration_seconds = 600
WHERE modality = 'brainwave';

-- Add second brainwave track
INSERT INTO public.sound_therapy_tracks (modality, title, description, duration_seconds, file_url) 
VALUES (
  'brainwave',
  'The Genius Wave - Theta Brainwave Activation',
  'Activate your superbrain in 7 minutes with theta brainwave frequencies',
  420,
  '/audio/brainwave-genius-wave.mp3'
);