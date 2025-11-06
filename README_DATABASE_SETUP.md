# 🏥 Auravixia Therapy 2 - New Database Setup

## 🎯 Quick Start

Your project has been updated to use a new Supabase database. Follow these steps to get started:

### 1️⃣ Get Your API Key (REQUIRED)

1. Visit: https://itdqbxvaiwspdbbooqpu.supabase.co
2. Go to **Settings** → **API**
3. Copy your **anon public** key

### 2️⃣ Run Setup Script

**Windows:**
```cmd
setup-new-database.bat
```

**Linux/Mac:**
```bash
chmod +x setup-new-database.sh
./setup-new-database.sh
```

### 3️⃣ Start Application

```bash
npm install
npm run dev
```

Visit: http://localhost:8080

## 📋 What Changed?

- ✅ Database URL updated to new instance
- ✅ Project ID updated
- ⚠️ **API key needs to be replaced** (see step 1)

**Old Database:** `xhatdqexrqvjsyqlqwna`  
**New Database:** `itdqbxvaiwspdbbooqpu`

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| **DATABASE_CHANGE_SUMMARY.md** | Quick overview of changes |
| **DATABASE_MIGRATION_GUIDE.md** | Complete step-by-step guide |
| **NEW_DATABASE_INFO.md** | Quick reference card |
| **SETUP_CHECKLIST.md** | Verification checklist |

## 🛠️ Setup Options

### Option A: Automated (Recommended)
Run the setup script - it handles everything automatically.

### Option B: Manual
Follow the detailed guide in `DATABASE_MIGRATION_GUIDE.md`

## ⚙️ What the Setup Does

1. ✅ Updates configuration files with your API key
2. ✅ Links to Supabase project
3. ✅ Runs database migrations (creates tables)
4. ✅ Initializes default data (sound therapy tracks)
5. ✅ Deploys edge functions
6. ✅ Configures authentication

## 🔍 Verify Setup

After setup, check:

- [ ] Application starts without errors
- [ ] Can create a new account
- [ ] Can complete intake questionnaire
- [ ] Can start a therapy session
- [ ] Data is saved to new database

## 🆘 Troubleshooting

### "Invalid API key"
→ Replace placeholder with actual key from dashboard

### "relation does not exist"
→ Run migrations: `supabase db push`

### "Cannot connect"
→ Check internet connection and Supabase status

## 📞 Need Help?

1. Check `DATABASE_MIGRATION_GUIDE.md` for detailed instructions
2. Review `SETUP_CHECKLIST.md` to ensure all steps completed
3. Check Supabase dashboard logs for errors
4. Verify API key is correct

## 🚀 Next Steps

After successful setup:

1. Test all features
2. Migrate existing data (if needed)
3. Configure production environment
4. Deploy to production

---

**New Database URL:** https://itdqbxvaiwspdbbooqpu.supabase.co  
**Project ID:** itdqbxvaiwspdbbooqpu  
**Dashboard:** https://supabase.com/dashboard/project/itdqbxvaiwspdbbooqpu

**Estimated Setup Time:** 10-15 minutes

---

✨ **Ready to start?** Run the setup script and follow the prompts!
