# Auravixia Therapy 2 - LocalStorage Implementation

## Quick Start

### 1. Import the Service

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

### 2. Replace Supabase Calls

**Before:**
```typescript
const { data: { user } } = await supabase.auth.getUser();
const { data, error } = await supabase.from('table').select('*');
```

**After:**
```typescript
const user = authService.getCurrentUser();
const data = serviceMethod.getByUserId(user.id);
```

## Key Features

✅ **Complete Offline Functionality** - No network required
✅ **Instant Performance** - No API latency
✅ **Privacy-First** - Data stays on device
✅ **Simple Debugging** - Inspect in DevTools
✅ **Zero Cost** - No hosting fees
✅ **Easy Testing** - No database setup needed

## Storage Structure

```
localStorage
├── alh_current_user          // Current session
├── alh_users                 // All users
├── alh_sensor_readings       // IoT data
├── alh_vr_therapy_sessions   // VR sessions
├── alh_phobia_assessments    // Assessments
├── alh_sensor_devices        // Devices
├── alh_sound_therapy_sessions // Sound sessions
├── alh_sound_therapy_tracks  // Audio tracks
├── alh_session_history       // All sessions
├── alh_saved_plans           // Therapy plans
└── alh_intake_{userId}       // User intake data
```

## Common Operations

### Authentication
```typescript
// Sign up
const { user, error } = await authService.signUp(email, password);

// Sign in
const { user, error } = await authService.signIn(email, password);

// Get current user
const user = authService.getCurrentUser();

// Sign out
await authService.signOut();
```

### Save Session
```typescript
await sessionHistoryService.insert({
  user_id: userId,
  session_type: 'vr_therapy',
  therapy_name: 'VR Heights Therapy',
  session_date: new Date().toISOString(),
  duration_minutes: 30,
  status: 'completed',
  report_generated: false
});
```

### Get History
```typescript
const sessions = sessionHistoryService.getByUserId(userId);
```

## Documentation Files

- **LOCALSTORAGE_IMPLEMENTATION.md** - Complete implementation guide
- **COMPLETE_LOGIC_ANALYSIS.md** - Full application logic breakdown
- **QUICK_REFERENCE.md** - Quick API reference

## Testing

### Create Test User
```typescript
const { user } = await authService.signUp('test@example.com', 'password123');
```

### Clear All Data
```typescript
Object.keys(localStorage).forEach(key => {
  if (key.startsWith('alh_')) localStorage.removeItem(key);
});
```

### Export Data
```typescript
const data = {
  users: localStorage.getItem('alh_users'),
  sessions: localStorage.getItem('alh_session_history'),
  // ... other keys
};
const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
// Download blob
```

## Migration to Supabase

When ready to switch back:

1. Export localStorage data
2. Create migration script
3. Bulk insert to Supabase
4. Replace service calls
5. Test thoroughly

## Limitations

- **Storage Limit**: ~5-10MB per domain
- **Single Device**: No cross-device sync
- **No Backup**: Manual export required
- **Client-Side Only**: All processing local

## Support

For questions or issues:
1. Check documentation files
2. Inspect localStorage in DevTools
3. Review service implementation
4. Test with sample data

## License

Same as main project
