-- Create session_history table to track all therapy sessions
CREATE TABLE public.session_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  session_type TEXT NOT NULL, -- 'vr_therapy', 'sound_therapy', 'light_therapy', etc.
  therapy_name TEXT NOT NULL,
  session_date TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  duration_minutes INTEGER,
  status TEXT NOT NULL DEFAULT 'completed', -- 'completed', 'interrupted', 'cancelled'
  report_generated BOOLEAN DEFAULT false,
  report_data JSONB,
  vitals_summary JSONB, -- Summary of vitals during session
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.session_history ENABLE ROW LEVEL SECURITY;

-- RLS Policies for session_history
CREATE POLICY "Users can view their own session history"
  ON public.session_history
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own session history"
  ON public.session_history
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own session history"
  ON public.session_history
  FOR UPDATE
  USING (auth.uid() = user_id);

-- Create saved_plans table for therapy plans
CREATE TABLE public.saved_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  plan_name TEXT NOT NULL,
  description TEXT,
  therapies JSONB NOT NULL, -- Array of therapy details
  frequency TEXT, -- 'daily', 'weekly', 'bi-weekly', etc.
  duration_weeks INTEGER,
  goals TEXT[],
  recommended_by TEXT, -- 'ai', 'doctor', 'self'
  status TEXT DEFAULT 'active', -- 'active', 'completed', 'paused'
  start_date TIMESTAMP WITH TIME ZONE,
  end_date TIMESTAMP WITH TIME ZONE,
  progress INTEGER DEFAULT 0, -- Percentage completion
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.saved_plans ENABLE ROW LEVEL SECURITY;

-- RLS Policies for saved_plans
CREATE POLICY "Users can view their own saved plans"
  ON public.saved_plans
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own saved plans"
  ON public.saved_plans
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own saved plans"
  ON public.saved_plans
  FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own saved plans"
  ON public.saved_plans
  FOR DELETE
  USING (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX idx_session_history_user_id ON public.session_history(user_id);
CREATE INDEX idx_session_history_session_date ON public.session_history(session_date DESC);
CREATE INDEX idx_saved_plans_user_id ON public.saved_plans(user_id);

-- Add trigger for updated_at
CREATE TRIGGER update_session_history_updated_at
  BEFORE UPDATE ON public.session_history
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_saved_plans_updated_at
  BEFORE UPDATE ON public.saved_plans
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();