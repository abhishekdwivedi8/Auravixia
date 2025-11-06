# Complete Application Logic Analysis

## Executive Summary

Auravixia Therapy 2 is a comprehensive healthcare application with the following core logic flows:

1. **Authentication & User Management**
2. **Health Assessment & Intake**
3. **Therapy Recommendation Engine**
4. **IoT Sensor Integration & Calibration**
5. **VR Phobia Therapy with Real-Time Monitoring**
6. **Sound Therapy with Audio Playback**
7. **AI-Powered Skin Analysis & Light Therapy**
8. **Session History & Progress Tracking**
9. **Medical Report Generation**
10. **Payment Processing**

## 1. Authentication Flow

### Logic Steps:
1. User lands on AuthPage
2. Selects user type (Patient/Admin)
3. Either signs up or logs in
4. Supabase authenticates and creates session
5. User redirected to intake questionnaire (first time) or dashboard (returning)

### Data Flow:
```
Input: email, password, phone (optional)
↓
Supabase Auth API
↓
JWT Token + User Object
↓
localStorage (session persistence)
↓
App State Update
```

### LocalStorage Implementation:
- Users stored in `alh_users` array
- Current session in `alh_current_user`
- Password comparison (should be hashed in production)
- Auto-login after signup

## 2. Intake Questionnaire Logic

### 5-Step Assessment:

**Step 1: Medical Conditions**
- Epilepsy/seizures → Blocks VR & Light Therapy
- Pacemaker → Warning only
- Pregnancy → Warning only
- Skin infection → Blocks facial light therapy
- None → No restrictions

**Step 2: Primary Concern**
- Stress → Sound Therapy + VR Relaxation
- Sleep → Sound Therapy + Blue Light
- Skin → Light Therapy (Red/Blue/Green)
- Pain → Sound Therapy + Red Light
- Wellness → 8 Sound Therapy modalities
- Phobia → VR Phobia Assessment

**Step 3: Severity Rating**
- 1-10 scale slider
- Categorized as Mild (1-3), Moderate (4-7), Severe (8-10)

**Step 4: Sensitivities**
- Light/Sound/VR sensitivity check
- If yes → Blocks all affected therapies

**Step 5: Recent Health Status**
- Surgery/illness/medication check
- If yes → Caution warning displayed

### Recommendation Algorithm:

```typescript
function getRecommendations(intakeData) {
  // 1. Map concern to therapies
  const therapies = concernToTherapyMap[intakeData.primaryConcern];
  
  // 2. Check contraindications
  const blocked = checkContraindications(intakeData.medicalConditions);
  
  // 3. Filter out blocked therapies
  const safe = therapies.filter(t => !blocked.includes(t));
  
  // 4. Sort by priority
  return safe.sort((a, b) => a.priority - b.priority);
}
```

### Data Storage:
- Saved to `alh_intake_{userId}` in localStorage
- Used throughout app for safety checks
- Persists across sessions

## 3. Sensor Calibration Logic

### Calibration Process:

**Step 1: Device Connection**
- Simulates connecting 4 IoT sensors:
  - Heart Rate Monitor (ECG)
  - GSR Sensor (Galvanic Skin Response)
  - Temperature Sensor (Thermal)
  - Respiration Monitor (Breathing)

**Step 2: Baseline Measurement**
- 60-second calibration period
- Records resting physiological parameters:
  - Heart Rate: ~72 BPM
  - Skin Conductance: ~2.8 µS
  - Temperature: ~36.6°C
  - Respiration: ~16 BrPM
  - Anxiety Score: ~2.5/10

**Step 3: Data Storage**
- Each device saved to `alh_sensor_devices`
- Calibration data includes baseline values
- Marked as `is_calibrated: true`

### Usage in Therapy:
- Baseline used as reference point
- Real-time readings compared to baseline
- Alerts triggered if values exceed thresholds

## 4. Phobia Assessment Logic

### Assessment Components:

**A. Phobia Selection**
- 8 supported phobias with descriptions
- Each has specific VR protocol

