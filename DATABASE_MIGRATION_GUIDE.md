# Database Migration Guide - New Supabase Instance

## ⚠️ Important: API Key Required

The anon public key in the configuration files is a **placeholder**. You need to replace it with your actual anon key from the Supabase dashboard.

## Step 1: Get Your Actual API Keys

1. Go to your Supabase project: https://itdqbxvaiwspdbbooqpu.supabase.co
2. Navigate to **Settings** → **API**
3. Copy the following keys:
   - **Project URL**: `https://itdqbxvaiwspdbbooqpu.supabase.co`
   - **anon public key**: (starts with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)
   - **service_role key**: (for migrations only, keep secret!)

## Step 2: Update Configuration Files

### A. Update `.env` file

Replace the placeholder key with your actual anon key:

```env
VITE_SUPABASE_PROJECT_ID="itdqbxvaiwspdbbooqpu"
VITE_SUPABASE_PUBLISHABLE_KEY="YOUR_ACTUAL_ANON_KEY_HERE"
VITE_SUPABASE_URL="https://itdqbxvaiwspdbbooqpu.supabase.co"
```

### B. Update `src/integrations/supabase/client.ts`

Replace the placeholder key:

```typescript
const SUPABASE_URL = "https://itdqbxvaiwspdbbooqpu.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "YOUR_ACTUAL_ANON_KEY_HERE";
```

## Step 3: Run Database Migrations

You need to create all the tables in your new database. Run the migration files in order:

### Option A: Using Supabase CLI (Recommended)

```bash
# Install Supabase CLI if not already installed
npm install -g supabase

# Login to Supabase
supabase login

# Link to your project
supabase link --project-ref itdqbxvaiwspdbbooqpu

# Run migrations
supabase db push
```

### Option B: Manual SQL Execution

Go to your Supabase SQL Editor and run these files in order:

1. **`supabase/migrations/20251001170955_39bbe016-9409-44e5-97e7-ca93da5b8d76.sql`**
   - Creates: sensor_readings, vr_therapy_sessions, phobia_assessments, sensor_devices
   - Sets up RLS policies
   - Creates triggers and indexes

2. **`supabase/migrations/20251004121244_849bb8ab-ed08-475f-b555-905a476c70a0.sql`**
   - Creates: sound_therapy_tracks, sound_therapy_sessions
   - Sets up RLS policies

3. **`supabase/migrations/20251004122049_34b3f1d6-d0b8-41a0-a357-09e8689f3cc6.sql`**
   - Additional configurations

4. **`supabase/migrations/20251004131244_caf3610b-0bd7-4b24-a6c4-d110ced8af8b.sql`**
   - Additional configurations

5. **`supabase/migrations/20251004134128_270cc973-f9ed-47ad-9706-7df7867ed3b8.sql`**
   - Additional configurations

6. **`supabase/migrations/20251004160122_ce621ac7-06a8-480e-b37e-4cf26dc48e1b.sql`**
   - Creates: session_history, saved_plans
   - Sets up RLS policies
   - Creates indexes and triggers

## Step 4: Deploy Edge Functions

### A. Deploy Phobia Assessment Function

```bash
supabase functions deploy phobia-assessment
```

### B. Deploy Skin Analysis Function

**Important**: Set the Gemini API key first:

```bash
supabase secrets set GEMINI_API_KEY=your_gemini_api_key_here
supabase functions deploy skin-analysis
```

### C. Deploy Report Generation Function

```bash
supabase functions deploy generate-report
```

## Step 5: Initialize Default Data

Run this SQL in your Supabase SQL Editor to add default sound therapy tracks:

```sql
-- Insert default sound therapy tracks
INSERT INTO public.sound_therapy_tracks (modality, title, description, duration_seconds, file_url) VALUES
('binaural_beats', 'Deep Focus Binaural Beats', 'Enhance concentration and mental clarity', 1800, '/audio/brainwave-genius-wave.mp3'),
('brainwave', 'Genius Wave Activation', 'Activate your superbrain potential', 1800, '/audio/brainwave-genius-wave.mp3'),
('brainwave', 'Headache Relief Frequency', 'Natural pain relief through brainwave entrainment', 1200, '/audio/brainwave-headache-relief.mp3'),
('guided_imagery_music', 'Peaceful Journey', 'Guided visualization with therapeutic music', 1800, '/audio/guided-imagery.mp3'),
('guided_meditation', 'Mindful Relaxation', 'Deep meditation for stress relief', 1800, '/audio/guided-meditation.mp3'),
('mantra', 'Sacred Mantras', 'Traditional healing mantras', 1800, '/audio/guided-meditation.mp3'),
('rhythm_stabilizer', 'Rhythmic Balance', 'Stabilizing rhythmic patterns', 1800, '/audio/guided-meditation.mp3'),
('solfeggio', '528Hz Love Frequency', 'Ancient healing frequency for transformation', 1800, '/audio/solfeggio-frequencies.mp3'),
('sound_bath', 'Crystal Bowl Sound Bath', 'Immersive healing sound experience', 1800, '/audio/sound-bath.mp3');
```

## Step 6: Enable Row Level Security (RLS)

Verify that RLS is enabled for all tables:

```sql
-- Check RLS status
SELECT schemaname, tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public';

-- If any table has rowsecurity = false, enable it:
ALTER TABLE public.table_name ENABLE ROW LEVEL SECURITY;
```

