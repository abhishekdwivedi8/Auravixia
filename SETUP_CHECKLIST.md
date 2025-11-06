# Setup Checklist - New Database Migration

Use this checklist to ensure your new Supabase database is properly configured.

## Pre-Setup

- [ ] I have access to the new Supabase project: https://itdqbxvaiwspdbbooqpu.supabase.co
- [ ] I have my Supabase account credentials
- [ ] I have Node.js and npm installed
- [ ] I have the project files ready

## Step 1: Get API Keys (CRITICAL)

- [ ] Logged into Supabase dashboard
- [ ] Navigated to Settings → API
- [ ] Copied the **anon public** key
- [ ] Copied the **service_role** key (for migrations only, keep secret!)
- [ ] Saved keys in a secure location

## Step 2: Update Configuration Files

- [ ] Updated `.env` file with new anon key
- [ ] Updated `src/integrations/supabase/client.ts` with new anon key
- [ ] Verified project URL is correct in both files
- [ ] Saved all changes

## Step 3: Install Dependencies

- [ ] Ran `npm install` to install project dependencies
- [ ] Installed Supabase CLI: `npm install -g supabase`
- [ ] Verified CLI installation: `supabase --version`

## Step 4: Link to Supabase Project

- [ ] Logged into Supabase CLI: `supabase login`
- [ ] Linked to project: `supabase link --project-ref itdqbxvaiwspdbbooqpu`
- [ ] Verified link was successful

## Step 5: Run Database Migrations

- [ ] Ran `supabase db push` to apply migrations
- [ ] Verified all 6 migration files were applied
- [ ] Checked for any migration errors
- [ ] Confirmed all tables were created

### Tables to Verify:
- [ ] sensor_readings
- [ ] vr_therapy_sessions
- [ ] phobia_assessments
- [ ] sensor_devices
- [ ] sound_therapy_sessions
- [ ] sound_therapy_tracks
- [ ] session_history
- [ ] saved_plans

## Step 6: Initialize Default Data

- [ ] Ran SQL script to insert default sound therapy tracks
- [ ] Verified 9 tracks were inserted
- [ ] Checked data in Supabase Table Editor

## Step 7: Deploy Edge Functions

### Phobia Assessment Function:
- [ ] Deployed: `supabase functions deploy phobia-assessment`
- [ ] Verified deployment was successful
- [ ] Tested function (optional)

### Generate Report Function:
- [ ] Deployed: `supabase functions deploy generate-report`
- [ ] Verified deployment was successful
- [ ] Tested function (optional)

### Skin Analysis Function:
- [ ] Obtained Gemini API key (if using AI skin analysis)
- [ ] Set secret: `supabase secrets set GEMINI_API_KEY=your_key`
- [ ] Deployed: `supabase functions deploy skin-analysis`
- [ ] Verified deployment was successful
- [ ] Tested function (optional)

## Step 8: Configure Authentication

- [ ] Enabled Email provider in Supabase Auth settings
- [ ] Configured Site URL: `http://localhost:8080`
- [ ] Added Redirect URLs: `http://localhost:8080/**`
- [ ] Configured email templates (optional)
- [ ] Tested email delivery (optional)

## Step 9: Verify Row Level Security

- [ ] Checked RLS is enabled on all tables
- [ ] Verified RLS policies exist for each table
- [ ] Tested that users can only access their own data

### RLS Policies to Verify:
- [ ] Users can view their own sensor readings
- [ ] Users can insert their own sensor readings
- [ ] Users can view their own VR sessions
- [ ] Users can insert/update their own VR sessions
- [ ] Users can view their own phobia assessments
- [ ] Users can view/manage their own sensor devices
- [ ] Users can view/manage their own sound therapy sessions
- [ ] Users can view all sound therapy tracks
- [ ] Users can view/manage their own session history
- [ ] Users can view/manage/delete their own saved plans

## Step 10: Test the Application

### Basic Tests:
- [ ] Started dev server: `npm run dev`
- [ ] Application loads at http://localhost:8080
- [ ] No console errors on page load
- [ ] Can see the login/signup page

### Authentication Tests:
- [ ] Can create a new account
- [ ] Receive verification email (if enabled)
- [ ] Can log in with credentials
- [ ] Can log out
- [ ] Session persists on page refresh

### Intake Questionnaire Tests:
- [ ] Can complete all 5 steps
- [ ] Data is saved correctly
- [ ] Recommendations are generated
- [ ] Contraindications are checked

### Therapy Session Tests:
- [ ] Can select a therapy from dashboard
- [ ] Payment dialog appears
- [ ] Can start a therapy session
- [ ] Vitals monitoring works (if sensors connected)
- [ ] Can complete a session
- [ ] Session is saved to history

### Session History Tests:
- [ ] Can view session history
- [ ] Sessions are displayed correctly
- [ ] Can download reports
- [ ] Statistics are calculated correctly

### Saved Plans Tests:
- [ ] Can create a new plan
- [ ] Can view saved plans
- [ ] Can update plan progress
- [ ] Can delete a plan

## Step 11: Production Preparation (Optional)

- [ ] Updated environment variables for production
- [ ] Configured production redirect URLs
- [ ] Set up custom domain (if applicable)
- [ ] Enabled additional security features
- [ ] Configured backup strategy
- [ ] Set up monitoring and alerts
- [ ] Tested production deployment

## Troubleshooting

If you encounter issues, check:

- [ ] API keys are correct and not placeholders
- [ ] All migration files ran successfully
- [ ] Edge functions are deployed
- [ ] RLS policies are configured
- [ ] User is authenticated before accessing data
- [ ] Browser console for error messages
- [ ] Supabase dashboard logs for backend errors

## Data Migration (If Needed)

If migrating from old database:

- [ ] Exported data from old database
- [ ] Prepared migration script
- [ ] Tested migration on sample data
- [ ] Ran full data migration
- [ ] Verified data integrity
- [ ] Tested application with migrated data

## Final Verification

- [ ] All features work as expected
- [ ] No console errors
- [ ] No database errors
- [ ] Performance is acceptable
- [ ] Security is properly configured
- [ ] Documentation is updated

## Completion

- [ ] Setup is complete
- [ ] Application is running successfully
- [ ] Team members are notified (if applicable)
- [ ] Documentation is accessible
- [ ] Backup of old database is secured (if applicable)

---

## Quick Reference

**New Database URL:** https://itdqbxvaiwspdbbooqpu.supabase.co  
**Project ID:** itdqbxvaiwspdbbooqpu  
**Dashboard:** https://supabase.com/dashboard/project/itdqbxvaiwspdbbooqpu

**Documentation:**
- DATABASE_MIGRATION_GUIDE.md - Complete guide
- NEW_DATABASE_INFO.md - Quick reference
- DATABASE_CHANGE_SUMMARY.md - What changed

**Setup Scripts:**
- setup-new-database.sh (Linux/Mac)
- setup-new-database.bat (Windows)

---

**Status:** [ ] Not Started | [ ] In Progress | [ ] Complete

**Date Completed:** _______________

**Completed By:** _______________

**Notes:**
_________________________________________________________________
_________________________________________________________________
_________________________________________________________________
