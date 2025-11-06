# LocalStorage Implementation Guide

## Overview

This document explains the complete localStorage-based implementation that bypasses Supabase database for temporary/offline usage.

## Architecture

### Storage Keys

All data is stored in localStorage with the following keys:

- `alh_current_user` - Currently authenticated user
- `alh_users` - All registered users
- `alh_sensor_readings` - IoT sensor data
- `alh_vr_therapy_sessions` - VR therapy sessions
- `alh_phobia_assessments` - Phobia assessments
- `alh_sensor_devices` - IoT device calibration data
- `alh_sound_therapy_sessions` - Sound therapy sessions
- `alh_sound_therapy_tracks` - Audio track library
- `alh_session_history` - Universal session history
- `alh_saved_plans` - Therapy plans
- `alh_intake_{userId}` - User-specific intake data

## Complete Logic Flow

### 1. Authentication Flow

**Sign Up:**
```typescript
import { authService } from '@/lib/localStorageService';

const result = await authService.signUp(email, password, phone, 'user');
if (result.error) {
  // Handle error
} else {
  // User created and auto-logged in
  const user = result.user;
}
```

**Sign In:**
```typescript
const result = await authService.signIn(email, password);
if (result.error) {
  // Invalid credentials
} else {
  // User logged in
}
```

**Get Current User:**
```typescript
const user = authService.getCurrentUser();
if (user) {
  // User is authenticated
}
```

**Sign Out:**
```typescript
await authService.signOut();
```

### 2. Intake Questionnaire Flow

**Save Intake Data:**
```typescript
import { intakeDataService } from '@/lib/localStorageService';

intakeDataService.save(userId, {
  medical_conditions: ['epilepsy', 'pregnancy'],
  primary_concern: 'stress',
  concern_severity: 7,
  has_sensitivities: false,
  recent_health_status: false
});
```

**Retrieve Intake Data:**
```typescript
const intakeData = intakeDataService.get(userId);
```


### 3. Sensor Calibration Flow

**Save Calibrated Devices:**
```typescript
import { sensorDevicesService } from '@/lib/localStorageService';

const device = await sensorDevicesService.insert({
  user_id: userId,
  device_name: 'Heart Rate Monitor',
  device_type: 'ECG',
  device_id: 'heart_rate',
  is_calibrated: true,
  calibration_data: { baseline: { heart_rate: 72, skin_conductance: 2.8 } },
  last_connected: new Date().toISOString(),
  is_active: true
});
```

**Get Calibrated Devices:**
```typescript
const devices = sensorDevicesService.getCalibratedDevices(userId);
```

### 4. Sensor Readings Flow

**Insert Real-Time Sensor Data:**
```typescript
import { sensorReadingsService } from '@/lib/localStorageService';

const reading = await sensorReadingsService.insert({
  user_id: userId,
  session_id: sessionId,
  timestamp: new Date().toISOString(),
  heart_rate: 75,
  skin_conductance: 3.2,
  temperature: 36.8,
  respiration_rate: 16,
  anxiety_score: 4.5
});
```

**Get Latest Reading:**
```typescript
const latestReading = sensorReadingsService.getLatest(userId);
```

**Get Session Readings:**
```typescript
const sessionReadings = sensorReadingsService.getBySessionId(sessionId);
```

### 5. Phobia Assessment Flow

**Save Assessment:**
```typescript
import { phobiaAssessmentsService } from '@/lib/localStorageService';

const assessment = await phobiaAssessmentsService.insert({
  user_id: userId,
  phobia_type: 'heights',
  severity_level: 8,
  impact_on_life: 7,
  triggers: ['Visual exposure', 'Unexpected encounters'],
  avoidance_behaviors: ['Avoiding specific locations'],
  physical_symptoms: ['Rapid heartbeat', 'Sweating'],
  baseline_heart_rate: 72,
  recommended_protocol: 'Graduated Height Exposure',
  estimated_sessions: 12,
  assessment_data: { /* full assessment */ }
});
```

### 6. VR Therapy Session Flow

