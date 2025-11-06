# 🔑 Get Your Gemini API Key - Step by Step

## ⚡ Quick Process (2 Minutes)

### Step 1: Open Google AI Studio
Click this link: **https://aistudio.google.com/app/apikey**

Or manually go to:
- https://makersuite.google.com/app/apikey
- https://ai.google.dev/

### Step 2: Sign In
- Use your Google account (Gmail)
- Any Google account works (personal or work)

### Step 3: Create API Key
1. You'll see a button: **"Create API Key"** or **"Get API Key"**
2. Click it
3. Choose: **"Create API key in new project"** (or select existing project)
4. The key will be generated instantly

### Step 4: Copy the Key
- The key looks like: `AIzaSyD...` (starts with AIza)
- Click the **Copy** button
- Keep this window open (you'll need it)

### Step 5: Configure in Your App

**Option A: Using Supabase Dashboard** (Recommended)
```
1. Go to: https://supabase.com/dashboard/project/itdqbxvaiwspdbbooqpu
2. Click: "Edge Functions" in left sidebar
3. Click: "Settings" or "Manage secrets"
4. Click: "Add new secret"
5. Name: GEMINI_API_KEY
6. Value: [Paste your key here]
7. Click: "Save"
```

**Option B: Using Supabase CLI**
```bash
# Open terminal in your project folder
cd auravixia-therapy-2-main

# Set the secret
supabase secrets set GEMINI_API_KEY=AIzaSyD_your_actual_key_here

# Deploy the function
supabase functions deploy skin-analysis
```

**Option C: Run the Setup Script**
```bash
# Windows
setup-gemini.bat

# It will prompt you to paste your API key
```

### Step 6: Test It
```bash
# Your app should already be running
# If not, start it:
npm run dev

# Open: http://localhost:8081/
# Navigate: Light Therapy → Skin Analysis
# Upload a photo
# Click: "Analyze Skin"
# ✅ See AI results!
```

---

## 🎯 Visual Guide

### What You'll See:

**1. Google AI Studio Page:**
```
┌─────────────────────────────────────┐
│  Google AI Studio                   │
│                                     │
│  [Create API Key]  ← Click this     │
│                                     │
│  Your API Keys:                     │
│  AIzaSyD...  [Copy] [Delete]        │
│                                     │
└─────────────────────────────────────┘
```

**2. After Creating:**
```
┌─────────────────────────────────────┐
│  API Key Created!                   │
│                                     │
│  AIzaSyDxxx...xxxxx                 │
│  [Copy to clipboard] ← Click this   │
│                                     │
│  ⚠️ Keep this key secure            │
└─────────────────────────────────────┘
```

**3. In Supabase Dashboard:**
```
┌─────────────────────────────────────┐
│  Edge Functions > Secrets           │
│                                     │
│  [+ Add new secret]                 │
│                                     │
│  Name: GEMINI_API_KEY               │
│  Value: [Paste key here]            │
│                                     │
│  [Save]                             │
└─────────────────────────────────────┘
```

---

## 🆓 Free Tier Limits

Your free API key includes:
- ✅ 60 requests per minute
- ✅ 1,500 requests per day
- ✅ 4MB max image size
- ✅ No credit card required
- ✅ Perfect for development & testing

---

## 🔒 Security Notes

- ✅ Keep your API key private
- ✅ Don't commit it to Git
- ✅ Don't share it publicly
- ✅ Store it in Supabase secrets (secure)
- ✅ Never put it in frontend code

---

## ❓ Troubleshooting

### "Can't find Create API Key button"
- Make sure you're signed in to Google
- Try: https://aistudio.google.com/app/apikey
- Or: https://makersuite.google.com/app/apikey

### "API key not working"
- Check you copied the full key (starts with AIza)
- Verify it's set in Supabase secrets
- Redeploy the edge function
- Check Supabase logs for errors

### "Don't have Google account"
- Create free Gmail account: https://accounts.google.com/signup
- Then get API key

### "Supabase CLI not installed"
- Install: `npm install -g supabase`
- Or use Dashboard method (easier)

---

## 🎉 That's It!

Total time: **2 minutes**

Once configured, your AI skin analysis will work perfectly!

---

**Need help?** Check the other documentation files or the browser console (F12) for error messages.
