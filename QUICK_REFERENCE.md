# LocalStorage Quick Reference Guide

## Import Statement

```typescript
import {
  authService,
  sensorReadingsService,
  vrTherapySessionsService,
  phobiaAssessmentsService,
  sensorDevicesService,
  soundTherapySessionsService,
  soundTherapyTracksService,
  sessionHistoryService,
  savedPlansService,
  intakeDataService
} from '@/lib/localStorageService';
```

## Common Operations

### Authentication

```typescript
// Sign Up
const { user, error } = await authService.signUp(email, password, phone, 'user');

// Sign In
const { user, error } = await authService.signIn(email, password);

// Get Current User
const user = authService.getCurrentUser();

// Check if Authenticated
const isAuth = authService.isAuthenticated();

// Sign Out
await authService.signOut();
```

### Sensor Data

```typescript
// Insert Reading
await sensorReadingsService.insert({
  user_id: userId,
  session_id: sessionId,
  timestamp: new Date().toISOString(),
  heart_rate: 75,
  anxiety_score: 4.5
});

// Get Latest
const reading = sensorReadingsService.getLatest(userId);

// Get by Session
const readings = sensorReadingsService.getBySessionId(sessionId);
```

### VR Therapy

```typescript
// Create Session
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

// Update Session
await vrTherapySessionsService.update(sessionId, {
  end_time: new Date().toISOString(),
  completed: true
});
```

### Sound Therapy

```typescript
// Get Tracks
const tracks = soundTherapyTracksService.getByModality('binaural_beats');

// Create Session
const session = await soundTherapySessionsService.insert({
  user_id: userId,
  modality: 'binaural_beats',
  duration_seconds: 0,
  start_time: new Date().toISOString(),
  completed: false
});

// Update Session
await soundTherapySessionsService.update(sessionId, {
  completed: true,
  duration_seconds: 1800
});
```

### Session History

```typescript
// Save Session
await sessionHistoryService.insert({
  user_id: userId,
  session_type: 'vr_therapy',
  therapy_name: 'VR Heights Therapy',
  session_date: new Date().toISOString(),
  duration_minutes: 30,
  status: 'completed',
  report_generated: false
});

// Get User History
const sessions = sessionHistoryService.getByUserId(userId);

// Update Report Status
await sessionHistoryService.update(sessionId, {
  report_generated: true,
  report_data: reportData
});
```

### Saved Plans

```typescript
// Create Plan
await savedPlansService.insert({
  user_id: userId,
  plan_name: 'Stress Relief',
  therapies: [{ type: 'sound_therapy' }],
  frequency: 'daily',
  status: 'active',
  progress: 0
});

// Update Progress
await savedPlansService.update(planId, { progress: 50 });

// Delete Plan
await savedPlansService.delete(planId);

// Get User Plans
const plans = savedPlansService.getByUserId(userId);
```

### Intake Data

```typescript
// Save
intakeDataService.save(userId, {
  medical_conditions: ['none'],
  primary_concern: 'stress',
  concern_severity: 7,
  has_sensitivities: false,
  recent_health_status: false
});

// Get
const intake = intakeDataService.get(userId);
```

## Replace Supabase Calls

### Before (Supabase)
```typescript
const { data: { user } } = await supabase.auth.getUser();
const { data, error } = await supabase.from('table').select('*');
await supabase.from('table').insert(data);
await supabase.from('table').update(data).eq('id', id);
```

### After (LocalStorage)
```typescript
const user = authService.getCurrentUser();
const data = serviceMethod.getByUserId(user.id);
await serviceMethod.insert(data);
await serviceMethod.update(id, data);
```

## Data Structure

All services return/accept standard objects with:
- `id`: Auto-generated UUID
- `user_id`: Current user ID
- `created_at`: ISO timestamp
- `updated_at`: ISO timestamp (where applicable)

## Storage Keys

- `alh_current_user` - Current user session
- `alh_users` - All users
- `alh_sensor_readings` - Sensor data
- `alh_vr_therapy_sessions` - VR sessions
- `alh_phobia_assessments` - Assessments
- `alh_sensor_devices` - Devices
- `alh_sound_therapy_sessions` - Sound sessions
- `alh_sound_therapy_tracks` - Audio tracks
- `alh_session_history` - All sessions
- `alh_saved_plans` - Therapy plans
- `alh_intake_{userId}` - User intake data

## Debugging

```typescript
// View all data in console
console.log('Users:', localStorage.getItem('alh_users'));
console.log('Sessions:', localStorage.getItem('alh_session_history'));

// Clear all data
Object.keys(localStorage).forEach(key => {
  if (key.startsWith('alh_')) localStorage.removeItem(key);
});
```

## Error Handling

All async operations should be wrapped:

```typescript
try {
  const result = await serviceMethod.insert(data);
  // Success
} catch (error) {
  console.error('Operation failed:', error);
  // Handle error
}
```

## Real-Time Updates

Replace Supabase subscriptions with polling:

```typescript
useEffect(() => {
  const interval = setInterval(() => {
    const data = serviceMethod.getLatest(userId);
    setData(data);
  }, 2000); // Poll every 2 seconds

  return () => clearInterval(interval);
}, [userId]);
```