**Create Session:**
```typescript
import { vrTherapySessionsService } from '@/lib/localStorageService';

const session = await vrTherapySessionsService.insert({
  user_id: userId,
  phobia_type: 'heights',
  severity_level: 8,
  session_number: 1,
  level: 0,
  duration_seconds: 0,
  start_time: new Date().toISOString(),
  status: 'active',
  completed: false
});
```

**Update Session:**
```typescript
await vrTherapySessionsService.update(sessionId, {
  end_time: new Date().toISOString(),
  duration_seconds: 1800,
  status: 'completed',
  completed: true,
  avg_heart_rate: 78,
  avg_anxiety_level: 5.2
});
```

### 7. Sound Therapy Flow

**Get Tracks by Modality:**
```typescript
import { soundTherapyTracksService } from '@/lib/localStorageService';

const tracks = soundTherapyTracksService.getByModality('binaural_beats');
```

**Create Sound Session:**
```typescript
import { soundTherapySessionsService } from '@/lib/localStorageService';

const session = await soundTherapySessionsService.insert({
  user_id: userId,
  track_id: trackId,
  modality: 'binaural_beats',
  duration_seconds: 0,
  start_time: new Date().toISOString(),
  completed: false
});
```

**Complete Session:**
```typescript
await soundTherapySessionsService.update(sessionId, {
  end_time: new Date().toISOString(),
  duration_seconds: 1800,
  completed: true,
  avg_heart_rate: 68,
  avg_anxiety_level: 3.5
});
```

### 8. Session History Flow

**Save to History:**
```typescript
import { sessionHistoryService } from '@/lib/localStorageService';

const history = await sessionHistoryService.insert({
  user_id: userId,
  session_type: 'vr_therapy',
  therapy_name: 'VR Therapy - Heights (Level 1)',
  session_date: new Date().toISOString(),
  duration_minutes: 30,
  status: 'completed',
  report_generated: false,
  vitals_summary: {
    avg_heart_rate: 78,
    avg_anxiety_level: 5.2
  },
  notes: 'Patient completed exposure therapy successfully'
});
```

**Get User History:**
```typescript
const sessions = sessionHistoryService.getByUserId(userId);
```

**Update Report Status:**
```typescript
await sessionHistoryService.update(sessionId, {
  report_generated: true,
  report_data: { /* report content */ }
});
```

### 9. Saved Plans Flow

**Create Plan:**
```typescript
import { savedPlansService } from '@/lib/localStorageService';

const plan = await savedPlansService.insert({
  user_id: userId,
  plan_name: 'Stress Relief Program',
  description: 'Comprehensive stress management',
  therapies: [
    { type: 'sound_therapy', modality: 'binaural_beats' },
    { type: 'light_therapy', wavelength: '660nm' }
  ],
  frequency: 'daily',
  duration_weeks: 8,
  goals: ['Reduce stress', 'Improve sleep'],
  recommended_by: 'ai',
  status: 'active',
  progress: 0
});
```

**Update Progress:**
```typescript
await savedPlansService.update(planId, {
  progress: 45,
  status: 'active'
});
```

**Delete Plan:**
```typescript
await savedPlansService.delete(planId);
```


## Component Integration Examples

### Example 1: AuthPage Component

Replace Supabase calls with localStorage:

```typescript
// OLD (Supabase)
const { error } = await supabase.auth.signInWithPassword({
  email: loginData.email,
  password: loginData.password,
});

// NEW (LocalStorage)
import { authService } from '@/lib/localStorageService';

const { user, error } = await authService.signIn(
  loginData.email,
  loginData.password
);

if (error) {
  // Handle error
} else {
  onLogin(userType, user);
}
```

### Example 2: VRTherapySession Component

