/**
 * LocalStorage Service - Complete Database Replacement
 * 
 * This service provides a complete localStorage-based implementation
 * that bypasses Supabase for temporary/offline usage.
 * 
 * Storage Keys:
 * - alh_current_user: Current authenticated user
 * - alh_users: All registered users
 * - alh_sensor_readings: IoT sensor data
 * - alh_vr_therapy_sessions: VR therapy sessions
 * - alh_phobia_assessments: Phobia assessments
 * - alh_sensor_devices: IoT device calibration
 * - alh_sound_therapy_sessions: Sound therapy sessions
 * - alh_sound_therapy_tracks: Audio tracks
 * - alh_session_history: Universal session history
 * - alh_saved_plans: Therapy plans
 * - alh_intake_data: User intake questionnaire data
 */

// ==================== TYPES ====================

export interface User {
  id: string;
  email: string;
  password: string; // In production, this should be hashed
  phone?: string;
  user_type: 'user' | 'admin';
  full_name?: string;
  created_at: string;
  email_verified: boolean;
}

export interface SensorReading {
  id: string;
  user_id: string;
  session_id?: string;
  timestamp: string;
  heart_rate?: number;
  skin_conductance?: number;
  temperature?: number;
  respiration_rate?: number;
  blood_pressure_systolic?: number;
  blood_pressure_diastolic?: number;
  oxygen_saturation?: number;
  anxiety_score?: number;
  created_at: string;
}

