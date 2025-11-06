# New Supabase Database Information

## 🔑 Database Credentials

**Project URL**: `https://itdqbxvaiwspdbbooqpu.supabase.co`  
**Project ID**: `itdqbxvaiwspdbbooqpu`  
**API Endpoint**: `https://itdqbxvaiwspdbbooqpu.supabase.co/rest/v1/`

## ⚠️ Important: Get Your API Keys

The configuration files have been updated with the new database URL, but you **MUST** replace the placeholder API key with your actual key from the Supabase dashboard.

### How to Get Your Keys:

1. Visit: https://itdqbxvaiwspdbbooqpu.supabase.co
2. Go to **Settings** → **API**
3. Copy the **anon public** key (starts with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)

### Files to Update:

1. **`.env`** - Line 2: `VITE_SUPABASE_PUBLISHABLE_KEY`
2. **`src/integrations/supabase/client.ts`** - Line 5: `SUPABASE_PUBLISHABLE_KEY`

## 🚀 Quick Setup

### Option 1: Automated Setup (Recommended)

**Linux/Mac:**
```bash
chmod +x setup-new-database.sh
./setup-new-database.sh
```

**Windows:**
```cmd
setup-new-database.bat
```

### Option 2: Manual Setup

1. **Update API Keys** (see above)
2. **Install Supabase CLI**: `npm install -g supabase`
3. **Login**: `supabase login`
4. **Link Project**: `supabase link --project-ref itdqbxvaiwspdbbooqpu`
5. **Run Migrations**: `supabase db push`
6. **Deploy Functions**: 
   ```bash
   supabase functions deploy phobia-assessment
   supabase functions deploy generate-report
   supabase secrets set GEMINI_API_KEY=your_key
   supabase functions deploy skin-analysis
   ```

## 📊 Database Schema

### Tables Created:

1. **sensor_readings** - IoT sensor data
2. **vr_therapy_sessions** - VR therapy sessions
3. **phobia_assessments** - Phobia evaluations
4. **sensor_devices** - Device calibration
5. **sound_therapy_sessions** - Sound therapy sessions
6. **sound_therapy_tracks** - Audio track library
7. **session_history** - Universal session history
8. **saved_plans** - Therapy plans

### Edge Functions:

1. **phobia-assessment** - Generates VR therapy protocols
2. **skin-analysis** - AI-powered skin analysis (requires Gemini API key)
3. **generate-report** - Creates medical reports

## 🔒 Security

- ✅ Row Level Security (RLS) enabled on all tables
- ✅ RLS policies configured for user data isolation
- ✅ API keys are environment-specific
- ✅ Service role key kept secret (not in frontend)

## 🧪 Testing

### Test Connection:

```typescript
import { supabase } from './src/integrations/supabase/client';

// Test query
const { data, error } = await supabase
  .from('sound_therapy_tracks')
  .select('count');

console.log('Connection:', error ? 'Failed' : 'Success');
```

### Test Authentication:

```typescript
// Sign up
const { data, error } = await supabase.auth.signUp({
  email: 'test@example.com',
  password: 'password123'
});
```

## 📝 Configuration Files Updated

✅ `.env` - Environment variables  
✅ `supabase/config.toml` - Supabase configuration  
✅ `src/integrations/supabase/client.ts` - Supabase client  

## 🔄 Migration Status

- [x] Database URL updated
- [x] Project ID updated
- [ ] **API keys need to be replaced** ⚠️
- [ ] Migrations need to be run
- [ ] Edge functions need to be deployed
- [ ] Default data needs to be initialized

## 📚 Documentation

- **DATABASE_MIGRATION_GUIDE.md** - Complete migration guide
- **setup-new-database.sh** - Linux/Mac setup script
- **setup-new-database.bat** - Windows setup script

## 🆘 Troubleshooting

### "Invalid API key" Error
→ Replace placeholder key with actual anon key from dashboard

### "relation does not exist" Error
→ Run database migrations: `supabase db push`

### "RLS policy violation" Error
→ Ensure user is authenticated before accessing data

### Edge Functions Not Working
→ Check deployment: `supabase functions list`
→ View logs: `supabase functions logs function-name`

## 🌐 Dashboard Links

- **Project Dashboard**: https://supabase.com/dashboard/project/itdqbxvaiwspdbbooqpu
- **Table Editor**: https://supabase.com/dashboard/project/itdqbxvaiwspdbbooqpu/editor
- **SQL Editor**: https://supabase.com/dashboard/project/itdqbxvaiwspdbbooqpu/sql
- **Authentication**: https://supabase.com/dashboard/project/itdqbxvaiwspdbbooqpu/auth/users
- **API Settings**: https://supabase.com/dashboard/project/itdqbxvaiwspdbbooqpu/settings/api
- **Edge Functions**: https://supabase.com/dashboard/project/itdqbxvaiwspdbbooqpu/functions

## ✅ Verification Checklist

Before starting the application:

- [ ] Actual anon key is set in `.env`
- [ ] Actual anon key is set in `client.ts`
- [ ] Supabase CLI is installed
- [ ] Project is linked: `supabase link --project-ref itdqbxvaiwspdbbooqpu`
- [ ] Migrations are run: `supabase db push`
- [ ] Edge functions are deployed
- [ ] Default sound tracks are initialized
- [ ] Authentication is configured
- [ ] Test connection works

## 🎯 Next Steps

1. **Get your API key** from Supabase dashboard
2. **Update configuration files** with actual key
3. **Run setup script** or follow manual steps
4. **Test the application**: `npm run dev`
5. **Create test account** and verify functionality

---

**Need Help?** Check DATABASE_MIGRATION_GUIDE.md for detailed instructions.
