# Visual Demo Guide - Settings Features

## 🎬 Step-by-Step Visual Walkthrough

### Starting Point: Dashboard

```
┌─────────────────────────────────────────────────────────────┐
│  ALH System                    [Patient] [Wallet] [Logout]  │
│  Welcome back, [Your Name]                                   │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Wallet     │  │   History    │  │   Plans      │      │
│  │  Balance: ₹0 │  │  0 sessions  │  │  View plans  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              ⚙️ Settings                              │   │
│  │         Language, narration & theme                   │   │
│  │                                                        │   │
│  │                    [Click Here]                        │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

**Action**: Click on the "Settings" card

---

### Settings Dialog - Default View (English)

```
┌─────────────────────────────────────────────────────────────┐
│  ⚙️ Settings                                                 │
│  Customize your application preferences                      │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  🌍 Language                                                 │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ English                                          ▼  │   │
│  └─────────────────────────────────────────────────────┘   │
│  Choose your preferred language for the interface           │
│                                                               │
│  🔊 Enable Narration                              [OFF]      │
│  Enable voice narration for therapy sessions                │
│                                                               │
│  🎨 Theme                                                    │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Light                                            ▼  │   │
│  └─────────────────────────────────────────────────────┘   │
│  Choose your preferred color theme                          │
│                                                               │
│                                [Cancel] [💾 Save Settings]   │
└─────────────────────────────────────────────────────────────┘
```

---

### Demo 1: Switching to Hindi

**Step 1**: Click on Language dropdown

```
┌─────────────────────────────────────────────────────────────┐
│  🌍 Language                                                 │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ English                                          ▼  │   │
│  ├─────────────────────────────────────────────────────┤   │
│  │ ✓ English                                           │   │
│  │   हिन्दी (Hindi)                                    │   │
│  └─────────────────────────────────────────────────────┘   │
```

**Step 2**: Select "हिन्दी (Hindi)"

**Step 3**: Click "Save Settings"

**Result**: UI changes to Hindi

```
┌─────────────────────────────────────────────────────────────┐
│  ⚙️ सेटिंग्स                                                │
│  अपनी एप्लिकेशन प्राथमिकताओं को अनुकूलित करें              │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  🌍 भाषा                                                     │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ हिन्दी (Hindi)                                   ▼  │   │
│  └─────────────────────────────────────────────────────┘   │
│  इंटरफ़ेस के लिए अपनी पसंदीदा भाषा चुनें                   │
│                                                               │
│  🔊 वर्णन सक्षम करें                              [बंद]     │
│  थेरेपी सत्र के लिए आवाज वर्णन सक्षम करें                  │
│                                                               │
│  🎨 थीम                                                      │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ हल्का                                            ▼  │   │
│  └─────────────────────────────────────────────────────┘   │
│  अपनी पसंदीदा रंग थीम चुनें                                │
│                                                               │
│                        [रद्द करें] [💾 सहेजें]              │
└─────────────────────────────────────────────────────────────┘
```

---

### Demo 2: Enabling Narration

**Step 1**: Toggle "Enable Narration" switch to ON

```
│  🔊 Enable Narration                              [ON] ✓    │
│  Enable voice narration for therapy sessions                │
```

**Step 2**: Click "Save Settings"

**Result**: 
- You hear: "Settings Saved" (in English)
- Or: "सेटिंग्स सहेजी गईं" (in Hindi)

**Step 3**: Test narration by hovering over buttons

```
[Hover over "Save Settings" button]
🔊 Audio: "Save Settings"

