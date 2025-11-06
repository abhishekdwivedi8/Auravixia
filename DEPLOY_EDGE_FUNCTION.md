# 🚀 Deploy Edge Function - Simple Guide

## ✅ API Key is Now Hardcoded!

The Gemini API key is now hardcoded directly in the Edge Function, so you don't need to configure any secrets.

---

## 📋 Deployment Steps

### Option 1: Supabase Dashboard (EASIEST)

1. **Go to your Supabase Dashboard**:
   - https://supabase.com/dashboard/project/itdqbxvaiwspdbbooqpu

2. **Navigate to Edge Functions**:
   - Click **Edge Functions** in the left sidebar

3. **Create/Update the Function**:
   - If `skin-analysis` function exists:
     - Click on it
     - Click **Deploy** or **Redeploy**
   
   - If it doesn't exist:
     - Click **Create Function**
     - Name: `skin-analysis`
     - Copy the entire content from: `supabase/functions/skin-analysis/index.ts`
     - Paste it in the editor
     - Click **Deploy**

4. **Wait for Deployment**:
   - Status should change to "Deployed"
   - Takes about 30-60 seconds

5. **Test It**:
   - Go to: http://localhost:8081/
   - Navigate: Light Therapy → Skin Analysis
   - Upload a face photo
   - Click "Analyze Skin"
   - Should work with real AI (takes 5-10 seconds)

---

### Option 2: Command Line (Advanced)

If you prefer using the terminal:

#### Step 1: Install Supabase CLI

```bash
npm install -g supabase
```

#### Step 2: Login

```bash
supabase login
```

#### Step 3: Link Project

```bash
cd auravixia-therapy-2-main
supabase link --project-ref itdqbxvaiwspdbbooqpu
```

#### Step 4: Deploy Function

```bash
supabase functions deploy skin-analysis
```

---

## 🎯 What Changed?

**Before**: API key needed to be configured in Supabase secrets
**Now**: API key is hardcoded in the function code

This means:
- ✅ No need to set environment variables
- ✅ No need to configure secrets
- ✅ Just deploy and it works!

---

## 🧪 Testing

After deployment:

1. **Open your app**: http://localhost:8081/
2. **Go to**: Light Therapy → Skin Analysis
3. **Upload**: Any face photo
4. **Click**: "Analyze Skin"

**Expected Result**:
- Takes 5-10 seconds (real AI processing)
- No "Demo Mode" banner
- Personalized analysis based on your image
- Different images give different results

---

## ⚠️ Important Notes

1. **API Key Security**: 
   - The API key is now visible in the code
   - Only use this for development/testing
   - For production, use environment variables

2. **API Quota**:
   - Free tier: 1,500 requests/day
   - Monitor usage at: https://aistudio.google.com/

3. **Function URL**:
   - After deployment, your function will be at:
   - `https://itdqbxvaiwspdbbooqpu.supabase.co/functions/v1/skin-analysis`

---

## 🔧 Troubleshooting

### Function Not Deploying?

1. Check you're logged in to Supabase
2. Verify project reference is correct
3. Try redeploying from dashboard

### Still Getting Demo Mode?

1. Check function is deployed (status = "Deployed")
2. Hard refresh browser (Ctrl+F5)
3. Check browser console for errors

### API Errors?

1. Verify API key is valid at: https://aistudio.google.com/app/apikey
2. Check quota hasn't been exceeded
3. Look at function logs in Supabase dashboard

---

## ✅ Success Checklist

After deployment, verify:
- [ ] Function shows "Deployed" status in dashboard
- [ ] Skin analysis takes 5-10 seconds (not 2-3)
- [ ] No "Demo Mode" banner appears
- [ ] Results match the uploaded image
- [ ] Different images give different results

---

**That's it! Your Gemini AI is now ready to use!** 🎉

**Current API Key**: `AIzaSyDHwTNT6Hj0wsmWB7r-Mmg2oHSMy5nIHA0`
**Dashboard**: https://supabase.com/dashboard/project/itdqbxvaiwspdbbooqpu
