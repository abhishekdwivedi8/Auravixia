# 🚀 Gemini AI Skin Analysis - Quick Start

## ⚡ 3-Minute Setup

### 1. Get API Key (2 minutes)
```
1. Visit: https://makersuite.google.com/app/apikey
2. Sign in with Google
3. Click "Create API Key"
4. Copy the key (starts with AIza...)
```

### 2. Configure Supabase (1 minute)

**Option A: Using Dashboard** (Easiest)
```
1. Go to: https://supabase.com/dashboard
2. Select project: itdqbxvaiwspdbbooqpu
3. Click: Edge Functions → Settings → Secrets
4. Add: GEMINI_API_KEY = your_key_here
5. Click: Save
```

**Option B: Using CLI**
```bash
# Install CLI (if needed)
npm install -g supabase

# Login
supabase login

# Set secret
supabase secrets set GEMINI_API_KEY=your_key_here

# Deploy function
supabase functions deploy skin-analysis
```

**Option C: Run Setup Script** (Windows)
```bash
# Just run this and follow prompts
setup-gemini.bat
```

### 3. Test It!
```
1. npm run dev
2. Open: http://localhost:8081/
3. Click: Light Therapy → Skin Analysis
4. Upload a face photo
5. Click: "Analyze Skin"
6. ✅ See AI results in 5-10 seconds!
```

---

## 🎯 What You'll Get

### AI Analysis Provides:
- ✅ Skin type (oily/dry/combination/normal/sensitive)
- ✅ Primary concerns (acne, aging, hyperpigmentation, etc.)
- ✅ Severity assessment (mild/moderate/severe)
- ✅ Specific areas affected
- ✅ Personalized light therapy recommendations
- ✅ Research-backed treatment protocols

### Light Therapy Recommendations:
- **Blue Light (415nm)** - For acne
- **Red Light (660-850nm)** - For anti-aging
- **Green Light (525-550nm)** - For hyperpigmentation
- **Yellow Light (590nm)** - For rosacea
- **Full Spectrum** - For general wellness

---

## 📸 Best Photo Tips

For accurate AI analysis:
- ✅ Use natural or bright lighting
- ✅ Face camera directly (not at angle)
- ✅ Clean skin (no makeup)
- ✅ Close-up of face
- ✅ Clear, in-focus image
- ✅ JPEG, PNG, or WebP format
- ✅ Under 4MB file size

---

## 🔍 How to Test

### Test 1: Basic Analysis
```
1. Upload any face photo
2. Click "Analyze Skin"
3. Wait 5-10 seconds
4. Should see: skin type, concerns, recommendations
```

### Test 2: Acne Detection
```
1. Upload photo with visible acne
2. AI should detect: "acne" in primary concerns
3. Should recommend: Blue Light Therapy (415nm)
```

### Test 3: Aging Detection
```
1. Upload photo with wrinkles/fine lines
2. AI should detect: "aging" in concerns
3. Should recommend: Red Light Therapy (660-850nm)
```

### Test 4: Full Workflow
```
1. Upload photo → Analyze
2. View results → Select therapy
3. View instructions → Proceed to payment
4. Complete session → Generate report
5. Report should include: analyzed image + AI results
```

---

## ✅ Success Checklist

After setup, verify:
- [ ] Gemini API key is set in Supabase
- [ ] Edge function is deployed
- [ ] App is running (npm run dev)
- [ ] Can upload/capture images
- [ ] Analysis completes without errors
- [ ] Results show skin type and concerns
- [ ] Therapy recommendations appear
- [ ] Can proceed to therapy session
- [ ] Reports include analysis data

---

## 🐛 Quick Troubleshooting

### "Gemini API key not configured"
→ Add key to Supabase secrets and redeploy function

### "Analysis failed"
→ Check API key is valid, check Gemini quota

### "No results showing"
→ Check browser console (F12) for errors

### "Image upload fails"
→ Check image size (<4MB), use JPEG/PNG format

---

## 📊 API Limits (Free Tier)

- **60 requests/minute**
- **1,500 requests/day**
- **4MB max image size**
- **Free for moderate usage**

Need more? Upgrade at: https://ai.google.dev/pricing

---

## 🎉 That's It!

Your AI skin analysis is ready to use!

**Total Setup Time**: ~3 minutes
**Difficulty**: Easy
**Status**: ✅ Code is ready, just add API key

---

## 📚 More Info

- **Full Guide**: See `GEMINI_SETUP_GUIDE.md`
- **API Docs**: https://ai.google.dev/docs
- **Supabase Docs**: https://supabase.com/docs/guides/functions

---

**Ready to analyze skin with AI!** 🚀
