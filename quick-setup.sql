-- Quick Setup Script for Auravixia Therapy 2
-- Run this in Supabase SQL Editor: https://supabase.com/dashboard/project/itdqbxvaiwspdbbooqpu/sql

-- Step 1: Create update function
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Step 2: Create sound_therapy_tracks table (MOST IMPORTANT FOR YOUR ERROR)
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

-- Step 3: Enable RLS on sound_therapy_tracks
ALTER TABLE public.sound_therapy_tracks ENABLE ROW LEVEL SECURITY;

-- Step 4: Create policy for sound_therapy_tracks (allow everyone to read)
DROP POLICY IF EXISTS "Anyone can view sound therapy tracks" ON public.sound_therapy_tracks;
CREATE POLICY "Anyone can view sound therapy tracks" 
ON public.sound_therapy_tracks 
FOR SELECT 
USING (true);

-- Step 5: Insert default sound therapy tracks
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

-- Step 6: Create other essential tables
CREATE TABLE IF NOT EXISTS public.sound_therapy_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  track_id UUID,
  modality TEXT NOT NULL,
  duration_seconds INTEGER NOT NULL DEFAULT 0,
  start_time TIMESTAMPTZ NOT NULL DEFAULT now(),
  end_time TIMESTAMPTZ,
  completed BOOLEAN DEFAULT false,
  avg_anxiety_level DECIMAL(4,2),
  avg_heart_rate DECIMAL(6,2),
  session_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  FOREIGN KEY (track_id) REFERENCES public.sound_therapy_tracks(id)
);

CREATE TABLE IF NOT EXISTS public.session_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  session_type TEXT NOT NULL,
  therapy_name TEXT NOT NULL,
  session_date TIMESTAMPTZ NOT NULL DEFAULT now(),
  duration_minutes INTEGER,
  status TEXT NOT NULL DEFAULT 'completed',
  report_generated BOOLEAN DEFAULT false,
  report_data JSONB,
  vitals_summary JSONB,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.sensor_readings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  session_id UUID,
  timestamp TIMESTAMPTZ NOT NULL DEFAULT now(),
  heart_rate INTEGER,
  skin_conductance DECIMAL(10,4),
  temperature DECIMAL(5,2),
  respiration_rate INTEGER,
  blood_pressure_systolic INTEGER,
  blood_pressure_diastolic INTEGER,
  oxygen_saturation INTEGER,
  anxiety_score DECIMAL(4,2),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.vr_therapy_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  phobia_type TEXT NOT NULL,
  severity_level INTEGER NOT NULL,
  session_number INTEGER NOT NULL DEFAULT 1,
  level INTEGER NOT NULL DEFAULT 0,
  duration_seconds INTEGER NOT NULL DEFAULT 0,
  start_time TIMESTAMPTZ NOT NULL DEFAULT now(),
  end_time TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'active',
  avg_heart_rate DECIMAL(6,2),
  avg_anxiety_level DECIMAL(4,2),
  max_heart_rate INTEGER,
  min_heart_rate INTEGER,
  session_notes TEXT,
  completed BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.phobia_assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  phobia_type TEXT NOT NULL,
  severity_level INTEGER NOT NULL,
  impact_on_life INTEGER NOT NULL,
  triggers TEXT[],
  avoidance_behaviors TEXT[],
  physical_symptoms TEXT[],
  baseline_heart_rate INTEGER,
  baseline_skin_conductance DECIMAL(10,4),
  baseline_temperature DECIMAL(5,2),
  baseline_anxiety_score DECIMAL(4,2),
  recommended_protocol TEXT,
  estimated_sessions INTEGER,
  assessment_data JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.sensor_devices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  device_name TEXT NOT NULL,
  device_type TEXT NOT NULL,
  device_id TEXT NOT NULL,
  is_calibrated BOOLEAN DEFAULT false,
  calibration_data JSONB,
  last_connected TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.saved_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  plan_name TEXT NOT NULL,
  description TEXT,
  therapies JSONB NOT NULL,
  frequency TEXT,
  duration_weeks INTEGER,
  goals TEXT[],
  recommended_by TEXT,
  status TEXT DEFAULT 'active',
  start_date TIMESTAMPTZ,
  end_date TIMESTAMPTZ,
  progress INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Step 7: Enable RLS on all tables
