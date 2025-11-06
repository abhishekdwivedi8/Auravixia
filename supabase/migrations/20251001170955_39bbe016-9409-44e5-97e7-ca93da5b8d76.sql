-- Create table for IoT sensor data
CREATE TABLE public.sensor_readings (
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

-- Create table for VR therapy sessions
CREATE TABLE public.vr_therapy_sessions (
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

-- Create table for phobia assessments with baseline measurements
CREATE TABLE public.phobia_assessments (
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

-- Create table for sensor device management
CREATE TABLE public.sensor_devices (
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

-- Enable Row Level Security
ALTER TABLE public.sensor_readings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vr_therapy_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.phobia_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sensor_devices ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for sensor_readings
CREATE POLICY "Users can view their own sensor readings"
  ON public.sensor_readings FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own sensor readings"
  ON public.sensor_readings FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Create RLS policies for vr_therapy_sessions
CREATE POLICY "Users can view their own sessions"
  ON public.vr_therapy_sessions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own sessions"
  ON public.vr_therapy_sessions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own sessions"
  ON public.vr_therapy_sessions FOR UPDATE
  USING (auth.uid() = user_id);

-- Create RLS policies for phobia_assessments
CREATE POLICY "Users can view their own assessments"
  ON public.phobia_assessments FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own assessments"
  ON public.phobia_assessments FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Create RLS policies for sensor_devices
CREATE POLICY "Users can view their own devices"
  ON public.sensor_devices FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own devices"
  ON public.sensor_devices FOR ALL
  USING (auth.uid() = user_id);

-- Create function to update session statistics
CREATE OR REPLACE FUNCTION public.update_session_stats()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Update session stats when sensor readings are added
  IF NEW.session_id IS NOT NULL THEN
    UPDATE public.vr_therapy_sessions
    SET 
      avg_heart_rate = (
        SELECT AVG(heart_rate)::DECIMAL(6,2)
        FROM public.sensor_readings
        WHERE session_id = NEW.session_id AND heart_rate IS NOT NULL
      ),
      avg_anxiety_level = (
        SELECT AVG(anxiety_score)::DECIMAL(4,2)
        FROM public.sensor_readings
        WHERE session_id = NEW.session_id AND anxiety_score IS NOT NULL
      ),
      max_heart_rate = (
        SELECT MAX(heart_rate)
        FROM public.sensor_readings
        WHERE session_id = NEW.session_id AND heart_rate IS NOT NULL
      ),
      min_heart_rate = (
        SELECT MIN(heart_rate)
        FROM public.sensor_readings
        WHERE session_id = NEW.session_id AND heart_rate IS NOT NULL
      ),
      updated_at = now()
    WHERE id = NEW.session_id;
  END IF;
  
  RETURN NEW;
END;
$$;

-- Create trigger for automatic session stats updates
CREATE TRIGGER update_session_stats_trigger
AFTER INSERT ON public.sensor_readings
FOR EACH ROW
EXECUTE FUNCTION public.update_session_stats();

-- Create indexes for better query performance
CREATE INDEX idx_sensor_readings_user_id ON public.sensor_readings(user_id);
CREATE INDEX idx_sensor_readings_session_id ON public.sensor_readings(session_id);
CREATE INDEX idx_sensor_readings_timestamp ON public.sensor_readings(timestamp);
CREATE INDEX idx_vr_therapy_sessions_user_id ON public.vr_therapy_sessions(user_id);
CREATE INDEX idx_phobia_assessments_user_id ON public.phobia_assessments(user_id);
CREATE INDEX idx_sensor_devices_user_id ON public.sensor_devices(user_id);