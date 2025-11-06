# Quick Test Guide - Report Generation

## 🚀 Application is Running
- URL: http://localhost:8081/
- Status: ✅ Ready to test

## 📋 Quick Test Steps

### 1. Test VR Therapy Report (Easiest to test)
```
1. Open http://localhost:8081/
2. Click on "VR Therapy" or "Phobia Assessment"
3. Fill out the phobia assessment form
4. Start a VR therapy session
5. Complete the session (or skip through it)
6. At the end, you'll see "Medical Report Options"
7. Click "View Report" - Opens HTML report in new tab
8. Click "Save PDF" - Downloads PDF file
9. Click "Email Report" - Opens email dialog
```

### 2. Test Light Therapy Report (With Image)
```
1. Go to Light Therapy section
2. Upload a skin image (any face photo)
3. Wait for AI analysis
4. Start light therapy session
5. Complete the session
6. Generate report - Should include the analyzed image
```

### 3. Test Sound Therapy Report
```
1. Go to Sound Therapy
2. Select a modality (e.g., Binaural Beats)
3. Choose a track
4. Start and complete session
5. Generate report with session details
```

## ✅ What to Verify

### View Report (HTML)
- [ ] Opens in new browser window/tab
- [ ] Shows ALH Medical Center header
- [ ] Displays patient name correctly
- [ ] Shows all session data
- [ ] Includes report ID and timestamp
- [ ] Professional styling with colors
- [ ] For Light Therapy: Image appears correctly
- [ ] Footer with confidentiality notice

### Save PDF
- [ ] PDF downloads automatically
- [ ] Filename format: `ALH-{type}-report-{name}-{timestamp}.pdf`
- [ ] Opens correctly in PDF viewer
- [ ] All text is readable
- [ ] Layout is professional
- [ ] For Light Therapy: Image embedded in PDF
- [ ] Header has blue gradient
- [ ] Footer includes confidentiality notice

### Email Report
- [ ] Dialog opens when clicked
- [ ] Email input field works
- [ ] Validates email format
- [ ] Shows error for invalid email
- [ ] Either sends email OR opens email client
- [ ] Success message appears
- [ ] Dialog closes after sending

## 🎯 Expected Report Content

### VR Therapy Report Should Show:
- Phobia Type (e.g., "Heights", "Spiders")
- Session Level (1-4)
- Duration in minutes
- Average Heart Rate
- Maximum Heart Rate
- Average Anxiety Level
- Clinical Observations
- Recommendations

### Light Therapy Report Should Show:
- Treatment Type
- Wavelength
- Duration
- Skin Concern
- Skin Type
- AI Analyzed Image (embedded)
- Skin Analysis Text
- Treatment Recommendations

### Sound Therapy Report Should Show:
- Therapy Modality
- Track Title
- Duration
- Average Heart Rate
- Average Anxiety
- Session Notes
- Recommendations

## 🐛 Common Issues & Solutions

### Issue: "Pop-up blocked" message
**Solution**: Click "Allow pop-ups" in browser address bar

### Issue: PDF not downloading
**Solution**: 
- Check browser download settings
- Look in Downloads folder
- Try different browser

### Issue: Email dialog doesn't open
**Solution**: 
- Check console for errors (F12)
- Verify ReportActions component is loaded

### Issue: Image not showing in report
**Solution**:
- Ensure image was uploaded successfully
- Check if AI analysis completed
- Verify image URL is valid

## 💡 Testing Tips

1. **Use Chrome DevTools** (F12) to see any console errors
2. **Test in different browsers** (Chrome, Firefox, Edge)
3. **Try with different patient names** to verify dynamic content
4. **Test all therapy types** to ensure consistency
5. **Check mobile view** by resizing browser window
6. **Print preview** the HTML report to test print layout

## 📊 Success Indicators

✅ **View Report**: New window opens with formatted HTML
✅ **Save PDF**: File downloads with correct name
✅ **Email**: Dialog opens and validates input
✅ **Content**: All session data appears correctly
✅ **Styling**: Professional medical report appearance
✅ **Images**: Skin analysis images embedded properly
✅ **No Errors**: Console shows no errors

## 🔍 Where to Find Reports

### HTML Reports:
- Opens in new browser tab
- Can be saved via browser "Save Page As"
- Can be printed via browser print function

### PDF Reports:
- Downloads to your default Downloads folder
- Filename includes timestamp for uniqueness
- Can be opened with any PDF viewer

### Email Reports:
- Sent to specified email address (if configured)
- OR opens default email client with pre-filled content

## 🎨 Visual Checklist

When viewing reports, verify:
- [ ] Blue gradient header looks professional
- [ ] Patient info box is clearly visible
- [ ] Session details are in organized grid
- [ ] Icons (🥽, 🎵, 💡, etc.) appear correctly
- [ ] Text is readable and well-spaced
- [ ] Colors are appropriate for medical context
- [ ] Footer is present at bottom
- [ ] Report ID is unique each time

## 🚨 If Something Doesn't Work

1. **Check the console** (F12 → Console tab)
2. **Verify imports** in the therapy component files
3. **Ensure jsPDF is installed**: `npm list jspdf`
4. **Check ReportActions.tsx** for any syntax errors
5. **Restart dev server**: Stop and run `npm run dev` again
6. **Clear browser cache** and reload page

## 📞 Quick Debug Commands

```bash
# Check if jsPDF is installed
npm list jspdf

# Check for TypeScript errors
npm run build

# Restart dev server
# Stop current server (Ctrl+C)
npm run dev
```

---

**Current Status**: ✅ All report generation features implemented and ready to test
**Dev Server**: Running on http://localhost:8081/
**Last Updated**: October 22, 2025