**B. Severity Assessment**
- 1-10 scale
- Determines session count (6-15 sessions)
- Affects progression speed

**C. Trigger Identification**
- 8 common triggers checklist
- Used to customize VR scenarios

**D. Impact Assessment**
- 1-10 life impact scale
- Influences treatment intensity

**E. Avoidance Behaviors**
- 8 behavior patterns
- Tracked for progress measurement

**F. Physical Symptoms**
- 8 symptom checklist
- Monitored during sessions

**G. Video Exposure (Heights Only)**
- YouTube video of heights
- Live vitals monitoring
- Baseline anxiety measurement

### Protocol Generation:

```typescript
function generateProtocol(phobiaType, severity) {
  const baseProtocol = protocolDatabase[phobiaType];
  
  return {
    protocol: baseProtocol.name,
    sessions: severity > 7 ? baseProtocol.maxSessions : baseProtocol.minSessions,
    duration: baseProtocol.duration,
    progression: baseProtocol.levels.map((level, index) => ({
      level: index + 1,
      description: level.description,
      duration: level.duration,
      intensity: calculateIntensity(severity, index)
    })),
    researchEvidence: baseProtocol.evidence
  };
}
```

### Data Storage:
- Assessment saved to `alh_phobia_assessments`
- Includes baseline vitals from calibration
- Recommended protocol stored
- Used to initialize VR therapy

## 5. VR Therapy Session Logic

### Session Phases:

**Phase 1: Preparation**
- Display level information
- Check VR headset status
- Verify sensor connection
- Show safety instructions

**Phase 2: Active Session**
- Start timer
- Begin VR environment
- Monitor vitals every 2 seconds:
  - Heart Rate
  - Skin Conductance
  - Temperature
  - Respiration
  - Anxiety Score (calculated)
- Display breathing guide
- Emergency stop available

**Phase 3: Paused**
- Timer stops
- VR paused
- Vitals continue monitoring
- Can resume or end

**Phase 4: Complete**
- Calculate session statistics
- Generate progress report
- Save to session history
- Offer report generation

### Real-Time Monitoring:

```typescript
useEffect(() => {
  if (phase === 'active' && sessionId) {
    const interval = setInterval(async () => {
      // Simulate realistic physiological responses
      const newVitals = {
        heart_rate: heartRate + (Math.random() - 0.5) * 8,
        skin_conductance: skinConductance + (Math.random() - 0.5) * 0.3,
        temperature: temperature + (Math.random() - 0.5) * 0.1,
        respiration_rate: respirationRate + (Math.random() - 0.5) * 2,
        anxiety_score: anxietyLevel + (Math.random() - 0.5) * 0.5
      };
      
      // Save to database
      await sensorReadingsService.insert({
        user_id: userId,
        session_id: sessionId,
        timestamp: new Date().toISOString(),
        ...newVitals
      });
      
      // Update UI
      setVitals(newVitals);
    }, 2000);
    
    return () => clearInterval(interval);
  }
}, [phase, sessionId]);
```

### Progression Logic:

```typescript
function canProgressToNextLevel(sessionData) {
  const avgAnxiety = sessionData.avg_anxiety_level;
  const maxHeartRate = sessionData.max_heart_rate;
  const baselineHR = sessionData.baseline_heart_rate;
  
  // Progress if anxiety manageable and HR stable
  return (
    avgAnxiety <= 6 &&
    maxHeartRate < baselineHR * 1.3
  );
}
```

## 6. Sound Therapy Logic

### Track Management:

**Default Tracks:**
- Binaural Beats (1800s)
- Brainwave Entrainment (1800s)
- Guided Imagery & Music (1800s)
- Guided Meditation (1800s)
- Mantra Meditation (1800s)
- Rhythm Stabilizer (1800s)
- Solfeggio Frequencies (1800s)
- Sound Bath (1800s)

**Track Selection:**
```typescript
const tracks = soundTherapyTracksService.getByModality(modality);
setSelectedTrack(tracks[0]); // Default to first track
```

