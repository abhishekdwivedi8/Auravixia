// Translation system for English and Hindi
export type Language = 'en' | 'hi';

export interface Translations {
  // Dashboard
  dashboard: {
    welcome: string;
    logout: string;
    myWallet: string;
    administrator: string;
    patient: string;
    balance: string;
    completedSessions: string;
    sessionHistory: string;
    savedPlans: string;
    settings: string;
    accountPreferences: string;
    languageNarrationTheme: string;
  };
  
  // Settings
  settings: {
    title: string;
    description: string;
    language: string;
    languageDescription: string;
    selectLanguage: string;
    enableNarration: string;
    narrationDescription: string;
    theme: string;
    themeDescription: string;
    selectTheme: string;
    light: string;
    dark: string;
    child: string;
    cancel: string;
    saveSettings: string;
    settingsSaved: string;
    settingsSavedDesc: string;
    saveFailed: string;
    saveFailedDesc: string;
  };
  
  // Therapies
  therapies: {
    lightTherapy: string;
    lightTherapyDesc: string;
    skinAnalysis: string;
    skinAnalysisDesc: string;
    phobiaTherapy: string;
    phobiaTherapyDesc: string;
    binauralBeats: string;
    binauralBeatsDesc: string;
    brainwave: string;
    brainwaveDesc: string;
    guidedImagery: string;
    guidedImageryDesc: string;
    guidedMeditation: string;
    guidedMeditationDesc: string;
    mantra: string;
    mantraDesc: string;
    rhythmStabilizer: string;
    rhythmStabilizerDesc: string;
    solfeggio: string;
    solfeggioDesc: string;
    soundBath: string;
    soundBathDesc: string;
    stressRelief: string;
    stressReliefDesc: string;
    painManagement: string;
    painManagementDesc: string;
    startSession: string;
    duration: string;
    price: string;
    category: string;
  };
  
  // Common
  common: {
    loading: string;
    error: string;
    success: string;
    back: string;
    next: string;
    save: string;
    cancel: string;
    confirm: string;
    close: string;
    startSession: string;
    viewDetails: string;
    recommended: string;
  };
  
  // Wallet
  wallet: {
    title: string;
    addMoney: string;
    transactions: string;
    recentTransactions: string;
    noTransactions: string;
  };
  
