-- Update sound therapy tracks with correct audio file paths
UPDATE sound_therapy_tracks 
SET file_url = '/audio/guided-imagery.mp3'
WHERE modality = 'guided_imagery_music';

UPDATE sound_therapy_tracks 
SET file_url = '/audio/solfeggio-frequencies.mp3'
WHERE modality = 'solfeggio';

UPDATE sound_therapy_tracks 
SET file_url = '/audio/sound-bath.mp3'
WHERE modality = 'sound_bath';