### Session Flow:

**Pre-Session:**
- Display instructions
- Show track selection
- Payment dialog
- Safety reminders

**Active Session:**
- HTML5 audio playback
- Progress bar with time
- Play/Pause/Restart controls
- Live vitals monitoring
- Auto-complete on audio end

**Post-Session:**
- Session statistics
- Report generation
- Save to history

### Audio Control Logic:

```typescript
const togglePlayPause = () => {
  if (audioRef.current) {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  }
};

const handleAudioEnd = async () => {
  // Save session
  await soundTherapySessionsService.update(sessionId, {
    completed: true,
    end_time: new Date().toISOString(),
    duration_seconds: Math.floor(currentTime)
  });
  
  // Save to history
  await sessionHistoryService.insert({
    user_id: userId,
    session_type: 'sound_therapy',
    therapy_name: `${modality} - ${track.title}`,
    duration_minutes: Math.floor(currentTime / 60),
    status: 'completed'
  });
  
  setPhase('complete');
};
```


## 7. Skin Analysis & Light Therapy Logic

### AI Skin Analysis Flow:

**Step 1: Image Capture**
- Camera capture OR file upload
- Image preview
- Format validation (JPEG/PNG/WebP)

**Step 2: Gemini API Call**
```typescript
const analyzeImage = async (imageData) => {
  // Convert to base64
  const base64Data = imageData.split(',')[1];
  
  // Call Gemini Vision API
  const response = await fetch(geminiApiUrl, {
    method: 'POST',
    body: JSON.stringify({
      contents: [{
        parts: [
          { text: analysisPrompt },
          { inline_data: { mime_type: mimeType, data: base64Data } }
        ]
      }]
    })
  });
  
  // Parse JSON response
  const result = await response.json();
  const analysis = JSON.parse(result.candidates[0].content.parts[0].text);
  
  return analysis;
};
```

**Step 3: Analysis Processing**
- Extract skin type (oily/dry/combination/normal/sensitive)
- Identify primary concerns (acne, aging, hyperpigmentation, rosacea)
- Assess severity (mild/moderate/severe)
- Map specific areas

**Step 4: Therapy Recommendation**
```typescript
const mapToLightTherapy = (concerns) => {
  const recommendations = [];
  
  concerns.forEach(concern => {
    if (lightTherapyDatabase[concern]) {
      recommendations.push(...lightTherapyDatabase[concern]);
    }
  });
  
  return recommendations;
};
```

### Light Therapy Database:

**Acne:**
- Blue Light (415nm): 15-20 min, Daily 4-8 weeks
- Red Light (630-700nm): 10-15 min, 3-4x weekly

**Aging:**
- Red Light (660-850nm): 20-30 min, 3-5x weekly
- Near-Infrared (810-850nm): 25-30 min, Daily

**Hyperpigmentation:**
- Green Light (525-550nm): 15-20 min, Daily 8-12 weeks

**Rosacea:**
- Yellow Light (590nm): 12-15 min, 2-3x weekly

### Light Therapy Session Logic:

**Duration Calculation:**
```typescript
const parseDuration = (durationString) => {
  // "15-20 minutes per session" → 17.5 minutes
  const match = durationString.match(/(\d+)(-(\d+))?/);
  const min = parseInt(match[1]);
  const max = match[3] ? parseInt(match[3]) : min;
  return Math.round((min + max) / 2) * 60; // Convert to seconds
};
```

**Visual Simulation:**
```typescript
const getWavelengthColor = (wavelength) => {
  if (wavelength.includes('415') || wavelength.includes('blue')) return 'bg-blue-500';
  if (wavelength.includes('630') || wavelength.includes('red')) return 'bg-red-500';
  if (wavelength.includes('525') || wavelength.includes('green')) return 'bg-green-500';
  if (wavelength.includes('590') || wavelength.includes('yellow')) return 'bg-yellow-500';
  if (wavelength.includes('810') || wavelength.includes('infrared')) return 'bg-rose-800';
  return 'bg-gradient-to-r from-blue-500 via-green-500 to-red-500';
};
```