## Step 7: Test the Connection

Create a test file to verify the connection:

```typescript
// test-connection.ts
import { supabase } from './src/integrations/supabase/client';

async function testConnection() {
  try {
    // Test 1: Check connection
    const { data, error } = await supabase.from('sound_therapy_tracks').select('count');
    
    if (error) {
      console.error('❌ Connection failed:', error.message);
      return false;
    }
    
    console.log('✅ Connection successful!');
    console.log('📊 Sound therapy tracks count:', data);
    
    // Test 2: Check auth
    const { data: { session } } = await supabase.auth.getSession();
    console.log('🔐 Auth status:', session ? 'Active session' : 'No session');
    
    return true;
  } catch (err) {
    console.error('❌ Test failed:', err);
    return false;
  }
}

testConnection();
```

Run the test:

```bash
npx tsx test-connection.ts
```

## Step 8: Verify All Tables Exist

Run this query in Supabase SQL Editor:

```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;
```

You should see:
- ✅ phobia_assessments
- ✅ saved_plans
- ✅ sensor_devices
- ✅ sensor_readings
- ✅ session_history
- ✅ sound_therapy_sessions
- ✅ sound_therapy_tracks
- ✅ vr_therapy_sessions

## Step 9: Configure Authentication

1. Go to **Authentication** → **Providers**
2. Enable **Email** provider
3. Configure email templates (optional)
4. Set up redirect URLs:
   - Site URL: `http://localhost:8080` (development)
   - Redirect URLs: `http://localhost:8080/**`

## Step 10: Start the Application

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:8080` and test:
1. Sign up with a new account
2. Complete intake questionnaire
3. Try a therapy session
4. Check if data is saved in Supabase dashboard

## Troubleshooting

### Issue: "Invalid API key"

**Solution**: Make sure you copied the correct anon public key from Supabase dashboard.

### Issue: "relation does not exist"

**Solution**: Run all migration files in the correct order.

### Issue: "RLS policy violation"

**Solution**: 
1. Check if RLS is enabled: `SELECT * FROM pg_tables WHERE tablename = 'your_table';`
2. Verify policies exist: `SELECT * FROM pg_policies WHERE tablename = 'your_table';`
3. Make sure user is authenticated before accessing data

### Issue: Edge functions not working

**Solution**:
1. Check function logs: `supabase functions logs function-name`
2. Verify secrets are set: `supabase secrets list`
3. Redeploy: `supabase functions deploy function-name`

### Issue: CORS errors

**Solution**: Add your domain to allowed origins in Supabase dashboard under **Settings** → **API** → **CORS**.

## Data Migration from Old Database

If you have existing data in the old database:

### Option A: Export/Import via Supabase Dashboard

1. Old database: Go to **Table Editor** → Select table → **Export as CSV**
2. New database: Go to **Table Editor** → Select table → **Import from CSV**

### Option B: Using SQL Dump

```bash
# Export from old database
pg_dump -h db.xhatdqexrqvjsyqlqwna.supabase.co -U postgres -d postgres > old_data.sql

# Import to new database
psql -h db.itdqbxvaiwspdbbooqpu.supabase.co -U postgres -d postgres < old_data.sql
```

### Option C: Programmatic Migration

Create a migration script:

```typescript
import { createClient } from '@supabase/supabase-js';

const oldSupabase = createClient(
  'https://xhatdqexrqvjsyqlqwna.supabase.co',
  'OLD_ANON_KEY'
);

const newSupabase = createClient(
  'https://itdqbxvaiwspdbbooqpu.supabase.co',
  'NEW_ANON_KEY'
);

async function migrateData() {
  // Migrate users (handled by auth)
  // Migrate session history
  const { data: sessions } = await oldSupabase.from('session_history').select('*');
  if (sessions) {
    await newSupabase.from('session_history').insert(sessions);
  }
  
  // Migrate other tables...
}

migrateData();
```

## Security Checklist

- [ ] Anon key is correctly set in `.env` and `client.ts`
- [ ] `.env` file is in `.gitignore`
- [ ] RLS is enabled on all tables
- [ ] RLS policies are correctly configured
- [ ] Service role key is kept secret (not in frontend code)
- [ ] CORS is configured for your domain
- [ ] Email templates are configured
- [ ] Rate limiting is enabled (Supabase dashboard)

## Next Steps

1. ✅ Update API keys
2. ✅ Run migrations
3. ✅ Deploy edge functions
4. ✅ Initialize default data
5. ✅ Test connection
6. ✅ Configure authentication
7. ✅ Start application
8. ✅ Test all features
9. ✅ Deploy to production

## Support

If you encounter issues:
1. Check Supabase logs in dashboard
2. Review browser console for errors
3. Verify all migration files ran successfully
4. Check RLS policies are correct
5. Ensure API keys are valid

## Production Deployment

When deploying to production:

1. Update environment variables with production Supabase URL and keys
2. Configure production redirect URLs in Supabase auth settings
3. Set up custom domain (optional)
4. Enable additional security features
5. Set up monitoring and alerts
6. Configure backup strategy

---

**Database URL**: https://itdqbxvaiwspdbbooqpu.supabase.co
**Project ID**: itdqbxvaiwspdbbooqpu
**Region**: Check your Supabase dashboard for region info
