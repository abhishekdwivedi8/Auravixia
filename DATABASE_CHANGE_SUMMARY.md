# Database Change Summary

## What Changed?

Your Auravixia Therapy 2 project has been updated to use a new Supabase database instance.

### Old Database:

- URL: `https://xhatdqexrqvjsyqlqwna.supabase.co`
- Project ID: `xhatdqexrqvjsyqlqwna`

### New Database:

- URL: `https://itdqbxvaiwspdbbooqpu.supabase.co`
- Project ID: `itdqbxvaiwspdbbooqpu`

## Files Modified

### 1. `.env`

```diff
- VITE_SUPABASE_PROJECT_ID="xhatdqexrqvjsyqlqwna"
- VITE_SUPABASE_URL="https://xhatdqexrqvjsyqlqwna.supabase.co"
+ VITE_SUPABASE_PROJECT_ID="itdqbxvaiwspdbbooqpu"
+ VITE_SUPABASE_URL="https://itdqbxvaiwspdbbooqpu.supabase.co"
```

### 2. `supabase/config.toml`

```diff
- project_id = "xhatdqexrqvjsyqlqwna"
+ project_id = "itdqbxvaiwspdbbooqpu"
```

### 3. `src/integrations/supabase/client.ts`

```diff
- const SUPABASE_URL = "https://xhatdqexrqvjsyqlqwna.supabase.co";
+ const SUPABASE_URL = "https://itdqbxvaiwspdbbooqpu.supabase.co";
```

## ⚠️ CRITICAL: Action Required

The API key in the configuration files is a **PLACEHOLDER**. You MUST:

1. Go to https://itdqbxvaiwspdbbooqpu.supabase.co
2. Navigate to **Settings** → **API**
3. Copy your **anon public** key
4. Replace the placeholder in:
   - `.env` file (line 2)
   - `src/integrations/supabase/client.ts` (line 5)

## Setup Options

### 🚀 Quick Setup (Recommended)

Run the automated setup script:

**Linux/Mac:**

```bash
chmod +x setup-new-database.sh
./setup-new-database.sh
```

**Windows:**

```cmd
setup-new-database.bat
```

The script will:

- ✅ Prompt for your API key
- ✅ Update configuration files
- ✅ Link to Supabase project
- ✅ Run database migrations
- ✅ Initialize default data
- ✅ Deploy edge functions

### 📖 Manual Setup

Follow the step-by-step guide in `DATABASE_MIGRATION_GUIDE.md`

## What Needs to Be Done?

### Required Steps:

1. **Get API Key** ⚠️ CRITICAL

   - From Supabase dashboard
   - Update `.env` and `client.ts`

2. **Run Migrations**

   - Creates all database tables
   - Sets up Row Level Security
   - Configures triggers and indexes

3. **Deploy Edge Functions**

   - phobia-assessment
   - skin-analysis (requires Gemini API key)
   - generate-report

4. **Initialize Default Data**
   - Sound therapy tracks
   - Default configurations

### Optional Steps:

5. **Migrate Existing Data**

   - Export from old database
   - Import to new database
   - See migration guide for details

6. **Configure Authentication**
   - Email provider settings
   - Redirect URLs
   - Email templates

## Testing

After setup, test the connection:

```bash
npm install
npm run dev
```

Visit `http://localhost:8080` and:

1. Create a test account
2. Complete intake questionnaire
3. Try a therapy session
4. Verify data is saved in new database

## Documentation

📚 **Comprehensive Guides:**

- `DATABASE_MIGRATION_GUIDE.md` - Complete migration instructions
- `NEW_DATABASE_INFO.md` - Quick reference card
- `LOCALSTORAGE_IMPLEMENTATION.md` - Offline alternative (if needed)

🛠️ **Setup Scripts:**

- `setup-new-database.sh` - Linux/Mac automated setup
- `setup-new-database.bat` - Windows automated setup

## Rollback (If Needed)

If you need to revert to the old database:

1. Restore `.env` from `.env.bak`
2. Restore `client.ts` from `client.ts.bak`
3. Restore `config.toml` from `config.toml.bak`
4. Restart the application

## Support

### Common Issues:

**"Invalid API key"**
→ Replace placeholder with actual key from dashboard

**"relation does not exist"**
→ Run migrations: `supabase db push`

**"Cannot connect to database"**
→ Check if project URL is correct

**"RLS policy violation"**
→ Ensure user is authenticated

### Getting Help:

1. Check `DATABASE_MIGRATION_GUIDE.md`
2. Review Supabase dashboard logs
3. Inspect browser console for errors
4. Verify all migration files ran successfully

## Summary

✅ **Configuration files updated** with new database URL  
⚠️ **API key needs to be replaced** (CRITICAL)  
📋 **Migrations need to be run** to create tables  
🚀 **Edge functions need to be deployed**  
🎵 **Default data needs to be initialized**

**Estimated Setup Time:** 10-15 minutes

---

**Ready to proceed?** Run the setup script or follow the migration guide!