**Session States:**
- Ready: Show instructions, start button
- Running: Animated light, timer, progress bar
- Paused: Frozen state, resume/stop options
- Completed: Statistics, report generation

## 8. Session History Logic

### Data Structure:

```typescript
interface SessionHistory {
  id: string;
  user_id: string;
  session_type: 'vr_therapy' | 'sound_therapy' | 'light_therapy' | 'pain_management';
  therapy_name: string;
  session_date: string;
  duration_minutes: number;
  status: 'completed' | 'interrupted' | 'cancelled' | 'stopped_early';
  report_generated: boolean;
  report_data: any;
  vitals_summary: {
    avg_heart_rate?: number;
    avg_anxiety_level?: number;
    blood_pressure?: string;
    oxygen_saturation?: number;
  };
  notes: string;
}
```

### Display Logic:

**Statistics Calculation:**
```typescript
const calculateStats = (sessions) => {
  return {
    total: sessions.length,
    completed: sessions.filter(s => s.status === 'completed').length,
    totalDuration: sessions.reduce((sum, s) => sum + s.duration_minutes, 0),
    reportsGenerated: sessions.filter(s => s.report_generated).length
  };
};
```

**Filtering & Sorting:**
```typescript
const getFilteredSessions = (sessions, filters) => {
  return sessions
    .filter(s => {
      if (filters.type && s.session_type !== filters.type) return false;
      if (filters.status && s.status !== filters.status) return false;
      if (filters.dateRange) {
        const sessionDate = new Date(s.session_date);
        if (sessionDate < filters.dateRange.start || sessionDate > filters.dateRange.end) {
          return false;
        }
      }
      return true;
    })
    .sort((a, b) => new Date(b.session_date).getTime() - new Date(a.session_date).getTime());
};
```

## 9. Saved Plans Logic

### Plan Structure:

```typescript
interface SavedPlan {
  id: string;
  user_id: string;
  plan_name: string;
  description: string;
  therapies: Array<{
    type: string;
    modality?: string;
    wavelength?: string;
    frequency?: string;
  }>;
  frequency: 'daily' | 'weekly' | 'bi-weekly' | 'monthly';
  duration_weeks: number;
  goals: string[];
  recommended_by: 'ai' | 'doctor' | 'self';
  status: 'active' | 'completed' | 'paused';
  start_date: string;
  end_date: string;
  progress: number; // 0-100
}
```

### Progress Calculation:

```typescript
const calculateProgress = (plan, completedSessions) => {
  const planSessions = completedSessions.filter(s => 
    plan.therapies.some(t => s.therapy_name.includes(t.type))
  );
  
  const expectedSessions = plan.duration_weeks * getSessionsPerWeek(plan.frequency);
  const progress = Math.min(100, (planSessions.length / expectedSessions) * 100);
  
  return Math.round(progress);
};

const getSessionsPerWeek = (frequency) => {
  switch (frequency) {
    case 'daily': return 7;
    case 'weekly': return 1;
    case 'bi-weekly': return 0.5;
    case 'monthly': return 0.25;
    default: return 1;
  }
};
```

### Auto-Status Update:

```typescript
const updatePlanStatus = (plan) => {
  const now = new Date();
  const endDate = new Date(plan.end_date);
  
  if (plan.progress >= 100) {
    return 'completed';
  } else if (now > endDate) {
    return 'paused'; // Expired but not completed
  } else {
    return 'active';
  }
};
```

## 10. Payment Processing Logic

### Payment Flow:

**Step 1: Payment Dialog**
- Display therapy details
- Show amount
- Payment method selection (UPI/Card)