```typescript
// OLD (Supabase)
const { data: session } = await supabase
  .from('vr_therapy_sessions')
  .insert({
    user_id: user.id,
    phobia_type: assessment.phobiaType,
    severity_level: assessment.severityLevel,
    level: currentLevel,
    status: 'active'
  })
  .select()
  .single();

// NEW (LocalStorage)
import { vrTherapySessionsService, authService } from '@/lib/localStorageService';

const user = authService.getCurrentUser();
if (user) {
  const session = await vrTherapySessionsService.insert({
    user_id: user.id,
    phobia_type: assessment.phobiaType,
    severity_level: assessment.severityLevel,
    session_number: 1,
    level: currentLevel,
    duration_seconds: 0,
    start_time: new Date().toISOString(),
    status: 'active',
    completed: false
  });
  setSessionId(session.id);
}
```

### Example 3: SensorCalibration Component

```typescript
// OLD (Supabase)
await supabase.from('sensor_devices').insert({
  user_id: user.id,
  device_name: sensor.name,
  device_type: sensor.type,
  device_id: sensor.id,
  is_calibrated: true,
  calibration_data: { baseline },
  last_connected: new Date().toISOString(),
  is_active: true
});

// NEW (LocalStorage)
import { sensorDevicesService, authService } from '@/lib/localStorageService';

const user = authService.getCurrentUser();
if (user) {
  for (const sensor of sensors) {
    await sensorDevicesService.insert({
      user_id: user.id,
      device_name: sensor.name,
      device_type: sensor.type,
      device_id: sensor.id,
      is_calibrated: true,
      calibration_data: { baseline },
      last_connected: new Date().toISOString(),
      is_active: true
    });
  }
}
```

### Example 4: SessionHistory Component

```typescript
// OLD (Supabase)
const { data, error } = await supabase
  .from("session_history")
  .select("*")
  .eq("user_id", user.id)
  .order("session_date", { ascending: false });

// NEW (LocalStorage)
import { sessionHistoryService, authService } from '@/lib/localStorageService';

const user = authService.getCurrentUser();
if (user) {
  const sessions = sessionHistoryService.getByUserId(user.id);
  setSessions(sessions);
}
```

### Example 5: VitalsMonitor Component

```typescript
// OLD (Supabase Real-time)
const channel = supabase
  .channel('vitals-monitor')
  .on('postgres_changes', {
    event: 'INSERT',
    schema: 'public',
    table: 'sensor_readings'
  }, (payload) => {
    setVitals({
      heartRate: payload.new.heart_rate,
      skinConductance: payload.new.skin_conductance,
      temperature: payload.new.temperature,
      anxietyScore: payload.new.anxiety_score,
    });
  })
  .subscribe();

// NEW (LocalStorage with Polling)
import { sensorReadingsService, authService } from '@/lib/localStorageService';

useEffect(() => {
  const user = authService.getCurrentUser();
  if (!user) return;

  const interval = setInterval(() => {
    const latestReading = sensorReadingsService.getLatest(user.id);
    if (latestReading) {
      setVitals({
        heartRate: latestReading.heart_rate || 0,
        skinConductance: latestReading.skin_conductance || 0,
        temperature: latestReading.temperature || 0,
        anxietyScore: latestReading.anxiety_score || 0,
      });
    }
  }, 2000); // Poll every 2 seconds

  return () => clearInterval(interval);
}, []);
```

## Data Migration

### Export Data from LocalStorage

```typescript
const exportData = () => {
  const data = {
    users: localStorage.getItem('alh_users'),
    sessions: localStorage.getItem('alh_session_history'),
    plans: localStorage.getItem('alh_saved_plans'),
    // ... other keys
  };
  
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `alh-backup-${Date.now()}.json`;
  a.click();
};
```

### Import Data to LocalStorage

```typescript
const importData = (jsonData: string) => {
  const data = JSON.parse(jsonData);
  Object.keys(data).forEach(key => {
    if (data[key]) {
      localStorage.setItem(key, data[key]);
    }
  });
};
```

## Testing

### Clear All Data

```typescript
const clearAllData = () => {
  const keys = [
    'alh_current_user',
    'alh_users',
    'alh_sensor_readings',
    'alh_vr_therapy_sessions',
    'alh_phobia_assessments',
    'alh_sensor_devices',
    'alh_sound_therapy_sessions',
    'alh_sound_therapy_tracks',
    'alh_session_history',
    'alh_saved_plans'
  ];
  
  keys.forEach(key => localStorage.removeItem(key));
  
  // Also clear intake data
  Object.keys(localStorage).forEach(key => {
    if (key.startsWith('alh_intake_')) {
      localStorage.removeItem(key);
    }
  });
};
```