[Hover over "सहेजें" button in Hindi]
🔊 Audio: "सहेजें"
```

---

### Demo 3: Switching to Dark Theme

**Step 1**: Click on Theme dropdown

```
│  🎨 Theme                                                    │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Light                                            ▼  │   │
│  ├─────────────────────────────────────────────────────┤   │
│  │ ✓ Light                                             │   │
│  │   Dark                                              │   │
│  │   Auto (System)                                     │   │
│  └─────────────────────────────────────────────────────┘   │
```

**Step 2**: Select "Dark"

**Step 3**: Click "Save Settings"

**Result**: Entire UI switches to dark theme

```
┌─────────────────────────────────────────────────────────────┐
│  ⚙️ Settings                    [DARK BACKGROUND]           │
│  Customize your application preferences  [LIGHT TEXT]       │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  🌍 Language                    [DARK CARD]                 │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ English                      [DARK INPUT]        ▼  │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                               │
│  🔊 Enable Narration            [DARK TOGGLE]      [ON]     │
│                                                               │
│  🎨 Theme                       [DARK CARD]                 │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Dark                         [DARK INPUT]        ▼  │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                               │
│                    [DARK BUTTON] [DARK BUTTON]              │
└─────────────────────────────────────────────────────────────┘
```

---

### Demo 4: Combined Features (Hindi + Narration + Dark)

**Settings Configuration**:
```
┌─────────────────────────────────────────────────────────────┐
│  ⚙️ सेटिंग्स                    [DARK BACKGROUND]          │
│  अपनी एप्लिकेशन प्राथमिकताओं को अनुकूलित करें [LIGHT TEXT]│
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  🌍 भाषा                        [DARK CARD]                 │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ हिन्दी (Hindi)               [DARK INPUT]       ▼  │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                               │
│  🔊 वर्णन सक्षम करें            [DARK TOGGLE]      [चालू]  │
│  🔊 Audio: "वर्णन सक्षम"                                    │
│                                                               │
│  🎨 थीम                         [DARK CARD]                 │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ गहरा                         [DARK INPUT]       ▼  │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                               │
│                    [रद्द करें] [💾 सहेजें]                  │
└─────────────────────────────────────────────────────────────┘
```

**When you click "सहेजें"**:
- ✅ UI stays in Hindi
- ✅ Dark theme remains active
- ✅ You hear: "सेटिंग्स सहेजी गईं"
- ✅ All settings persist after refresh

---

### Dashboard After Settings Applied

**English + Light + Narration OFF**:
```
┌─────────────────────────────────────────────────────────────┐
│  ALH System                    [Patient] [Wallet] [Logout]  │
│  Welcome back, [Your Name]                                   │
├─────────────────────────────────────────────────────────────┤
│  [LIGHT BACKGROUND, ENGLISH TEXT, NO AUDIO]                 │
└─────────────────────────────────────────────────────────────┘
```

**Hindi + Dark + Narration ON**:
```
┌─────────────────────────────────────────────────────────────┐
│  ALH सिस्टम                    [रोगी] [वॉलेट] [लॉग आउट]   │
│  वापसी पर स्वागत है, [आपका नाम]                            │
│  🔊 Audio: "वापसी पर स्वागत है, [आपका नाम]"                │
├─────────────────────────────────────────────────────────────┤
│  [DARK BACKGROUND, HINDI TEXT, AUDIO ON]                    │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎯 Visual Indicators

### Language Indicator
- **English**: All text in English
- **Hindi**: All text in हिन्दी (Devanagari script)

### Narration Indicator
- **OFF**: No audio feedback
- **ON**: 🔊 Audio plays on interactions

### Theme Indicator
- **Light**: White/light backgrounds, dark text
- **Dark**: Dark backgrounds, light text
- **Auto**: Follows system preference

---

## 🎨 Color Changes (Light vs Dark)

### Light Theme Colors
```
Background:  #FAFAFA (Very light gray)
Text:        #333333 (Dark gray)
Cards:       #FFFFFF (White)
Buttons:     #48A9A6 (Teal)
```

### Dark Theme Colors
```
Background:  #0A0E27 (Very dark blue)
Text:        #F5F5F5 (Light gray)
Cards:       #1A1F3A (Dark blue)
Buttons:     #48A9A6 (Teal - same)
```

---

## 📱 Responsive Behavior

All features work seamlessly on:
- 💻 Desktop (1920x1080+)
- 💻 Laptop (1366x768+)
- 📱 Tablet (768x1024+)
- 📱 Mobile (375x667+)

---

## ✨ Animation Effects

### Theme Switch
```
Light → Dark: Smooth fade (200ms)
Dark → Light: Smooth fade (200ms)
```

### Language Switch
```
English → Hindi: Instant text replacement
Hindi → English: Instant text replacement
```

### Narration
```
Start: Fade in audio (100ms)
Stop: Fade out audio (100ms)
```

---

## 🎉 Success Indicators

### Visual Feedback
- ✅ Toast notification: "Settings Saved"
- ✅ Immediate UI update
- ✅ Smooth transitions

### Audio Feedback (if narration enabled)
- 🔊 "Settings Saved" (English)
- 🔊 "सेटिंग्स सहेजी गईं" (Hindi)

### Persistence Feedback
- ✅ Settings remain after refresh
- ✅ Settings remain after logout/login
- ✅ Settings sync across tabs

---

## 🎬 Complete User Journey

1. **Login** → Dashboard appears
2. **Click Settings** → Dialog opens
3. **Change Language** → UI updates
4. **Enable Narration** → Audio starts
5. **Change Theme** → Colors change
6. **Save Settings** → Confirmation
7. **Refresh Page** → Settings persist
8. **Enjoy!** → Personalized experience

---

This visual guide shows exactly what users will see and experience when using the settings features!
