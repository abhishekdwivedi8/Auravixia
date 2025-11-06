# 📸 Visual Step-by-Step Guide - Configure API Key

## Your Gemini API Key
```
AIzaSyDHwTNT6Hj0wsmWB7r-Mmg2oHSMy5nIHA0
```

---

## 🎯 Step-by-Step Instructions

### Step 1: Open Supabase Dashboard

**Action**: Click this link or copy to browser
```
https://supabase.com/dashboard/project/itdqbxvaiwspdbbooqpu
```

**What You'll See**:
```
┌─────────────────────────────────────────────┐
│  Supabase Dashboard                         │
│  Project: itdqbxvaiwspdbbooqpu             │
│                                             │
│  [Table Editor] [Authentication] [Storage]  │
│  [Edge Functions] [Database] [API]          │
│                                             │
└─────────────────────────────────────────────┘
```

---

### Step 2: Navigate to Edge Functions

**Action**: Click "Edge Functions" in the left sidebar

**What You'll See**:
```
┌─────────────────────────────────────────────┐
│  Edge Functions                             │
│                                             │
│  Functions:                                 │
│  ├─ generate-report                         │
│  ├─ phobia-assessment                       │
│  └─ skin-analysis  ← This one!              │
│                                             │
│  [Deploy new function]                      │
└─────────────────────────────────────────────┘
```

---

### Step 3: Access Function Settings

**Action**: Click on "skin-analysis" function

**What You'll See**:
```
┌─────────────────────────────────────────────┐
│  skin-analysis                              │
│                                             │
│  [Details] [Logs] [Settings] [Metrics]      │
│                                             │
│  Status: Deployed ✅                        │
│  Last deployed: [timestamp]                 │
│                                             │
└─────────────────────────────────────────────┘
```

---

### Step 4: Open Secrets Management

**Action**: Click "Settings" tab, then look for "Secrets" section

**OR**: Look for "Manage secrets" button at the top

**What You'll See**:
```
┌─────────────────────────────────────────────┐
│  Function Secrets                           │
│                                             │
│  Secrets are encrypted environment          │
│  variables for your Edge Functions          │
│                                             │
│  Current Secrets:                           │
│  (empty or existing secrets listed)         │
│                                             │
│  [+ Add new secret]  ← Click this           │
└─────────────────────────────────────────────┘
```

---

### Step 5: Add New Secret

**Action**: Click "+ Add new secret" or "+ New secret"

**What You'll See**:
```
┌─────────────────────────────────────────────┐
│  Add Secret                                 │
│                                             │
│  Name:  [________________]                  │
│         Type: GEMINI_API_KEY                │
│                                             │
│  Value: [________________]                  │
│         Paste your API key here             │
│                                             │
│  [Cancel]  [Add Secret]                     │
└─────────────────────────────────────────────┘
```

**Fill in**:
- **Name**: `GEMINI_API_KEY` (exactly as shown)
- **Value**: `AIzaSyDHwTNT6Hj0wsmWB7r-Mmg2oHSMy5nIHA0`

---

### Step 6: Save the Secret

**Action**: Click "Add Secret" or "Save" button

**What You'll See**:
```
┌─────────────────────────────────────────────┐
│  Function Secrets                           │
│                                             │
│  Current Secrets:                           │
│  ┌───────────────────────────────────────┐ │
│  │ GEMINI_API_KEY                        │ │
│  │ Value: •••••••••••••••••••••••••      │ │
│  │ [Edit] [Delete]                       │ │
│  └───────────────────────────────────────┘ │
│                                             │
│  ✅ Secret added successfully               │
└─────────────────────────────────────────────┘
```

---

### Step 7: Verify Configuration

**What to Check**:
```
✅ Secret name is exactly: GEMINI_API_KEY
✅ Value shows as: •••••••••••••••••••
✅ No error messages
✅ Green checkmark or success message
```

---

### Step 8: Redeploy Function (If Needed)

**Action**: Go back to Edge Functions list, click on "skin-analysis"

**Look for**: "Deploy" or "Redeploy" button

**Click it** to ensure the function uses the new secret

**What You'll See**:
```
┌─────────────────────────────────────────────┐
│  Deploying skin-analysis...                 │
│  ████████████████░░░░░░░░░░ 75%            │
│                                             │
│  Building function...                       │
│  Uploading...                               │
│  ✅ Deployed successfully!                  │
└─────────────────────────────────────────────┘
```

---

## 🧪 Test Real AI

### Step 9: Test in Your App