### Create Test User

```typescript
import { authService } from '@/lib/localStorageService';

const createTestUser = async () => {
  const result = await authService.signUp(
    'test@example.com',
    'password123',
    '1234567890',
    'user'
  );
  return result.user;
};
```


## Complete Application Flow with LocalStorage

### User Journey Flow

```
1. Landing → AuthPage
   ├─ Sign Up: authService.signUp()
   └─ Sign In: authService.signIn()
   
2. Authentication Success → IntakeQuestionnaire
   └─ Save: intakeDataService.save()
   
3. Questionnaire Complete → ConsentPage
   └─ Accept → Dashboard
   
4. Dashboard → Therapy Selection
   ├─ VR Therapy
   │  ├─ Sensor Calibration: sensorDevicesService.insert()
   │  ├─ Phobia Assessment: phobiaAssessmentsService.insert()
   │  ├─ VR Session: vrTherapySessionsService.insert()
   │  ├─ Real-time Vitals: sensorReadingsService.insert()
   │  └─ Complete: sessionHistoryService.insert()
   │
   ├─ Sound Therapy
   │  ├─ Get Tracks: soundTherapyTracksService.getByModality()
   │  ├─ Start Session: soundTherapySessionsService.insert()
   │  ├─ Monitor Vitals: sensorReadingsService.insert()
   │  └─ Complete: sessionHistoryService.insert()
   │
   ├─ Light Therapy
   │  ├─ Skin Analysis (Gemini API - still external)
   │  ├─ Start Session: sessionHistoryService.insert()
   │  └─ Complete: sessionHistoryService.update()
   │
   └─ Session History
      └─ View: sessionHistoryService.getByUserId()
```

## Edge Functions Replacement

### Phobia Assessment (Local Implementation)

```typescript
// Replace supabase.functions.invoke('phobia-assessment')
const generatePhobiaAssessment = (formData: any, baselineSensorData: any) => {
  const getTherapyProtocol = (phobia: string, severity: number) => {
    const protocols: any = {
      heights: {
        protocol: "Graduated Height Exposure",
        sessions: severity > 7 ? 12 : 8,
        duration: "30-45 minutes",
        evidence: "Emmelkamp et al. (2019) showed 85% success rate",
        progression: [
          { level: 1, description: "Ground floor balcony (3m height)", duration: "10 minutes" },
          { level: 2, description: "Second floor viewing (6m height)", duration: "15 minutes" },
          { level: 3, description: "High-rise balcony (20m height)", duration: "20 minutes" },
          { level: 4, description: "Skyscraper observation deck (100m+)", duration: "25 minutes" }
        ]
      },
      // ... other phobias
    };
    return protocols[phobia] || protocols.heights;
  };

  const therapy = getTherapyProtocol(formData.phobiaType, formData.severityLevel);
  
  return {
    assessment: {
      phobiaType: formData.phobiaType,
      severityLevel: formData.severityLevel,
      riskLevel: formData.severityLevel >= 8 ? "High" : formData.severityLevel >= 5 ? "Moderate" : "Low",
      recommendedProtocol: therapy.protocol,
      estimatedSessions: therapy.sessions,
      sessionDuration: therapy.duration,
      progressionPlan: therapy.progression,
      researchEvidence: therapy.evidence,
      safetyConsiderations: [
        "Gradual exposure progression",
        "Real-time anxiety monitoring",
        "Immediate session termination available"
      ]
    }
  };
};

// Usage in component
const handleSubmit = async () => {
  const user = authService.getCurrentUser();
  if (!user) return;

  const devices = sensorDevicesService.getCalibratedDevices(user.id);
  const baselineSensorData = devices[0]?.calibration_data?.baseline;

  const result = generatePhobiaAssessment(formData, baselineSensorData);

  // Store assessment
  await phobiaAssessmentsService.insert({
    user_id: user.id,
    phobia_type: formData.phobiaType,
    severity_level: formData.severityLevel,
    impact_on_life: formData.impactOnLife,
    triggers: formData.triggers,
    avoidance_behaviors: formData.avoidanceBehaviors,
    physical_symptoms: formData.physicalSymptoms,
    baseline_heart_rate: baselineSensorData?.heart_rate,
    recommended_protocol: result.assessment.recommendedProtocol,
    estimated_sessions: result.assessment.estimatedSessions,
    assessment_data: result.assessment
  });

  onComplete(result.assessment);
};
```

