export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      phobia_assessments: {
        Row: {
          assessment_data: Json | null
          avoidance_behaviors: string[] | null
          baseline_anxiety_score: number | null
          baseline_heart_rate: number | null
          baseline_skin_conductance: number | null
          baseline_temperature: number | null
          created_at: string
          estimated_sessions: number | null
          id: string
          impact_on_life: number
          phobia_type: string
          physical_symptoms: string[] | null
          recommended_protocol: string | null
          severity_level: number
          triggers: string[] | null
          user_id: string
        }
        Insert: {
          assessment_data?: Json | null
          avoidance_behaviors?: string[] | null
          baseline_anxiety_score?: number | null
          baseline_heart_rate?: number | null
          baseline_skin_conductance?: number | null
          baseline_temperature?: number | null
          created_at?: string
          estimated_sessions?: number | null
          id?: string
          impact_on_life: number
          phobia_type: string
          physical_symptoms?: string[] | null
          recommended_protocol?: string | null
          severity_level: number
          triggers?: string[] | null
          user_id: string
        }
        Update: {
          assessment_data?: Json | null
          avoidance_behaviors?: string[] | null
          baseline_anxiety_score?: number | null
          baseline_heart_rate?: number | null
          baseline_skin_conductance?: number | null
          baseline_temperature?: number | null
          created_at?: string
          estimated_sessions?: number | null
          id?: string
          impact_on_life?: number
          phobia_type?: string
          physical_symptoms?: string[] | null
          recommended_protocol?: string | null
          severity_level?: number
          triggers?: string[] | null
          user_id?: string
        }
        Relationships: []
      }
      saved_plans: {
        Row: {
          created_at: string
          description: string | null
          duration_weeks: number | null
          end_date: string | null
          frequency: string | null
          goals: string[] | null
          id: string
          plan_name: string
          progress: number | null
          recommended_by: string | null
          start_date: string | null
          status: string | null
          therapies: Json
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          duration_weeks?: number | null
          end_date?: string | null
          frequency?: string | null
          goals?: string[] | null
          id?: string
          plan_name: string
          progress?: number | null
          recommended_by?: string | null
          start_date?: string | null
          status?: string | null
          therapies: Json
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          duration_weeks?: number | null
          end_date?: string | null
          frequency?: string | null
          goals?: string[] | null
          id?: string
          plan_name?: string
          progress?: number | null
          recommended_by?: string | null
          start_date?: string | null
          status?: string | null
          therapies?: Json
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      sensor_devices: {
        Row: {
          calibration_data: Json | null
          created_at: string
          device_id: string
          device_name: string
          device_type: string
          id: string
          is_active: boolean | null
          is_calibrated: boolean | null
          last_connected: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          calibration_data?: Json | null
          created_at?: string
          device_id: string
          device_name: string
          device_type: string
          id?: string
          is_active?: boolean | null
          is_calibrated?: boolean | null
          last_connected?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          calibration_data?: Json | null
          created_at?: string
          device_id?: string
          device_name?: string
          device_type?: string
          id?: string
          is_active?: boolean | null
          is_calibrated?: boolean | null
          last_connected?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      sensor_readings: {
        Row: {
          anxiety_score: number | null
          blood_pressure_diastolic: number | null
          blood_pressure_systolic: number | null
          created_at: string
          heart_rate: number | null
          id: string
          oxygen_saturation: number | null
          respiration_rate: number | null
          session_id: string | null
          skin_conductance: number | null
          temperature: number | null
          timestamp: string
          user_id: string
        }
        Insert: {
          anxiety_score?: number | null
          blood_pressure_diastolic?: number | null
          blood_pressure_systolic?: number | null
          created_at?: string
          heart_rate?: number | null
          id?: string
          oxygen_saturation?: number | null
          respiration_rate?: number | null
          session_id?: string | null
          skin_conductance?: number | null
          temperature?: number | null
          timestamp?: string
          user_id: string
        }
        Update: {
          anxiety_score?: number | null
          blood_pressure_diastolic?: number | null
          blood_pressure_systolic?: number | null
          created_at?: string
          heart_rate?: number | null
          id?: string
          oxygen_saturation?: number | null
          respiration_rate?: number | null
          session_id?: string | null
          skin_conductance?: number | null
          temperature?: number | null
          timestamp?: string
          user_id?: string
        }
        Relationships: []
      }
      session_history: {
        Row: {
          created_at: string
          duration_minutes: number | null
          id: string
          notes: string | null
          report_data: Json | null
          report_generated: boolean | null
          session_date: string
          session_type: string
          status: string
          therapy_name: string
          updated_at: string
          user_id: string
          vitals_summary: Json | null
        }
        Insert: {
          created_at?: string
          duration_minutes?: number | null
          id?: string
          notes?: string | null
          report_data?: Json | null
          report_generated?: boolean | null
          session_date?: string
          session_type: string
          status?: string
          therapy_name: string
          updated_at?: string
          user_id: string
          vitals_summary?: Json | null
        }
        Update: {
          created_at?: string
          duration_minutes?: number | null
          id?: string
          notes?: string | null
          report_data?: Json | null
          report_generated?: boolean | null
          session_date?: string
          session_type?: string
          status?: string
          therapy_name?: string
          updated_at?: string
          user_id?: string
          vitals_summary?: Json | null
        }
        Relationships: []
      }
      sound_therapy_sessions: {
        Row: {
          avg_anxiety_level: number | null
          avg_heart_rate: number | null
          completed: boolean
          created_at: string
          duration_seconds: number
          end_time: string | null
          id: string
          modality: string
          session_notes: string | null
          start_time: string
          track_id: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          avg_anxiety_level?: number | null
          avg_heart_rate?: number | null
          completed?: boolean
          created_at?: string
          duration_seconds?: number
          end_time?: string | null
          id?: string
          modality: string
          session_notes?: string | null
          start_time?: string
          track_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avg_anxiety_level?: number | null
          avg_heart_rate?: number | null
          completed?: boolean
          created_at?: string
          duration_seconds?: number
          end_time?: string | null
          id?: string
          modality?: string
          session_notes?: string | null
          start_time?: string
          track_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sound_therapy_sessions_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "sound_therapy_tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      sound_therapy_tracks: {
        Row: {
          created_at: string
          description: string | null
          duration_seconds: number
          file_url: string | null
          id: string
          modality: string
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          duration_seconds: number
          file_url?: string | null
          id?: string
          modality: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          duration_seconds?: number
          file_url?: string | null
          id?: string
          modality?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      vr_therapy_sessions: {
        Row: {
          avg_anxiety_level: number | null
          avg_heart_rate: number | null
          completed: boolean | null
          created_at: string
          duration_seconds: number
          end_time: string | null
          id: string
          level: number
          max_heart_rate: number | null
          min_heart_rate: number | null
          phobia_type: string
          session_notes: string | null
          session_number: number
          severity_level: number
          start_time: string
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          avg_anxiety_level?: number | null
          avg_heart_rate?: number | null
          completed?: boolean | null
          created_at?: string
          duration_seconds?: number
          end_time?: string | null
          id?: string
          level?: number
          max_heart_rate?: number | null
          min_heart_rate?: number | null
          phobia_type: string
          session_notes?: string | null
          session_number?: number
          severity_level: number
          start_time?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          avg_anxiety_level?: number | null
          avg_heart_rate?: number | null
          completed?: boolean | null
          created_at?: string
          duration_seconds?: number
          end_time?: string | null
          id?: string
          level?: number
          max_heart_rate?: number | null
          min_heart_rate?: number | null
          phobia_type?: string
          session_notes?: string | null
          session_number?: number
          severity_level?: number
          start_time?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