export interface VRTherapySession {
  id: string;
  user_id: string;
  phobia_type: string;
  severity_level: number;
  session_number: number;
  level: number;
  duration_seconds: number;
  start_time: string;
  end_time?: string;
  status: string;
  avg_heart_rate?: number;
  avg_anxiety_level?: number;
  max_heart_rate?: number;
  min_heart_rate?: number;
  session_notes?: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface PhobiaAssessment {
  id: string;
  user_id: string;
  phobia_type: string;
  severity_level: number;
  impact_on_life: number;
  triggers?: string[];
  avoidance_behaviors?: string[];
  physical_symptoms?: string[];
  baseline_heart_rate?: number;
  baseline_skin_conductance?: number;
  baseline_temperature?: number;
  baseline_anxiety_score?: number;
  recommended_protocol?: string;
  estimated_sessions?: number;
  assessment_data?: any;
  created_at: string;
}

export interface SensorDevice {
  id: string;
  user_id: string;
  device_name: string;
  device_type: string;
  device_id: string;
  is_calibrated: boolean;
  calibration_data?: any;
  last_connected?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface SoundTherapySession {
  id: string;
  user_id: string;
  track_id?: string;
  modality: string;
  duration_seconds: number;
  start_time: string;
  end_time?: string;
  completed: boolean;
  avg_anxiety_level?: number;
  avg_heart_rate?: number;
  session_notes?: string;
  created_at: string;
  updated_at: string;
}

export interface SoundTherapyTrack {
  id: string;
  modality: string;
  title: string;
  description?: string;
  duration_seconds: number;
  file_url?: string;
  created_at: string;
  updated_at: string;
}

export interface SessionHistory {
  id: string;
  user_id: string;
  session_type: string;
  therapy_name: string;
  session_date: string;
  duration_minutes?: number;
  status: string;
  report_generated: boolean;
  report_data?: any;
  vitals_summary?: any;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface SavedPlan {
  id: string;
  user_id: string;
  plan_name: string;
  description?: string;
  therapies: any;
  frequency?: string;
  duration_weeks?: number;
  goals?: string[];
  recommended_by?: string;
  status: string;
  start_date?: string;
  end_date?: string;
  progress: number;
  created_at: string;
  updated_at: string;
}

export interface IntakeData {
  user_id: string;
  medical_conditions: string[];
  primary_concern: string;
  concern_severity: number;
  has_sensitivities: boolean;
  recent_health_status: boolean;
  created_at: string;
}

// ==================== UTILITY FUNCTIONS ====================

const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

const getFromStorage = <T>(key: string): T[] => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error(`Error reading from localStorage (${key}):`, error);
    return [];
  }
};

const saveToStorage = <T>(key: string, data: T[]): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error saving to localStorage (${key}):`, error);
  }
};

// ==================== AUTHENTICATION ====================

export const authService = {
  signUp: async (email: string, password: string, phone?: string, userType: 'user' | 'admin' = 'user'): Promise<{ user: User | null; error: string | null }> => {
    const users = getFromStorage<User>('alh_users');
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
      return { user: null, error: 'User already exists' };
    }

    const newUser: User = {
      id: generateId(),
      email,
      password, // In production, hash this!
      phone,
      user_type: userType,
      full_name: email.split('@')[0],
      created_at: new Date().toISOString(),
      email_verified: true // Auto-verify for demo
    };

    users.push(newUser);
    saveToStorage('alh_users', users);
    
    // Auto-login
    const { password: _, ...userWithoutPassword } = newUser;
    localStorage.setItem('alh_current_user', JSON.stringify(userWithoutPassword));

    return { user: newUser, error: null };
  },

  signIn: async (email: string, password: string): Promise<{ user: User | null; error: string | null }> => {
    const users = getFromStorage<User>('alh_users');
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      return { user: null, error: 'Invalid credentials' };
    }

    const { password: _, ...userWithoutPassword } = user;
    localStorage.setItem('alh_current_user', JSON.stringify(userWithoutPassword));

    return { user, error: null };
  },

  signOut: async (): Promise<void> => {
    localStorage.removeItem('alh_current_user');
  },

  getCurrentUser: (): User | null => {
    try {
      const userData = localStorage.getItem('alh_current_user');
      return userData ? JSON.parse(userData) : null;
    } catch {
      return null;
    }
  },

  isAuthenticated: (): boolean => {
    return authService.getCurrentUser() !== null;
  }
};

// ==================== SENSOR READINGS ====================

export const sensorReadingsService = {
  insert: async (reading: Omit<SensorReading, 'id' | 'created_at'>): Promise<SensorReading> => {
    const readings = getFromStorage<SensorReading>('alh_sensor_readings');
    const newReading: SensorReading = {
      ...reading,
      id: generateId(),
      created_at: new Date().toISOString()
    };
    readings.push(newReading);
    saveToStorage('alh_sensor_readings', readings);
    return newReading;
  },

  getByUserId: (userId: string): SensorReading[] => {
    const readings = getFromStorage<SensorReading>('alh_sensor_readings');
    return readings.filter(r => r.user_id === userId);
  },

  getBySessionId: (sessionId: string): SensorReading[] => {
    const readings = getFromStorage<SensorReading>('alh_sensor_readings');
    return readings.filter(r => r.session_id === sessionId);
  },

  getLatest: (userId: string): SensorReading | null => {
    const readings = getFromStorage<SensorReading>('alh_sensor_readings');
    const userReadings = readings
      .filter(r => r.user_id === userId)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    return userReadings[0] || null;
  }
};

// ==================== VR THERAPY SESSIONS ====================

export const vrTherapySessionsService = {
  insert: async (session: Omit<VRTherapySession, 'id' | 'created_at' | 'updated_at'>): Promise<VRTherapySession> => {
    const sessions = getFromStorage<VRTherapySession>('alh_vr_therapy_sessions');
    const newSession: VRTherapySession = {
      ...session,
      id: generateId(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    sessions.push(newSession);
    saveToStorage('alh_vr_therapy_sessions', sessions);
    return newSession;
  },

  update: async (id: string, updates: Partial<VRTherapySession>): Promise<VRTherapySession | null> => {
    const sessions = getFromStorage<VRTherapySession>('alh_vr_therapy_sessions');
    const index = sessions.findIndex(s => s.id === id);
    if (index === -1) return null;

    sessions[index] = {
      ...sessions[index],
      ...updates,
      updated_at: new Date().toISOString()
    };
    saveToStorage('alh_vr_therapy_sessions', sessions);
    return sessions[index];
  },

  getByUserId: (userId: string): VRTherapySession[] => {
    const sessions = getFromStorage<VRTherapySession>('alh_vr_therapy_sessions');
    return sessions.filter(s => s.user_id === userId);
  }
};

// ==================== PHOBIA ASSESSMENTS ====================

export const phobiaAssessmentsService = {
  insert: async (assessment: Omit<PhobiaAssessment, 'id' | 'created_at'>): Promise<PhobiaAssessment> => {
    const assessments = getFromStorage<PhobiaAssessment>('alh_phobia_assessments');
    const newAssessment: PhobiaAssessment = {
      ...assessment,
      id: generateId(),
      created_at: new Date().toISOString()
    };
    assessments.push(newAssessment);
    saveToStorage('alh_phobia_assessments', assessments);
    return newAssessment;
  },

  getByUserId: (userId: string): PhobiaAssessment[] => {
    const assessments = getFromStorage<PhobiaAssessment>('alh_phobia_assessments');
    return assessments.filter(a => a.user_id === userId);
  }
};

// ==================== SENSOR DEVICES ====================

export const sensorDevicesService = {
  insert: async (device: Omit<SensorDevice, 'id' | 'created_at' | 'updated_at'>): Promise<SensorDevice> => {
    const devices = getFromStorage<SensorDevice>('alh_sensor_devices');
    const newDevice: SensorDevice = {
      ...device,
      id: generateId(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    devices.push(newDevice);
    saveToStorage('alh_sensor_devices', devices);
    return newDevice;
  },

  getByUserId: (userId: string): SensorDevice[] => {
    const devices = getFromStorage<SensorDevice>('alh_sensor_devices');
    return devices.filter(d => d.user_id === userId);
  },

  getCalibratedDevices: (userId: string): SensorDevice[] => {
    const devices = getFromStorage<SensorDevice>('alh_sensor_devices');
    return devices.filter(d => d.user_id === userId && d.is_calibrated);
  }
};

// ==================== SOUND THERAPY ====================

export const soundTherapySessionsService = {
  insert: async (session: Omit<SoundTherapySession, 'id' | 'created_at' | 'updated_at'>): Promise<SoundTherapySession> => {
    const sessions = getFromStorage<SoundTherapySession>('alh_sound_therapy_sessions');
    const newSession: SoundTherapySession = {
      ...session,
      id: generateId(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    sessions.push(newSession);
    saveToStorage('alh_sound_therapy_sessions', sessions);
    return newSession;
  },

  update: async (id: string, updates: Partial<SoundTherapySession>): Promise<SoundTherapySession | null> => {
    const sessions = getFromStorage<SoundTherapySession>('alh_sound_therapy_sessions');
    const index = sessions.findIndex(s => s.id === id);
    if (index === -1) return null;

    sessions[index] = {
      ...sessions[index],
      ...updates,
      updated_at: new Date().toISOString()
    };
    saveToStorage('alh_sound_therapy_sessions', sessions);
    return sessions[index];
  },

  getByUserId: (userId: string): SoundTherapySession[] => {
    const sessions = getFromStorage<SoundTherapySession>('alh_sound_therapy_sessions');
    return sessions.filter(s => s.user_id === userId);
  }
};

export const soundTherapyTracksService = {
  getAll: (): SoundTherapyTrack[] => {
    return getFromStorage<SoundTherapyTrack>('alh_sound_therapy_tracks');
  },

  getByModality: (modality: string): SoundTherapyTrack[] => {
    const tracks = getFromStorage<SoundTherapyTrack>('alh_sound_therapy_tracks');
    return tracks.filter(t => t.modality === modality);
  },

  // Initialize default tracks
  initializeDefaultTracks: (): void => {
    const existingTracks = getFromStorage<SoundTherapyTrack>('alh_sound_therapy_tracks');
    if (existingTracks.length > 0) return;

    const defaultTracks: SoundTherapyTrack[] = [
      {
        id: generateId(),
        modality: 'binaural_beats',
        title: 'Deep Focus Binaural Beats',
        description: 'Enhance concentration and mental clarity',
        duration_seconds: 1800,
        file_url: '/audio/brainwave-genius-wave.mp3',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: generateId(),
        modality: 'brainwave',
        title: 'Genius Wave Activation',
        description: 'Activate your superbrain potential',
        duration_seconds: 1800,
        file_url: '/audio/brainwave-genius-wave.mp3',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: generateId(),
        modality: 'brainwave',
        title: 'Headache Relief Frequency',
        description: 'Natural pain relief through brainwave entrainment',
        duration_seconds: 1200,
        file_url: '/audio/brainwave-headache-relief.mp3',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: generateId(),
        modality: 'guided_imagery_music',
        title: 'Peaceful Journey',
        description: 'Guided visualization with therapeutic music',
        duration_seconds: 1800,
        file_url: '/audio/guided-imagery.mp3',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: generateId(),
        modality: 'guided_meditation',
        title: 'Mindful Relaxation',
        description: 'Deep meditation for stress relief',
        duration_seconds: 1800,
        file_url: '/audio/guided-meditation.mp3',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: generateId(),
        modality: 'solfeggio',
        title: '528Hz Love Frequency',
        description: 'Ancient healing frequency for transformation',
        duration_seconds: 1800,
        file_url: '/audio/solfeggio-frequencies.mp3',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: generateId(),
        modality: 'sound_bath',
        title: 'Crystal Bowl Sound Bath',
        description: 'Immersive healing sound experience',
        duration_seconds: 1800,
        file_url: '/audio/sound-bath.mp3',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];

    saveToStorage('alh_sound_therapy_tracks', defaultTracks);
  }
};

// ==================== SESSION HISTORY ====================

export const sessionHistoryService = {
  insert: async (session: Omit<SessionHistory, 'id' | 'created_at' | 'updated_at'>): Promise<SessionHistory> => {
    const sessions = getFromStorage<SessionHistory>('alh_session_history');
    const newSession: SessionHistory = {
      ...session,
      id: generateId(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    sessions.push(newSession);
    saveToStorage('alh_session_history', sessions);
    return newSession;
  },

  update: async (id: string, updates: Partial<SessionHistory>): Promise<SessionHistory | null> => {
    const sessions = getFromStorage<SessionHistory>('alh_session_history');
    const index = sessions.findIndex(s => s.id === id);
    if (index === -1) return null;

    sessions[index] = {
      ...sessions[index],
      ...updates,
      updated_at: new Date().toISOString()
    };
    saveToStorage('alh_session_history', sessions);
    return sessions[index];
  },

  getByUserId: (userId: string): SessionHistory[] => {
    const sessions = getFromStorage<SessionHistory>('alh_session_history');
    return sessions
      .filter(s => s.user_id === userId)
      .sort((a, b) => new Date(b.session_date).getTime() - new Date(a.session_date).getTime());
  },

  getUnreportedSession: (userId: string): SessionHistory | null => {
    const sessions = getFromStorage<SessionHistory>('alh_session_history');
    const unreported = sessions
      .filter(s => s.user_id === userId && !s.report_generated)
      .sort((a, b) => new Date(b.session_date).getTime() - new Date(a.session_date).getTime());
    return unreported[0] || null;
  }
};

// ==================== SAVED PLANS ====================

export const savedPlansService = {
  insert: async (plan: Omit<SavedPlan, 'id' | 'created_at' | 'updated_at'>): Promise<SavedPlan> => {
    const plans = getFromStorage<SavedPlan>('alh_saved_plans');
    const newPlan: SavedPlan = {
      ...plan,
      id: generateId(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    plans.push(newPlan);
    saveToStorage('alh_saved_plans', plans);
    return newPlan;
  },

  update: async (id: string, updates: Partial<SavedPlan>): Promise<SavedPlan | null> => {
    const plans = getFromStorage<SavedPlan>('alh_saved_plans');
    const index = plans.findIndex(p => p.id === id);
    if (index === -1) return null;

    plans[index] = {
      ...plans[index],
      ...updates,
      updated_at: new Date().toISOString()
    };
    saveToStorage('alh_saved_plans', plans);
    return plans[index];
  },

  delete: async (id: string): Promise<boolean> => {
    const plans = getFromStorage<SavedPlan>('alh_saved_plans');
    const filtered = plans.filter(p => p.id !== id);
    if (filtered.length === plans.length) return false;
    saveToStorage('alh_saved_plans', filtered);
    return true;
  },

  getByUserId: (userId: string): SavedPlan[] => {
    const plans = getFromStorage<SavedPlan>('alh_saved_plans');
    return plans
      .filter(p => p.user_id === userId)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }
};

// ==================== INTAKE DATA ====================

export const intakeDataService = {
  save: (userId: string, data: Omit<IntakeData, 'user_id' | 'created_at'>): void => {
    const intakeData: IntakeData = {
      user_id: userId,
      ...data,
      created_at: new Date().toISOString()
    };
    localStorage.setItem(`alh_intake_${userId}`, JSON.stringify(intakeData));
  },

  get: (userId: string): IntakeData | null => {
    try {
      const data = localStorage.getItem(`alh_intake_${userId}`);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  }
};

// ==================== INITIALIZATION ====================

export const initializeLocalStorage = (): void => {
  // Initialize sound therapy tracks
  soundTherapyTracksService.initializeDefaultTracks();
  
  console.log('LocalStorage initialized successfully');
};

// Auto-initialize on import
initializeLocalStorage();