### Report Generation (Local Implementation)

```typescript
// Replace supabase.functions.invoke('generate-report')
const generateHTMLReport = (reportData: any) => {
  const { patientName, reportType, sessionData } = reportData;
  const currentDate = new Date().toLocaleDateString();

  let sessionDetails = '';
  
  if (reportType === 'vr-therapy') {
    sessionDetails = `
      <h2>VR Therapy Session Report</h2>
      <p>Phobia Type: ${sessionData.phobiaType}</p>
      <p>Session Level: ${sessionData.level}</p>
      <p>Duration: ${sessionData.duration} minutes</p>
      <p>Average Heart Rate: ${sessionData.avgHeartRate} BPM</p>
      <p>Average Anxiety: ${sessionData.avgAnxiety}/10</p>
    `;
  }
  // ... other report types

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Medical Report - ${patientName}</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        h1 { color: #0066cc; }
        .section { margin: 20px 0; }
      </style>
    </head>
    <body>
      <h1>ALH Medical Report</h1>
      <p>Patient: ${patientName}</p>
      <p>Date: ${currentDate}</p>
      ${sessionDetails}
    </body>
    </html>
  `;
};

// Usage in ReportActions component
const generateReport = async (action: 'view' | 'download' | 'email') => {
  const htmlReport = generateHTMLReport({
    patientName,
    reportType,
    sessionData
  });

  if (action === 'view') {
    const reportWindow = window.open('', '_blank');
    if (reportWindow) {
      reportWindow.document.write(htmlReport);
      reportWindow.document.close();
    }
  } else if (action === 'download') {
    // Use jsPDF as before
    await generatePDFReport();
  }

  // Update session history
  const user = authService.getCurrentUser();
  if (user) {
    const unreportedSession = sessionHistoryService.getUnreportedSession(user.id);
    if (unreportedSession) {
      await sessionHistoryService.update(unreportedSession.id, {
        report_generated: true,
        report_data: { reportType, sessionData, generatedAt: new Date().toISOString() }
      });
    }
  }
};
```

## Advantages of LocalStorage Implementation

1. **No Network Dependency**: Works completely offline
2. **Instant Performance**: No API latency
3. **Privacy**: Data stays on user's device
4. **Cost-Free**: No database hosting costs
5. **Simple Debugging**: Easy to inspect in DevTools
6. **No Authentication Complexity**: Simple user management

## Limitations

1. **Storage Limit**: ~5-10MB per domain
2. **No Server-Side Logic**: All processing client-side
3. **No Real-Time Sync**: Between devices
4. **Data Loss Risk**: If browser data cleared
5. **No Backup**: Unless manually exported
6. **Single Device**: Data not shared across devices

## Best Practices

1. **Regular Backups**: Implement auto-export feature
2. **Data Validation**: Validate before saving
3. **Error Handling**: Wrap all operations in try-catch
4. **Storage Monitoring**: Check available space
5. **Data Cleanup**: Remove old/unnecessary data
6. **Encryption**: Consider encrypting sensitive data

## Migration Path

When ready to move back to Supabase:

1. Export all localStorage data
2. Create migration script
3. Bulk insert to Supabase
4. Verify data integrity
5. Switch back to Supabase client
6. Keep localStorage as fallback

## Conclusion

This localStorage implementation provides a complete, functional replacement for Supabase that allows the application to run entirely client-side without any backend dependencies. It's perfect for demos, testing, offline usage, or when database access is unavailable.
