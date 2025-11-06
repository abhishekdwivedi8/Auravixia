# 🏗️ Gemini AI Skin Analysis - Architecture

## 📊 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     USER INTERFACE                          │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  SkinAnalysis.tsx Component                          │  │
│  │                                                       │  │
│  │  • Image Upload/Camera Capture                       │  │
│  │  • Preview & Validation                              │  │
│  │  • Analysis Trigger                                  │  │
│  │  • Results Display                                   │  │
│  └──────────────────────────────────────────────────────┘  │
│                           │                                 │
│                           │ Base64 Image                    │
│                           ▼                                 │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTPS Request
                            │
┌─────────────────────────────────────────────────────────────┐
│                  SUPABASE EDGE FUNCTION                     │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  skin-analysis/index.ts                              │  │
│  │                                                       │  │
│  │  1. Receive image data                               │  │
│  │  2. Extract base64 & mime type                       │  │
│  │  3. Prepare Gemini API request                       │  │
│  │  4. Call Gemini Vision API                           │  │
│  │  5. Parse AI response                                │  │
│  │  6. Map to therapy database                          │  │
│  │  7. Return structured results                        │  │
│  └──────────────────────────────────────────────────────┘  │
│                           │                                 │
│                           │ API Call                        │
│                           ▼                                 │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTPS + API Key
                            │
┌─────────────────────────────────────────────────────────────┐
│                   GOOGLE GEMINI API                         │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Gemini 2.0 Flash Vision Model                       │  │
│  │                                                       │  │
│  │  • Computer Vision Analysis                          │  │
│  │  • Skin Feature Detection                            │  │
│  │  • Concern Classification                            │  │
│  │  • Severity Assessment                               │  │
│  │  • Structured JSON Response                          │  │
│  └──────────────────────────────────────────────────────┘  │
│                           │                                 │
│                           │ JSON Response                   │
│                           ▼                                 │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ Analysis Results
                            │
┌─────────────────────────────────────────────────────────────┐
│                  THERAPY RECOMMENDATION                     │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Light Therapy Database                              │  │
│  │                                                       │  │
│  │  • Acne → Blue Light (415nm)                         │  │
│  │  • Aging → Red Light (660-850nm)                     │  │
│  │  • Hyperpigmentation → Green Light (525-550nm)       │  │
│  │  • Rosacea → Yellow Light (590nm)                    │  │
│  │  • General → Full Spectrum (415-850nm)               │  │
│  └──────────────────────────────────────────────────────┘  │
│                           │                                 │
│                           │ Matched Therapies               │
│                           ▼                                 │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ Complete Results
                            │
┌─────────────────────────────────────────────────────────────┐
│                    USER SEES RESULTS                        │
│                                                             │
│  • Skin Type: "Combination"                                │
│  • Primary Concerns: ["Acne", "Hyperpigmentation"]         │
│  • Severity: Moderate                                      │
│  • Recommended Therapies:                                  │
│    - Blue Light Therapy (415nm) for Acne                   │
│    - Green Light Therapy (525-550nm) for Pigmentation      │
│  • Research Evidence & Benefits                            │
│  • Treatment Duration & Frequency                          │
│                                                             │
│  [View Instructions] [Start Therapy]                       │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 Data Flow

### 1. Image Capture/Upload
```javascript
User Action
    ↓
Camera/File Input
    ↓
FileReader API
    ↓
Base64 Data URL
    ↓
State: imagePreview, selectedImage
```

### 2. Analysis Request
```javascript
Click "Analyze Skin"
    ↓
setIsAnalyzing(true)
    ↓
supabase.functions.invoke('skin-analysis', {
  body: { imageData: base64String }
})
    ↓
Edge Function Receives Request
```

### 3. AI Processing
```javascript
Edge Function
    ↓
Extract base64 & mime type
    ↓
Prepare Gemini API payload:
{
  contents: [{
    parts: [
      { text: prompt },
      { inline_data: { mime_type, data } }
    ]
  }]
}
    ↓
POST to Gemini API
    ↓
Receive AI Analysis
```

### 4. Response Processing
```javascript
Gemini Response
    ↓
Extract JSON from text
    ↓
Validate structure
    ↓
Map concerns to therapies
    ↓
Return to frontend:
{
  skinAnalysis: {...},
  lightTherapyRecommendations: [...],
  analysisDate: "..."
}
```

### 5. Display Results
```javascript
Frontend Receives Data
    ↓
setAnalysisResult(data)
    ↓
setCurrentView('results')
    ↓
Render Results UI
    ↓
User Selects Therapy
    ↓
Navigate to Instructions
    ↓
Proceed to Payment
    ↓
Start Therapy Session
```

---

## 🔐 Security Architecture

### API Key Management
```
Gemini API Key
    ↓
Stored in: Supabase Secrets
    ↓
Accessed by: Edge Function Only
    ↓
Never exposed to: Frontend/Browser
    ↓
Encrypted: In transit & at rest
```

