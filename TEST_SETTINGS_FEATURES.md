# Quick Test Guide - Settings Features

## 🚀 Quick Start Testing

### Step 1: Start the Application
```bash
npm run dev
```
or
```bash
start-dev.bat
```

### Step 2: Login
- Use your credentials to login
- You should see the Dashboard

### Step 3: Test Language Switching (2 minutes)

1. **Click "Settings" card** in the Dashboard
2. **Change Language to Hindi**:
   - Click on Language dropdown
   - Select "हिन्दी (Hindi)"
   - Click "Save Settings"
   - ✅ **Expected**: All text changes to Hindi

3. **Change back to English**:
   - Click "सेटिंग्स" card (Settings in Hindi)
   - Select "English" from dropdown
   - Click "सहेजें" (Save in Hindi)
   - ✅ **Expected**: All text changes back to English

### Step 4: Test Voice Narration (3 minutes)

1. **Enable Narration**:
   - Open Settings
   - Toggle "Enable Narration" switch to ON
   - Click "Save Settings"
   - ✅ **Expected**: You hear "Settings Saved"

2. **Test Welcome Narration**:
   - Logout (top-right button)
   - Login again
   - ✅ **Expected**: You hear "Welcome back [Your Name]"

3. **Test Button Narration**:
   - Open Settings again
   - Hover mouse over "Save Settings" button
   - ✅ **Expected**: You hear "Save Settings"

4. **Test Hindi Narration**:
   - Switch language to Hindi
   - Keep narration enabled
   - Hover over "सहेजें" button
   - ✅ **Expected**: You hear Hindi narration

### Step 5: Test Theme Switching (2 minutes)

1. **Switch to Dark Mode**:
   - Open Settings
   - Select "Dark" from Theme dropdown
   - Click "Save Settings"
   - ✅ **Expected**: Entire UI turns dark instantly

2. **Switch to Light Mode**:
   - Open Settings (now in dark mode)
   - Select "Light" from Theme dropdown
   - Click "Save Settings"
   - ✅ **Expected**: UI turns light instantly

3. **Test Auto Mode**:
   - Open Settings
   - Select "Auto (System)" from Theme dropdown
   - Click "Save Settings"
   - ✅ **Expected**: Theme matches your system preference

4. **Test Persistence**:
   - Set theme to Dark
   - Refresh the browser page (F5)
   - ✅ **Expected**: Theme remains Dark after refresh

### Step 6: Test Combined Features (2 minutes)

1. **Hindi + Narration + Dark Mode**:
   - Open Settings
   - Set Language: हिन्दी (Hindi)
   - Enable Narration: ON
   - Set Theme: Dark
   - Click "सहेजें"
   - ✅ **Expected**: 
     - UI in Hindi
     - Dark theme active
     - You hear Hindi narration

2. **Verify Persistence**:
   - Refresh the page
   - ✅ **Expected**: All settings remain (Hindi, Narration ON, Dark theme)

## ✅ Success Checklist

After testing, verify:

- [ ] Language switches between English and Hindi
- [ ] All UI text translates correctly
- [ ] Voice narration works in English
- [ ] Voice narration works in Hindi
- [ ] Dark theme applies correctly
- [ ] Light theme applies correctly
- [ ] Auto theme follows system preference
- [ ] Settings persist after page refresh
- [ ] No console errors
- [ ] Smooth transitions between themes
- [ ] Narration has clear audio
- [ ] Settings dialog is responsive

## 🐛 Common Issues & Solutions

### Issue: Narration Not Working
**Solution**: 
- Check browser volume
- Try Chrome/Edge (best support)
- Check browser console for errors
- Some browsers need user interaction first

### Issue: Theme Not Changing
**Solution**:
- Hard refresh (Ctrl+Shift+R)
- Clear browser cache
- Check browser console for errors

### Issue: Language Not Persisting
**Solution**:
- Check localStorage is enabled
- Clear localStorage and try again
- Check browser console for errors

### Issue: Settings Dialog Not Opening
**Solution**:
- Check browser console for errors
- Refresh the page
- Try different browser

## 📊 Performance Check

All features should be:
- **Instant**: Language and theme switching
- **Fast**: Narration starts within 100ms
- **Smooth**: No lag or stuttering
- **Reliable**: Works consistently

## 🎯 Test Results

Record your test results:

| Feature | Status | Notes |
|---------|--------|-------|
| English Language | ⬜ Pass / ⬜ Fail | |
| Hindi Language | ⬜ Pass / ⬜ Fail | |
| English Narration | ⬜ Pass / ⬜ Fail | |
| Hindi Narration | ⬜ Pass / ⬜ Fail | |
| Light Theme | ⬜ Pass / ⬜ Fail | |
| Dark Theme | ⬜ Pass / ⬜ Fail | |
| Auto Theme | ⬜ Pass / ⬜ Fail | |
| Settings Persistence | ⬜ Pass / ⬜ Fail | |

## 🎉 All Tests Passed?

If all tests pass, you're ready to use the application with full language, narration, and theme support!

## 📝 Feedback

If you encounter any issues:
1. Check the console for errors
2. Try a different browser
3. Clear cache and try again
4. Check the LANGUAGE_NARRATION_THEME_COMPLETE.md for detailed troubleshooting