  // Narration Instructions
  narration: {
    welcomeInstruction: string;
    dashboardLoaded: string;
    clickToSelect: string;
    hoverForDetails: string;
    navigationInstruction: string;
    therapyCardInstruction: string;
    quickActionsInstruction: string;
    settingsOpened: string;
    settingsClosed: string;
    languageChanged: string;
    themeChanged: string;
    narrationEnabled: string;
    narrationDisabled: string;
    therapySelected: string;
    navigatingTo: string;
    returningToDashboard: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    dashboard: {
      welcome: "Welcome back",
      logout: "Logout",
      myWallet: "My Wallet",
      administrator: "Administrator",
      patient: "Patient",
      balance: "Balance",
      completedSessions: "completed sessions",
      sessionHistory: "Session History",
      savedPlans: "Saved Plans",
      settings: "Settings",
      accountPreferences: "Account & preferences",
      languageNarrationTheme: "Language, narration & theme",
    },
    settings: {
      title: "Settings",
      description: "Customize your application preferences",
      language: "Language",
      languageDescription: "Choose your preferred language for the interface",
      selectLanguage: "Select language",
      enableNarration: "Enable Narration",
      narrationDescription: "Enable voice narration for therapy sessions and instructions",
      theme: "Theme",
      themeDescription: "Choose your preferred color theme",
      selectTheme: "Select theme",
      light: "Light",
      dark: "Dark",
      child: "Child (Fun & Colorful)",
      cancel: "Cancel",
      saveSettings: "Save Settings",
      settingsSaved: "✅ Settings Saved",
      settingsSavedDesc: "Your preferences have been updated successfully",
      saveFailed: "❌ Save Failed",
      saveFailedDesc: "Failed to save settings. Please try again.",
    },
    therapies: {
      lightTherapy: "Light Therapy",
      lightTherapyDesc: "Advanced photobiomodulation for skin health and cellular regeneration",
      skinAnalysis: "AI Skin Analysis & Light Therapy",
      skinAnalysisDesc: "Gemini-powered skin analysis with personalized light therapy recommendations",
      phobiaTherapy: "VR Phobia Therapy",
      phobiaTherapyDesc: "IoT sensor-based phobia assessment and VR exposure therapy",
      binauralBeats: "Binaural Beats",
      binauralBeatsDesc: "Brainwave synchronization through frequency differences",
      brainwave: "Brainwave Entrainment",
      brainwaveDesc: "Activate your superbrain with specialized frequencies",
      guidedImagery: "Guided Imagery & Music",
      guidedImageryDesc: "Therapeutic music combined with guided visualization",
      guidedMeditation: "Guided Meditation",
      guidedMeditationDesc: "Deep relaxation through guided mindfulness practice",
      mantra: "Mantra Meditation",
      mantraDesc: "Sacred sound vibrations for mental clarity",
      rhythmStabilizer: "Rhythm Stabilizer",
      rhythmStabilizerDesc: "Stabilizing rhythmic patterns for balance",
      solfeggio: "Solfeggio Frequencies",
      solfeggioDesc: "Ancient healing frequencies for wellness",
      soundBath: "Sound Bath",
      soundBathDesc: "Immersive healing sound experience",
      stressRelief: "Stress Relief",
      stressReliefDesc: "Guided relaxation and mindfulness therapy sessions",
      painManagement: "Pain Management",
      painManagementDesc: "Targeted therapy for muscle tension and chronic pain relief",
      startSession: "Start Session",
      duration: "Duration",
      price: "Price",
      category: "Category",
    },
    common: {
      loading: "Loading...",
      error: "Error",
      success: "Success",
      back: "Back",
      next: "Next",
      save: "Save",
      cancel: "Cancel",
      confirm: "Confirm",
      close: "Close",
      startSession: "Start Session",
      viewDetails: "View Details",
      recommended: "Recommended",
    },
    wallet: {
      title: "Wallet",
      addMoney: "Add Money",
      transactions: "Transactions",
      recentTransactions: "Recent Transactions",
      noTransactions: "No transactions yet",
    },
    narration: {
      welcomeInstruction: "Welcome to your therapy dashboard. You can navigate using quick action cards or select a therapy below.",
      dashboardLoaded: "Dashboard loaded successfully. You have access to all therapy options.",
      clickToSelect: "Click to select this option",
      hoverForDetails: "Hover over cards to hear more details",
      navigationInstruction: "Use the quick action cards at the top to access wallet, session history, saved plans, or settings.",
      therapyCardInstruction: "Therapy cards are displayed below. Click on any therapy to start a session.",
      quickActionsInstruction: "Quick actions available: Wallet, Session History, Saved Plans, and Settings.",
      settingsOpened: "Settings dialog opened. You can change language, enable narration, or switch theme.",
      settingsClosed: "Settings dialog closed. Returning to dashboard.",
      languageChanged: "Language has been changed successfully.",
      themeChanged: "Theme has been changed successfully.",
      narrationEnabled: "Voice narration is now enabled. You will hear audio guidance for navigation and instructions.",
      narrationDisabled: "Voice narration has been disabled.",
      therapySelected: "Therapy selected. Preparing session.",
      navigatingTo: "Navigating to",
      returningToDashboard: "Returning to main dashboard.",
    },
  },
  hi: {
    dashboard: {
      welcome: "वापसी पर स्वागत है",
      logout: "लॉग आउट",
      myWallet: "मेरा वॉलेट",
      administrator: "प्रशासक",
      patient: "रोगी",
      balance: "शेष राशि",
      completedSessions: "पूर्ण सत्र",
      sessionHistory: "सत्र इतिहास",
      savedPlans: "सहेजी गई योजनाएं",
      settings: "सेटिंग्स",
      accountPreferences: "खाता और प्राथमिकताएं",
      languageNarrationTheme: "भाषा, वर्णन और थीम",
    },
    settings: {
      title: "सेटिंग्स",
      description: "अपनी एप्लिकेशन प्राथमिकताओं को अनुकूलित करें",
      language: "भाषा",
      languageDescription: "इंटरफ़ेस के लिए अपनी पसंदीदा भाषा चुनें",
      selectLanguage: "भाषा चुनें",
      enableNarration: "वर्णन सक्षम करें",
      narrationDescription: "थेरेपी सत्र और निर्देशों के लिए आवाज वर्णन सक्षम करें",
      theme: "थीम",
      themeDescription: "अपनी पसंदीदा रंग थीम चुनें",
      selectTheme: "थीम चुनें",
      light: "हल्का",
      dark: "गहरा",
      child: "बच्चों के लिए (मज़ेदार और रंगीन)",
      cancel: "रद्द करें",
      saveSettings: "सेटिंग्स सहेजें",
      settingsSaved: "✅ सेटिंग्स सहेजी गईं",
      settingsSavedDesc: "आपकी प्राथमिकताएं सफलतापूर्वक अपडेट की गई हैं",
      saveFailed: "❌ सहेजना विफल",
      saveFailedDesc: "सेटिंग्स सहेजने में विफल। कृपया पुनः प्रयास करें।",
    },
    therapies: {
      lightTherapy: "लाइट थेरेपी",
      lightTherapyDesc: "त्वचा स्वास्थ्य और सेलुलर पुनर्जनन के लिए उन्नत फोटोबायोमॉड्यूलेशन",
      skinAnalysis: "एआई त्वचा विश्लेषण और लाइट थेरेपी",
      skinAnalysisDesc: "व्यक्तिगत लाइट थेरेपी सिफारिशों के साथ जेमिनी-संचालित त्वचा विश्लेषण",
      phobiaTherapy: "वीआर फोबिया थेरेपी",
      phobiaTherapyDesc: "आईओटी सेंसर-आधारित फोबिया मूल्यांकन और वीआर एक्सपोजर थेरेपी",
      binauralBeats: "बाइनॉरल बीट्स",
      binauralBeatsDesc: "आवृत्ति अंतर के माध्यम से ब्रेनवेव सिंक्रनाइज़ेशन",
      brainwave: "ब्रेनवेव एंट्रेनमेंट",
      brainwaveDesc: "विशेष आवृत्तियों के साथ अपने सुपरब्रेन को सक्रिय करें",
      guidedImagery: "निर्देशित कल्पना और संगीत",
      guidedImageryDesc: "निर्देशित दृश्य के साथ संयुक्त चिकित्सीय संगीत",
      guidedMeditation: "निर्देशित ध्यान",
      guidedMeditationDesc: "निर्देशित माइंडफुलनेस अभ्यास के माध्यम से गहरी विश्राम",
      mantra: "मंत्र ध्यान",
      mantraDesc: "मानसिक स्पष्टता के लिए पवित्र ध्वनि कंपन",
      rhythmStabilizer: "रिदम स्टेबलाइज़र",
      rhythmStabilizerDesc: "संतुलन के लिए स्थिर लयबद्ध पैटर्न",
      solfeggio: "सोल्फेजियो फ्रीक्वेंसी",
      solfeggioDesc: "कल्याण के लिए प्राचीन उपचार आवृत्तियां",
      soundBath: "साउंड बाथ",
      soundBathDesc: "इमर्सिव हीलिंग साउंड अनुभव",
      stressRelief: "तनाव राहत",
      stressReliefDesc: "निर्देशित विश्राम और माइंडफुलनेस थेरेपी सत्र",
      painManagement: "दर्द प्रबंधन",
      painManagementDesc: "मांसपेशियों के तनाव और पुराने दर्द से राहत के लिए लक्षित थेरेपी",
      startSession: "सत्र शुरू करें",
      duration: "अवधि",
      price: "मूल्य",
      category: "श्रेणी",
    },
    common: {
      loading: "लोड हो रहा है...",
      error: "त्रुटि",
      success: "सफलता",
      back: "वापस",
      next: "अगला",
      save: "सहेजें",
      cancel: "रद्द करें",
      confirm: "पुष्टि करें",
      close: "बंद करें",
      startSession: "सत्र शुरू करें",
      viewDetails: "विवरण देखें",
      recommended: "अनुशंसित",
    },
    wallet: {
      title: "वॉलेट",
      addMoney: "पैसे जोड़ें",
      transactions: "लेनदेन",
      recentTransactions: "हाल के लेनदेन",
      noTransactions: "अभी तक कोई लेनदेन नहीं",
    },
    narration: {
      welcomeInstruction: "आपके थेरेपी डैशबोर्ड में आपका स्वागत है। आप त्वरित कार्रवाई कार्ड का उपयोग करके नेविगेट कर सकते हैं या नीचे एक थेरेपी चुन सकते हैं।",
      dashboardLoaded: "डैशबोर्ड सफलतापूर्वक लोड हो गया। आपके पास सभी थेरेपी विकल्पों तक पहुंच है।",
      clickToSelect: "इस विकल्प को चुनने के लिए क्लिक करें",
      hoverForDetails: "अधिक विवरण सुनने के लिए कार्ड पर होवर करें",
      navigationInstruction: "वॉलेट, सत्र इतिहास, सहेजी गई योजनाओं या सेटिंग्स तक पहुंचने के लिए शीर्ष पर त्वरित कार्रवाई कार्ड का उपयोग करें।",
      therapyCardInstruction: "थेरेपी कार्ड नीचे प्रदर्शित हैं। सत्र शुरू करने के लिए किसी भी थेरेपी पर क्लिक करें।",
      quickActionsInstruction: "त्वरित कार्रवाई उपलब्ध: वॉलेट, सत्र इतिहास, सहेजी गई योजनाएं, और सेटिंग्स।",
      settingsOpened: "सेटिंग्स डायलॉग खोला गया। आप भाषा बदल सकते हैं, वर्णन सक्षम कर सकते हैं, या थीम बदल सकते हैं।",
      settingsClosed: "सेटिंग्स डायलॉग बंद हो गया। डैशबोर्ड पर वापस जा रहे हैं।",
      languageChanged: "भाषा सफलतापूर्वक बदल दी गई है।",
      themeChanged: "थीम सफलतापूर्वक बदल दी गई है।",
      narrationEnabled: "आवाज वर्णन अब सक्षम है। आपको नेविगेशन और निर्देशों के लिए ऑडियो मार्गदर्शन सुनाई देगा।",
      narrationDisabled: "आवाज वर्णन अक्षम कर दिया गया है।",
      therapySelected: "थेरेपी चुनी गई। सत्र तैयार किया जा रहा है।",
      navigatingTo: "नेविगेट कर रहे हैं",
      returningToDashboard: "मुख्य डैशबोर्ड पर वापस जा रहे हैं।",
    },
  },
};

export const getTranslation = (language: Language): Translations => {
  return translations[language] || translations.en;
};