**Action**: Go to your application
```
http://localhost:8081/
```

**Navigate**: Light Therapy → Skin Analysis

**Upload**: A clear face photo

**Click**: "Analyze Skin"

**Wait**: 5-10 seconds (real AI takes longer)

---

### Step 10: Verify Real AI is Active

**Look for these indicators**:

✅ **NO Demo Mode Banner**
```
Should NOT see:
┌─────────────────────────────────────────────┐
│ ⚠️ Demo Mode Active                         │
│ Using simulated AI analysis...              │
└─────────────────────────────────────────────┘
```

✅ **Longer Processing Time**
```
Demo Mode: 2-3 seconds
Real AI:   5-10 seconds ← You should see this
```

✅ **Personalized Results**
```
Results should match your actual image:
- Correct skin type
- Visible concerns identified
- Accurate severity assessment
- Relevant recommendations
```

✅ **Different Results for Different Images**
```
Upload different photos → Get different analyses
(Demo mode gives random results)
```

---

## 🎯 Success Checklist

After configuration, verify:

- [ ] Opened Supabase Dashboard
- [ ] Navigated to Edge Functions
- [ ] Clicked on skin-analysis
- [ ] Opened Settings/Secrets
- [ ] Added GEMINI_API_KEY secret
- [ ] Pasted correct API key value
- [ ] Saved the secret
- [ ] Redeployed function (if needed)
- [ ] Refreshed app in browser
- [ ] Uploaded test image
- [ ] Analysis took 5-10 seconds
- [ ] NO demo mode banner appeared
- [ ] Results matched actual image
- [ ] Different images give different results

---

## 🐛 Troubleshooting

### Still Seeing Demo Mode?

**Problem**: Demo mode banner still appears

**Solutions**:
1. **Check Secret Name**
   - Must be exactly: `GEMINI_API_KEY`
   - Case sensitive!
   - No spaces

2. **Verify API Key**
   - Should start with: `AIza`
   - Full key: `AIzaSyDHwTNT6Hj0wsmWB7r-Mmg2oHSMy5nIHA0`
   - No extra spaces or characters

3. **Redeploy Function**
   - Edge Functions → skin-analysis
   - Click "Deploy" or "Redeploy"
   - Wait for deployment to complete

4. **Clear Browser Cache**
   - Press Ctrl+Shift+Delete
   - Clear cache and cookies
   - Or use incognito/private window

5. **Check Function Logs**
   - Edge Functions → skin-analysis → Logs
   - Look for errors
   - Should see: "Starting skin analysis with Gemini API"
   - Should NOT see: "Running in DEMO MODE"

---

### API Key Not Working?

**Problem**: Errors or failures

**Solutions**:
1. **Verify Key is Valid**
   - Go to: https://aistudio.google.com/app/apikey
   - Check if key is listed and active
   - Try regenerating if needed

2. **Check Quota**
   - Free tier: 1,500 requests/day
   - May be exceeded
   - Wait for daily reset

3. **Test Key Directly**
   - Visit: https://aistudio.google.com/
   - Try using key in AI Studio
   - Verify it works there first

---

## 📞 Need Help?

### Check Logs
```
Supabase Dashboard
→ Edge Functions
→ skin-analysis
→ Logs tab
→ Look for recent requests
```

### Common Log Messages

**✅ Success (Real AI)**:
```
Starting skin analysis with Gemini API...
Calling Gemini Vision API...
Gemini response received
Successfully parsed analysis
Returning successful analysis with X recommendations
```

**⚠️ Demo Mode**:
```
Running in DEMO MODE - using mock AI analysis
```

**❌ Error**:
```
GEMINI_API_KEY not configured
Gemini API error: [error details]
```

---

## 🎉 You're Done!

Once configured correctly:
- ✅ Real AI analysis active
- ✅ Personalized results
- ✅ Accurate recommendations
- ✅ Production ready

**Enjoy your AI-powered skin analysis!** 🚀

---

## 📋 Quick Reference

**Your API Key**: `AIzaSyDHwTNT6Hj0wsmWB7r-Mmg2oHSMy5nIHA0`

**Secret Name**: `GEMINI_API_KEY` (exact)

**Dashboard**: https://supabase.com/dashboard/project/itdqbxvaiwspdbbooqpu

**Test URL**: http://localhost:8081/

**AI Studio**: https://aistudio.google.com/app/apikey

---

**Total Time**: 2-3 minutes
**Difficulty**: Easy
**Result**: Real AI-powered analysis! ✨
