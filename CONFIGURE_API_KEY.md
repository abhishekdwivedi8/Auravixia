# 🔑 Configure Your Gemini API Key

## Your API Key
```
AIzaSyDHwTNT6Hj0wsmWB7r-Mmg2oHSMy5nIHA0
```

## ⚡ Quick Setup (2 Minutes)

### Method 1: Supabase Dashboard (Easiest - Recommended)

1. **Open Supabase Dashboard**
   - Go to: https://supabase.com/dashboard/project/itdqbxvaiwspdbbooqpu

2. **Navigate to Edge Functions**
   - Click "Edge Functions" in the left sidebar
   - Or go to: https://supabase.com/dashboard/project/itdqbxvaiwspdbbooqpu/functions

3. **Manage Secrets**
   - Click "Manage secrets" or "Settings" button
   - Or look for "Secrets" tab

4. **Add New Secret**
   - Click "+ New secret" or "Add secret"
   - Name: `GEMINI_API_KEY`
   - Value: `AIzaSyDHwTNT6Hj0wsmWB7r-Mmg2oHSMy5nIHA0`
   - Click "Save" or "Add"

5. **Verify**
   - You should see `GEMINI_API_KEY` in the list of secrets
   - The value will be hidden (shown as •••••)

6. **Done!**
   - The API key is now configured
   - Demo Mode will automatically deactivate
   - Real AI analysis will activate

### Method 2: Supabase CLI (If Installed)

```bash
# Login to Supabase
supabase login

# Link your project
supabase link --project-ref itdqbxvaiwspdbbooqpu

# Set the secret
supabase secrets set GEMINI_API_KEY=AIzaSyDHwTNT6Hj0wsmWB7r-Mmg2oHSMy5nIHA0

# Deploy the function (if needed)
supabase functions deploy skin-analysis
```

### Method 3: Environment Variable (Local Development Only)

**Note**: This only works for local testing, not for deployed functions.

Create `.env.local` file:
```bash
GEMINI_API_KEY=AIzaSyDHwTNT6Hj0wsmWB7r-Mmg2oHSMy5nIHA0
```

---

## 🧪 Test Real AI

After configuring the API key:

1. **Refresh Your App**
   - Open: http://localhost:8081/
   - Or refresh if already open

2. **Navigate to Skin Analysis**
   - Click: Light Therapy → Skin Analysis

3. **Upload a Clear Face Photo**
   - Use good lighting
   - Face camera directly
   - Clean skin (no makeup)

4. **Click "Analyze Skin"**
   - Wait 5-10 seconds (real AI takes longer than demo)
   - Should NOT see demo mode banner
   - Results should be personalized to your image

5. **Verify Real AI is Active**
   - ✅ No amber "Demo Mode" banner
   - ✅ Analysis takes 5-10 seconds (not 2-3)
   - ✅ Results match actual image content
   - ✅ Personalized recommendations

---

## 🔍 Troubleshooting

### Still Seeing Demo Mode?

**Check 1: API Key is Set**
- Go to Supabase Dashboard
- Edge Functions → Secrets
- Verify `GEMINI_API_KEY` exists

**Check 2: Redeploy Function**
- In Supabase Dashboard
- Edge Functions → skin-analysis
- Click "Deploy" or "Redeploy"

**Check 3: Clear Cache**
- Clear browser cache
- Refresh page (Ctrl+F5)
- Try incognito/private window

**Check 4: Check Logs**
- Supabase Dashboard → Edge Functions
- Click on "skin-analysis"
- View "Logs" tab
- Look for errors

### API Key Not Working?

**Verify Key is Valid**
- Go to: https://aistudio.google.com/app/apikey
- Check if key is listed
- Try regenerating if needed

**Check API Quota**
- Free tier: 1,500 requests/day
- Check if quota exceeded
- Wait for reset (daily)

**Test Key Directly**
- Visit: https://aistudio.google.com/
- Try using the key in AI Studio
- Verify it works there

---

## 📊 Expected Behavior

### With Demo Mode (Before API Key):
```
Upload image
    ↓
2-3 seconds delay
    ↓
⚠️ Demo Mode banner appears
    ↓
Random scenario selected
    ↓
Generic recommendations
```

### With Real AI (After API Key):
```
Upload image
    ↓
5-10 seconds delay (real AI processing)
    ↓
✅ No demo mode banner
    ↓
Actual image analyzed
    ↓
Personalized results
    ↓
Accurate recommendations
```

---

## 🎯 Success Indicators

You'll know Real AI is working when:
- ✅ No "Demo Mode Active" banner
- ✅ Analysis takes 5-10 seconds
- ✅ Results match your actual image
- ✅ Different photos give different results
- ✅ Skin type matches actual skin
- ✅ Concerns match visible issues

---

## 🔐 Security Notes

### Your API Key is Safe:
- ✅ Stored in Supabase secrets (encrypted)
- ✅ Never exposed to frontend/browser
- ✅ Only accessible by Edge Function
- ✅ Transmitted via HTTPS

### Best Practices:
- ✅ Never commit API key to Git
- ✅ Don't share publicly
- ✅ Rotate if compromised
- ✅ Monitor usage in Google AI Studio

---

## 📈 API Usage

### Free Tier Limits:
- **60 requests per minute**
- **1,500 requests per day**
- **4MB max image size**
- **Free forever**

### Monitor Usage:
- Visit: https://aistudio.google.com/
- Check quota usage
- View request history
- Upgrade if needed

---

## ✅ Quick Checklist

After configuration:
- [ ] API key added to Supabase secrets
- [ ] Function redeployed (if needed)
- [ ] Browser cache cleared
- [ ] App refreshed
- [ ] Test image uploaded
- [ ] Analysis completed (5-10 sec)
- [ ] No demo mode banner
- [ ] Results are personalized
- [ ] Different images give different results

---

## 🎉 You're All Set!

Your Gemini API key is ready to use!

**Next Steps**:
1. Configure in Supabase Dashboard (2 minutes)
2. Refresh your app
3. Upload a face photo
4. Get real AI-powered analysis!

**Need Help?**
- See: GEMINI_SETUP_GUIDE.md
- Check: Supabase function logs
- Visit: https://ai.google.dev/docs

---

**Your API Key**: `AIzaSyDHwTNT6Hj0wsmWB7r-Mmg2oHSMy5nIHA0`
**Project**: itdqbxvaiwspdbbooqpu
**Dashboard**: https://supabase.com/dashboard/project/itdqbxvaiwspdbbooqpu

**Configure now and enjoy real AI-powered skin analysis!** 🚀