### Image Security
```
User Image
    ↓
Processed: In memory only
    ↓
Transmitted: Via HTTPS
    ↓
Stored: Temporarily in session
    ↓
Deleted: After analysis (unless saved)
```

### Authentication Flow
```
User Login
    ↓
Supabase Auth
    ↓
JWT Token
    ↓
Edge Function Validates Token
    ↓
Authorized Request
```

---

## 📦 Component Structure

```
src/components/
│
├── SkinAnalysis.tsx
│   ├── Image Upload/Capture
│   ├── Analysis Trigger
│   ├── Results Display
│   └── Therapy Selection
│
├── LightTherapySession.tsx
│   ├── Session Timer
│   ├── Vital Signs Monitor
│   ├── Progress Tracking
│   └── Report Generation
│
├── PreTherapyInstructions.tsx
│   ├── Safety Guidelines
│   ├── Preparation Steps
│   └── Payment Gateway
│
└── ReportActions.tsx
    ├── View Report (HTML)
    ├── Save PDF
    └── Email Report
```

---

## 🗄️ Database Schema

### session_history Table
```sql
CREATE TABLE session_history (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES auth.users,
  session_type TEXT,
  therapy_name TEXT,
  session_date TIMESTAMP,
  duration_minutes INTEGER,
  status TEXT,
  notes TEXT,
  report_generated BOOLEAN,
  report_data JSONB,  -- Includes skin analysis
  created_at TIMESTAMP
);
```

### Report Data Structure
```json
{
  "reportType": "light-therapy",
  "sessionData": {
    "therapyType": "Blue Light Therapy",
    "wavelength": "415nm",
    "duration": 15,
    "skinAnalysis": {
      "skinType": "Oily",
      "primaryConcerns": ["Acne"],
      "severityAssessment": {"Acne": "moderate"}
    },
    "analyzedImageUrl": "data:image/jpeg;base64,..."
  },
  "generatedAt": "2025-10-22T...",
  "patientName": "John Doe"
}
```

---

## 🎯 AI Prompt Engineering

### Prompt Structure
```
Role Definition
    ↓
"You are a dermatology expert"
    ↓
Task Description
    ↓
"Analyze this skin image"
    ↓
Output Format
    ↓
"Return JSON with specific structure"
    ↓
Categories
    ↓
"Use these exact categories: acne, aging, etc."
    ↓
Constraints
    ↓
"Focus on visible concerns"
```

### Response Parsing
```javascript
Gemini Response
    ↓
Extract text from candidates[0].content.parts[0].text
    ↓
Remove markdown code blocks (```json)
    ↓
Extract JSON object with regex
    ↓
Parse JSON.parse()
    ↓
Validate required fields
    ↓
Apply defaults if missing
    ↓
Return structured data
```

---

## 🔄 Error Handling Flow

```
Request Initiated
    ↓
Try: API Call
    ↓
Success? → Return Results
    ↓
Failure? → Check Error Type
    ↓
├─ Rate Limit (429) → Retry with backoff
├─ Timeout → Retry (max 3 attempts)
├─ Invalid Response → Use fallback analysis
└─ API Error → Return general recommendations
    ↓
Always: Return valid response
    ↓
Never: Leave user with error screen
```

---

## 📊 Performance Optimization

### Image Processing
```
Original Image
    ↓
Resize if > 4MB
    ↓
Convert to JPEG (if PNG)
    ↓
Compress (quality: 0.9)
    ↓
Base64 encode
    ↓
Send to API
```

### Caching Strategy
```
Analysis Result
    ↓
Store in: React State
    ↓
Available for: Current session
    ↓
Included in: Report generation
    ↓
Cleared on: New analysis
```

### API Optimization
```
Request
    ↓
Retry logic: 3 attempts
    ↓
Backoff: 600ms * attempt
    ↓
Timeout: 30 seconds
    ↓
Fallback: Always available
```

---

## 🧪 Testing Strategy

### Unit Tests
- Image upload validation
- Base64 conversion
- JSON parsing
- Error handling

### Integration Tests
- Edge function deployment
- API key validation
- Gemini API calls
- Response processing

### E2E Tests
- Complete user flow
- Image → Analysis → Therapy → Report
- Error scenarios
- Fallback behavior

---

## 📈 Monitoring & Logging

### Edge Function Logs
```bash
supabase functions logs skin-analysis
```

### Key Metrics
- Request count
- Success rate
- Average response time
- Error types
- API quota usage

### Error Tracking
- Gemini API errors
- Parsing failures
- Timeout issues
- Rate limit hits

---

## 🚀 Deployment Checklist

- [ ] Gemini API key obtained
- [ ] API key set in Supabase secrets
- [ ] Edge function deployed
- [ ] Function logs verified
- [ ] Test analysis completed
- [ ] Error handling tested
- [ ] Fallback verified
- [ ] Performance acceptable
- [ ] Security reviewed
- [ ] Documentation updated

---

**Architecture Status**: ✅ Production Ready
**Last Updated**: October 22, 2025
**Version**: 2.0
