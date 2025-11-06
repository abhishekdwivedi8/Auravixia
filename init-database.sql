-- Complete Database Initialization Script for Auravixia Therapy 2
-- Run this in Supabase SQL Editor to set up all tables

-- ============================================
-- PART 1: Core Tables and Functions
-- ============================================

-- Create update_updated_at_column function
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- ============================================
-- PART 2: Sensor and IoT Tables
-- ============================================

-- Create sensor_readings table
CREATE TABLE IF NOT EXISTS public.sensor_readings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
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

-- Create sensor_devices table
CREATE TABLE IF NOT EXISTS public.sensor_devices (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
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

-- ============================================
-- PART 3: VR Therapy Tables
-- ============================================

-- Create vr_therapy_sessions table
CREATE TABLE IF NOT EXISTS public.vr_therapy_sessions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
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

-- Create phobia_assessments table
CREATE TABLE IF NOT EXISTS public.phobia_assessments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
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

-- ============================================
-- PART 4: Sound Therapy Tables
-- ============================================

-- Create sound_therapy_tracks table
CREATE TABLE IF NOT EXISTS public.sound_therapy_tracks (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  modality TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  duration_seconds INTEGER NOT NULL,
  file_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Create sound_therapy_sessions table
CREATE TABLE IF NOT EXISTS public.sound_therapy_sessions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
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

-- ============================================
-- PART 5: Session History and Plans
-- ============================================

-- Create session_history table
CREATE TABLE IF NOT EXISTS public.session_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  session_type TEXT NOT NULL,
  therapy_name TEXT NOT NULL,
  session_date TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  duration_minutes INTEGER,
  status TEXT NOT NULL DEFAULT 'completed',
  report_generated BOOLEAN DEFAULT false,
  report_data JSONB,
  vitals_summary JSONB,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create saved_plans table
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
  start_date TIMESTAMP WITH TIME ZONE,
  end_date TIMESTAMP WITH TIME ZONE,
  progress INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- ============================================
-- PART 6: Enable Row Level Security
-- ============================================

ALTER TABLE public.sensor_readings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vr_therapy_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.phobia_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sensor_devices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sound_therapy_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sound_therapy_tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.session_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_plans ENABLE ROW LEVEL SECURITY;

-- ============================================
-- PART 7: RLS Policies
-- ============================================

-- Sensor Readings Policies
CREATE POLICY "Users can view their own sensor readings" ON public.sensor_readings FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own sensor readings" ON public.sensor_readings FOR INSERT WITH CHECK (auth.uid() = user_id);

-- VR Therapy Sessions Policies
CREATE POLICY "Users can view their own sessions" ON public.vr_therapy_sessions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own sessions" ON public.vr_therapy_sessions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own sessions" ON public.vr_therapy_sessions FOR UPDATE USING (auth.uid() = user_id);

-- Phobia Assessments Policies
CREATE POLICY "Users can view their own assessments" ON public.phobia_assessments FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own assessments" ON public.phobia_assessments FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Sensor Devices Policies
CREATE POLICY "Users can view their own devices" ON public.sensor_devices FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can manage their own devices" ON public.sensor_devices FOR ALL USING (auth.uid() = user_id);

-- Sound Therapy Sessions Policies
CREATE POLICY "Users can view their own sound sessions" ON public.sound_therapy_sessions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own sound sessions" ON public.sound_therapy_sessions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own sound sessions" ON public.sound_therapy_sessions FOR UPDATE USING (auth.uid() = user_id);

-- Sound Therapy Tracks Policies (public read)
CREATE POLICY "Anyone can view sound therapy tracks" ON public.sound_therapy_tracks FOR SELECT USING (true);

-- Session History Policies
CREATE POLICY "Users can view their own session history" ON public.session_history FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own session history" ON public.session_history FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own session history" ON public.session_history FOR UPDATE USING (auth.uid() = user_id);

-- Saved Plans Policies
CREATE POLICY "Users can view their own saved plans" ON public.saved_plans FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own saved plans" ON public.saved_plans FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own saved plans" ON public.saved_plans FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own saved plans" ON public.saved_plans FOR DELETE USING (auth.uid() = user_id);

-- ============================================
-- PART 8: Indexes for Performance
-- ============================================

CREATE INDEX IF NOT EXISTS idx_sensor_readings_user_id ON public.sensor_readings(user_id);
CREATE INDEX IF NOT EXISTS idx_sensor_readings_session_id ON public.sensor_readings(session_id);
CREATE INDEX IF NOT EXISTS idx_sensor_readings_timestamp ON public.sensor_readings(timestamp);
CREATE INDEX IF NOT EXISTS idx_vr_therapy_sessions_user_id ON public.vr_therapy_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_phobia_assessments_user_id ON public.phobia_assessments(user_id);
CREATE INDEX IF NOT EXISTS idx_sensor_devices_user_id ON public.sensor_devices(user_id);
CREATE INDEX IF NOT EXISTS idx_sound_therapy_sessions_user_id ON public.sound_therapy_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_session_history_user_id ON public.session_history(user_id);
CREATE INDEX IF NOT EXISTS idx_session_history_session_date ON public.session_history(session_date DESC);
CREATE INDEX IF NOT EXISTS idx_saved_plans_user_id ON public.saved_plans(user_id);

-- ============================================
-- PART 9: Triggers
-- ============================================

CREATE TRIGGER update_sensor_devices_updated_at BEFORE UPDATE ON public.sensor_devices FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_vr_therapy_sessions_updated_at BEFORE UPDATE ON public.vr_therapy_sessions FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_sound_therapy_sessions_updated_at BEFORE UPDATE ON public.sound_therapy_sessions FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_sound_therapy_tracks_updated_at BEFORE UPDATE ON public.sound_therapy_tracks FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_session_history_updated_at BEFORE UPDATE ON public.session_history FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_saved_plans_updated_at BEFORE UPDATE ON public.saved_plans FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ============================================
-- PART 10: Session Stats Update Function
-- ============================================

CREATE OR REPLACE FUNCTION public.update_session_stats()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.session_id IS NOT NULL THEN
    UPDATE public.vr_therapy_sessions
    SET 
      avg_heart_rate = (SELECT AVG(heart_rate)::DECIMAL(6,2) FROM public.sensor_readings WHERE session_id = NEW.session_id AND heart_rate IS NOT NULL),
      avg_anxiety_level = (SELECT AVG(anxiety_score)::DECIMAL(4,2) FROM public.sensor_readings WHERE session_id = NEW.session_id AND anxiety_score IS NOT NULL),
      max_heart_rate = (SELECT MAX(heart_rate) FROM public.sensor_readings WHERE session_id = NEW.session_id AND heart_rate IS NOT NULL),
      min_heart_rate = (SELECT MIN(heart_rate) FROM public.sensor_readings WHERE session_id = NEW.session_id AND heart_rate IS NOT NULL),
      updated_at = now()
    WHERE id = NEW.session_id;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER update_session_stats_trigger AFTER INSERT ON public.sensor_readings FOR EACH ROW EXECUTE FUNCTION public.update_session_stats();

-- ============================================
-- PART 11: Initialize Default Data
-- ============================================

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

-- ============================================
-- VERIFICATION
-- ============================================

-- Check all tables exist
SELECT 'Tables created successfully!' as status;
SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' ORDER BY table_name;