ALTER TABLE public.sound_therapy_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.session_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sensor_readings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vr_therapy_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.phobia_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sensor_devices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_plans ENABLE ROW LEVEL SECURITY;

-- Step 8: Create RLS policies
DROP POLICY IF EXISTS "Users can view their own sound sessions" ON public.sound_therapy_sessions;
CREATE POLICY "Users can view their own sound sessions" ON public.sound_therapy_sessions FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert their own sound sessions" ON public.sound_therapy_sessions;
CREATE POLICY "Users can insert their own sound sessions" ON public.sound_therapy_sessions FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own sound sessions" ON public.sound_therapy_sessions;
CREATE POLICY "Users can update their own sound sessions" ON public.sound_therapy_sessions FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can view their own session history" ON public.session_history;
CREATE POLICY "Users can view their own session history" ON public.session_history FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert their own session history" ON public.session_history;
CREATE POLICY "Users can insert their own session history" ON public.session_history FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own session history" ON public.session_history;
CREATE POLICY "Users can update their own session history" ON public.session_history FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can view their own sensor readings" ON public.sensor_readings;
CREATE POLICY "Users can view their own sensor readings" ON public.sensor_readings FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert their own sensor readings" ON public.sensor_readings;
CREATE POLICY "Users can insert their own sensor readings" ON public.sensor_readings FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can view their own sessions" ON public.vr_therapy_sessions;
CREATE POLICY "Users can view their own sessions" ON public.vr_therapy_sessions FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert their own sessions" ON public.vr_therapy_sessions;
CREATE POLICY "Users can insert their own sessions" ON public.vr_therapy_sessions FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own sessions" ON public.vr_therapy_sessions;
CREATE POLICY "Users can update their own sessions" ON public.vr_therapy_sessions FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can view their own assessments" ON public.phobia_assessments;
CREATE POLICY "Users can view their own assessments" ON public.phobia_assessments FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert their own assessments" ON public.phobia_assessments;
CREATE POLICY "Users can insert their own assessments" ON public.phobia_assessments FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can view their own devices" ON public.sensor_devices;
CREATE POLICY "Users can view their own devices" ON public.sensor_devices FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can manage their own devices" ON public.sensor_devices;
CREATE POLICY "Users can manage their own devices" ON public.sensor_devices FOR ALL USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can view their own saved plans" ON public.saved_plans;
CREATE POLICY "Users can view their own saved plans" ON public.saved_plans FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert their own saved plans" ON public.saved_plans;
CREATE POLICY "Users can insert their own saved plans" ON public.saved_plans FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own saved plans" ON public.saved_plans;
CREATE POLICY "Users can update their own saved plans" ON public.saved_plans FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete their own saved plans" ON public.saved_plans;
CREATE POLICY "Users can delete their own saved plans" ON public.saved_plans FOR DELETE USING (auth.uid() = user_id);

-- Step 9: Create indexes
CREATE INDEX IF NOT EXISTS idx_sound_therapy_sessions_user_id ON public.sound_therapy_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_session_history_user_id ON public.session_history(user_id);
CREATE INDEX IF NOT EXISTS idx_session_history_session_date ON public.session_history(session_date DESC);
CREATE INDEX IF NOT EXISTS idx_sensor_readings_user_id ON public.sensor_readings(user_id);
CREATE INDEX IF NOT EXISTS idx_sensor_readings_session_id ON public.sensor_readings(session_id);
CREATE INDEX IF NOT EXISTS idx_vr_therapy_sessions_user_id ON public.vr_therapy_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_phobia_assessments_user_id ON public.phobia_assessments(user_id);
CREATE INDEX IF NOT EXISTS idx_sensor_devices_user_id ON public.sensor_devices(user_id);
CREATE INDEX IF NOT EXISTS idx_saved_plans_user_id ON public.saved_plans(user_id);

-- Step 10: Verify setup
SELECT 'Setup complete! Sound therapy tracks:' as status;
SELECT COUNT(*) as track_count FROM public.sound_therapy_tracks;
SELECT 'All tables created successfully!' as status;