**Step 2: UPI Payment**
```typescript
const handleUpiPayment = () => {
  const upiUrl = `upi://pay?pa=9142506335@kotak&pn=ALH%20System&am=${amount}&cu=INR&tn=${encodeURIComponent(therapyType)}`;
  window.open(upiUrl, '_blank');
  
  // Simulate payment processing
  setTimeout(() => {
    setIsSuccess(true);
    onPaymentSuccess();
  }, 3000);
};
```

**Step 3: Card Payment**
- Collect card details (number, expiry, CVV, name)
- Validate format
- Simulate processing
- Success callback

**Step 4: Session Unlock**
- Payment success → Enable therapy session
- Update user wallet balance (if applicable)
- Record transaction (future feature)

### Pricing Structure:

```typescript
const therapyPrices = {
  'light-therapy': 149,
  'skin-analysis': 149,
  'vr-therapy': 249,
  'binaural_beats': 129,
  'brainwave': 179,
  'guided_imagery_music': 249,
  'guided_meditation': 159,
  'mantra': 119,
  'rhythm_stabilizer': 169,
  'solfeggio': 199,
  'sound_bath': 279,
  'stress-relief': 129,
  'pain-management': 199
};
```

## 11. Report Generation Logic

### Report Types:

**A. VR Therapy Report**
- Patient info
- Phobia type & level
- Session duration
- Vital statistics (HR, anxiety)
- Clinical observations
- Recommendations

**B. Light Therapy Report**
- Patient info
- Treatment type & wavelength
- Skin analysis data
- Analyzed image (embedded)
- Session notes
- Recommendations

**C. Sound Therapy Report (7 Sections)**
1. Patient Information
2. Therapy Details
3. Real-Time Physiological Data
4. Clinical Insights (AI-generated)
5. Doctor's Section (notes & recommendations)
6. Patient-Friendly Summary
7. Graphs & Trend Analysis

**D. Phobia Assessment Report**
- Assessment summary
- Severity & impact scores
- Triggers & symptoms
- Recommended protocol
- Estimated sessions

### HTML Generation:

```typescript
const generateHTMLReport = (reportData) => {
  const { patientName, reportType, sessionData } = reportData;
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial; padding: 20px; }
        .header { text-align: center; border-bottom: 3px solid #0066cc; }
        .section { margin: 20px 0; }
        .info-grid { display: grid; grid-template-columns: repeat(2, 1fr); }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>ALH Medical Report</h1>
        <p>Patient: ${patientName}</p>
        <p>Date: ${new Date().toLocaleDateString()}</p>
      </div>
      ${generateSessionDetails(reportType, sessionData)}
      ${generateRecommendations(sessionData)}
      <div class="footer">
        <p>This report was generated electronically and is valid without a signature.</p>
      </div>
    </body>
    </html>
  `;
};
```

### PDF Generation:

```typescript
const generatePDFReport = async (reportData) => {
  const pdf = new jsPDF('p', 'mm', 'a4');
  
  // Add title
  pdf.setFontSize(20);
  pdf.text('Medical Therapy Report', 15, 20);
  
  // Add patient info
  pdf.setFontSize(12);
  pdf.text(`Patient: ${reportData.patientName}`, 15, 30);
  
  // Add session details
  let yPos = 40;
  Object.entries(reportData.sessionData).forEach(([key, value]) => {
    pdf.text(`${key}: ${value}`, 15, yPos);
    yPos += 6;
  });
  
  // Add image if available (for skin analysis)
  if (reportData.analyzedImageUrl) {
    const img = new Image();
    img.src = reportData.analyzedImageUrl;
    await new Promise(resolve => {
      img.onload = () => {
        pdf.addImage(img, 'JPEG', 15, yPos, 90, 90);
        resolve(null);
      };
    });
  }
  
  // Save
  pdf.save(`report-${Date.now()}.pdf`);
};
```

### Report Actions:

1. **View**: Open HTML in new window
2. **Download**: Generate and save PDF
3. **Email**: Send via email (requires backend)


## 12. Vitals Monitoring Logic

### Real-Time Display:

```typescript
const VitalsMonitor = () => {
  const [vitals, setVitals] = useState({
    heartRate: 0,
    skinConductance: 0,
    temperature: 0,
    anxietyScore: 0
  });

  useEffect(() => {
    // Fetch latest reading
    const fetchLatestVitals = async () => {
      const user = authService.getCurrentUser();
      if (!user) return;

      const reading = sensorReadingsService.getLatest(user.id);
      if (reading) {
        setVitals({
          heartRate: reading.heart_rate || 0,
          skinConductance: reading.skin_conductance || 0,
          temperature: reading.temperature || 0,
          anxietyScore: reading.anxiety_score || 0
        });
      }
    };

    // Poll every 2 seconds
    const interval = setInterval(fetchLatestVitals, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Card>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          <VitalCard
            icon={Heart}
            label="Heart Rate"
            value={vitals.heartRate}
            unit="bpm"
            color={getHeartRateColor(vitals.heartRate)}
          />
          <VitalCard
            icon={Droplets}
            label="Skin GSR"
            value={vitals.skinConductance.toFixed(2)}
            unit="μS"
            color="text-primary"
          />
          <VitalCard
            icon={Thermometer}
            label="Temp"
            value={vitals.temperature.toFixed(1)}
            unit="°F"
            color="text-info"
          />
          <VitalCard
            icon={Activity}
            label="Anxiety"
            value={vitals.anxietyScore.toFixed(1)}
            unit="/10"
            color={getAnxietyColor(vitals.anxietyScore)}
          />
        </div>
      </CardContent>
    </Card>
  );
};
```

### Color Coding Logic:

```typescript
const getHeartRateColor = (hr) => {
  if (hr < 60 || hr > 100) return "text-destructive"; // Abnormal
  if (hr > 90) return "text-warning"; // Elevated
  return "text-success"; // Normal
};

const getAnxietyColor = (score) => {
  if (score >= 7) return "text-destructive"; // High
  if (score >= 4) return "text-warning"; // Moderate
  return "text-success"; // Low
};
```

### Alert System:

```typescript
const checkVitalsAlerts = (reading, baseline) => {
  const alerts = [];
  
  // Heart rate alert
  if (reading.heart_rate > baseline.heart_rate * 1.3) {
    alerts.push({
      type: 'warning',
      message: 'Heart rate elevated',
      action: 'Consider pausing session'
    });
  }
  
  // Anxiety alert
  if (reading.anxiety_score >= 8) {
    alerts.push({
      type: 'critical',
      message: 'High anxiety detected',
      action: 'Pause session immediately'
    });
  }
  
  // Temperature alert
  if (reading.temperature > 37.5) {
    alerts.push({
      type: 'warning',
      message: 'Elevated temperature',
      action: 'Monitor closely'
    });
  }
  
  return alerts;
};
```

## 13. Dashboard Logic

### Therapy Filtering:

```typescript
const getAvailableTherapies = (intakeData, allTherapies) => {
  if (!intakeData) return allTherapies;
  
  return allTherapies.filter(therapy => {
    // Block light therapy for epilepsy
    if (intakeData.medical_conditions.includes('epilepsy') && 
        (therapy.id.includes('light') || therapy.id === 'skin-analysis')) {
      return false;
    }
    
    // Block VR for epilepsy
    if (intakeData.medical_conditions.includes('epilepsy') && 
        (therapy.id.includes('vr') || therapy.id === 'phobia-therapy')) {
      return false;
    }
    
    // Block face light therapy for skin infection
    if (intakeData.medical_conditions.includes('skin_infection') && 
        therapy.id === 'skin-analysis') {
      return false;
    }
    
    // Block all if sensitivities
    if (intakeData.has_sensitivities) {
      if (therapy.id.includes('light') || therapy.id === 'skin-analysis') return false;
      if (therapy.category === 'Sound Therapy') return false;
      if (therapy.id.includes('vr') || therapy.id === 'phobia-therapy') return false;
    }
    
    return true;
  });
};
```

### Recommendation Display:

```typescript
const renderRecommendations = (recommendations, therapies) => {
  return recommendations.map((rec, index) => {
    const therapy = therapies.find(t => t.id === rec.id);
    if (!therapy) return null;
    
    return (
      <Card key={rec.id} className="border-l-4 border-l-primary">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <therapy.icon className="h-6 w-6 text-primary" />
              <div>
                <CardTitle>{rec.name}</CardTitle>
                <CardDescription>{rec.reason}</CardDescription>
              </div>
            </div>
            <Badge className="bg-success">Priority {rec.priority}</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <Button onClick={() => onTherapySelect(therapy.id)}>
            Start {index === 0 ? 'Top' : ''} Recommended Therapy
          </Button>
        </CardContent>
      </Card>
    );
  });
};
```

### Statistics Display:

```typescript
const calculateDashboardStats = (userId) => {
  const sessions = sessionHistoryService.getByUserId(userId);
  const plans = savedPlansService.getByUserId(userId);
  
  return {
    completedSessions: sessions.filter(s => s.status === 'completed').length,
    totalDuration: sessions.reduce((sum, s) => sum + (s.duration_minutes || 0), 0),
    activePlans: plans.filter(p => p.status === 'active').length,
    reportsGenerated: sessions.filter(s => s.report_generated).length,
    averageAnxiety: calculateAverageAnxiety(sessions),
    progressTrend: calculateProgressTrend(sessions)
  };
};
```

## 14. Consent Page Logic

### Consent Requirements:

```typescript
const consentItems = [
  {
    id: 'instructions',
    text: 'I have read and understood all pre-therapy instructions',
    required: true
  },
  {
    id: 'emergency',
    text: 'I understand the emergency stop procedures',
    required: true
  },
  {
    id: 'monitoring',
    text: 'I consent to vital signs monitoring during the session',
    required: true
  },
  {
    id: 'disclosure',
    text: 'I have disclosed all relevant medical conditions and medications',
    required: true
  },
  {
    id: 'understanding',
    text: 'I understand this is a therapeutic treatment and not a medical diagnosis',
    required: true
  }
];

const canProceed = () => {
  return consentItems.every(item => 
    !item.required || consentState[item.id]
  );
};
```

### Safety Instructions:

```typescript
const safetyInstructions = [
  {
    icon: Heart,
    title: 'Sit Comfortably',
    description: 'Position yourself in a comfortable, relaxed position'
  },
  {
    icon: CheckCircle,
    title: 'Wear the Vital Band',
    description: 'Secure the vital monitoring band around your wrist'
  },
  {
    icon: Eye,
    title: 'For Light Therapy',
    description: 'Wear protective goggles during treatment'
  },
  {
    icon: Headphones,
    title: 'For Phobia Therapy',
    description: 'Wear the VR headset as instructed'
  }
];
```

## 15. Edge Cases & Error Handling

### Network Errors:

```typescript
const handleNetworkError = async (operation, retries = 3) => {
  for (let i = 0; i < retries; i++) {
    try {
      return await operation();
    } catch (error) {
      if (i === retries - 1) throw error;
      await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
    }
  }
};
```

### Storage Quota Exceeded:

```typescript
const checkStorageQuota = () => {
  try {
    const test = 'test';
    localStorage.setItem('test', test);
    localStorage.removeItem('test');
    return true;
  } catch (e) {
    if (e.name === 'QuotaExceededError') {
      // Clear old data
      clearOldSessions();
      return false;
    }
    throw e;
  }
};

const clearOldSessions = () => {
  const sessions = sessionHistoryService.getByUserId(userId);
  const oldSessions = sessions.filter(s => {
    const age = Date.now() - new Date(s.session_date).getTime();
    return age > 90 * 24 * 60 * 60 * 1000; // 90 days
  });
  
  oldSessions.forEach(s => {
    sessionHistoryService.delete(s.id);
  });
};
```

### Invalid Data:

```typescript
const validateSessionData = (data) => {
  const errors = [];
  
  if (!data.user_id) errors.push('User ID required');
  if (!data.session_type) errors.push('Session type required');
  if (!data.therapy_name) errors.push('Therapy name required');
  if (data.duration_minutes < 0) errors.push('Invalid duration');
  
  if (errors.length > 0) {
    throw new Error(`Validation failed: ${errors.join(', ')}`);
  }
  
  return true;
};
```

### Session Recovery:

```typescript
const recoverIncompleteSession = (userId) => {
  // Find incomplete VR sessions
  const vrSessions = vrTherapySessionsService.getByUserId(userId);
  const incomplete = vrSessions.find(s => s.status === 'active' && !s.completed);
  
  if (incomplete) {
    return {
      type: 'vr_therapy',
      sessionId: incomplete.id,
      canResume: true,
      message: 'You have an incomplete VR therapy session. Would you like to resume?'
    };
  }
  
  // Find incomplete sound sessions
  const soundSessions = soundTherapySessionsService.getByUserId(userId);
  const incompleteSound = soundSessions.find(s => !s.completed);
  
  if (incompleteSound) {
    return {
      type: 'sound_therapy',
      sessionId: incompleteSound.id,
      canResume: false,
      message: 'Previous sound therapy session was not completed. Starting new session.'
    };
  }
  
  return null;
};
```

## 16. Performance Optimizations

### Lazy Loading:

```typescript
// Lazy load heavy components
const VRTherapySession = lazy(() => import('./VRTherapySession'));
const SkinAnalysis = lazy(() => import('./SkinAnalysis'));
const SoundTherapySession = lazy(() => import('./SoundTherapySession'));

// Use with Suspense
<Suspense fallback={<LoadingSpinner />}>
  <VRTherapySession {...props} />
</Suspense>
```

### Memoization:

```typescript
// Memoize expensive calculations
const recommendations = useMemo(() => {
  return getTherapyRecommendations(intakeData);
}, [intakeData]);

const filteredTherapies = useMemo(() => {
  return getFilteredTherapies(intakeData, allTherapies);
}, [intakeData, allTherapies]);
```

### Debouncing:

```typescript
// Debounce sensor readings
const debouncedSensorUpdate = useCallback(
  debounce((reading) => {
    sensorReadingsService.insert(reading);
  }, 2000),
  []
);
```

## 17. Data Persistence Strategy

### Session State:

```typescript
// Save session state before unload
window.addEventListener('beforeunload', () => {
  if (sessionId && phase === 'active') {
    sessionStorage.setItem('active_session', JSON.stringify({
      sessionId,
      phase,
      currentTime: sessionTime,
      vitals
    }));
  }
});

// Restore on load
useEffect(() => {
  const savedSession = sessionStorage.getItem('active_session');
  if (savedSession) {
    const { sessionId, phase, currentTime, vitals } = JSON.parse(savedSession);
    // Offer to resume
    setShowResumeDialog(true);
  }
}, []);
```

### Backup Strategy:

```typescript
// Auto-backup every 5 minutes
useEffect(() => {
  const interval = setInterval(() => {
    const backup = {
      timestamp: Date.now(),
      users: localStorage.getItem('alh_users'),
      sessions: localStorage.getItem('alh_session_history'),
      plans: localStorage.getItem('alh_saved_plans')
    };
    
    sessionStorage.setItem('alh_backup', JSON.stringify(backup));
  }, 5 * 60 * 1000);
  
  return () => clearInterval(interval);
}, []);
```

## Summary

This application implements a comprehensive healthcare therapy system with:

1. **Multi-modal therapy support** (VR, Sound, Light)
2. **Real-time biometric monitoring** via IoT sensors
3. **AI-powered analysis** (Gemini for skin, custom for phobia)
4. **Safety-first design** with contraindication checking
5. **Complete session tracking** and history
6. **Professional medical reporting**
7. **Flexible data storage** (Supabase or localStorage)
8. **Payment integration** (UPI/Card)
9. **Progress tracking** with saved plans
10. **Responsive UI** with modern design

The localStorage implementation provides a complete offline-capable version that maintains all functionality without requiring a backend database.
