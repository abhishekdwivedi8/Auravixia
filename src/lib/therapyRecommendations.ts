interface IntakeData {
  medicalConditions: string[];
  primaryConcern: string;
  concernSeverity: number;
  hasSensitivities: boolean;
  recentHealthStatus: boolean;
}

interface TherapyRecommendation {
  id: string;
  name: string;
  reason: string;
  priority: number; // 1 = highest priority
  contraindications?: string[];
  warnings?: string[];
}

interface ContraindicationCheck {
  blocked: boolean;
  warnings: string[];
  message?: string;
}

export const getTherapyRecommendations = (data: IntakeData): TherapyRecommendation[] => {
  const recommendations: TherapyRecommendation[] = [];
  
  // Map primary concerns to therapies based on the logic provided
  switch (data.primaryConcern) {
    case "stress":
      recommendations.push(
        { id: "nature-soundscapes", name: "Sound Therapy", reason: "Effective for stress, anxiety and insomnia", priority: 1 },
        { id: "guided-meditation-audio", name: "Guided VR Relaxation", reason: "Immersive relaxation for anxiety relief", priority: 2 }
      );
      break;
      
    case "sleep":
      recommendations.push(
        { id: "nature-soundscapes", name: "Sound Therapy", reason: "Proven effective for sleep disorders and fatigue", priority: 1 },
        { id: "light-therapy", name: "Light Therapy (Blue)", reason: "Regulates circadian rhythm and improves sleep", priority: 2 }
      );
      break;
      
    case "skin":
      // Check contraindications for skin concerns
      const hasContraindications = data.medicalConditions.some(condition => 
        ["skin_infection"].includes(condition)
      );
      
      if (!hasContraindications) {
        recommendations.push({
          id: "skin-analysis",
          name: "Light Therapy (Red/Blue/Green)",
          reason: "Targeted phototherapy for skin concerns",
          priority: 1
        });
      }
      break;
      
    case "pain":
      recommendations.push(
        { id: "nature-soundscapes", name: "Sound Therapy", reason: "Natural pain management through sound healing", priority: 1 },
        { id: "light-therapy", name: "LED Red Light Therapy", reason: "Proven effective for muscle tension and pain relief", priority: 2 }
      );
      break;
      
    case "wellness":
      recommendations.push(
        { id: "binaural_beats", name: "Binaural Beats", reason: "Brainwave synchronization for deep relaxation", priority: 1 },
        { id: "brainwave", name: "Brainwave Entrainment", reason: "Activate your superbrain with specialized frequencies", priority: 2 },
        { id: "guided_imagery_music", name: "Guided Imagery & Music", reason: "Therapeutic music with guided visualization", priority: 3 },
        { id: "guided_meditation", name: "Guided Meditation", reason: "Deep relaxation through mindfulness practice", priority: 4 },
        { id: "mantra", name: "Mantra Meditation", reason: "Sacred sound vibrations for mental clarity", priority: 5 },
        { id: "rhythm_stabilizer", name: "Rhythm Stabilizer", reason: "Stabilizing rhythmic patterns for balance", priority: 6 },
        { id: "solfeggio", name: "Solfeggio Frequencies", reason: "Ancient healing frequencies for wellness", priority: 7 },
        { id: "sound_bath", name: "Sound Bath", reason: "Immersive healing sound experience", priority: 8 }
      );
      break;
      
    case "phobia":
      recommendations.push({
        id: "phobia-therapy",
        name: "VR Phobia Assessment",
        reason: "Specialized assessment and treatment for phobias",
        priority: 1
      });
      break;
  }
  
  return recommendations.sort((a, b) => a.priority - b.priority);
};

export const checkContraindications = (data: IntakeData): ContraindicationCheck => {
  const warnings: string[] = [];
  let blocked = false;
  let message = "";
  
  // Check for epilepsy/seizures - blocks Light Therapy & VR
  if (data.medicalConditions.includes("epilepsy")) {
    warnings.push("Light Therapy and VR modules are contraindicated due to epilepsy/seizure history");
    blocked = true;
  }
  
  // Check for light sensitivity - blocks Light Therapy
  if (data.hasSensitivities) {
    warnings.push("Light Therapy may be contraindicated due to reported sensitivities");
    warnings.push("Sound Therapy may be contraindicated due to reported sensitivities");
    warnings.push("VR modules may be contraindicated due to reported sensitivities");
  }
  
  // Check for recent surgery/illness - show caution warning
  if (data.recentHealthStatus) {
    warnings.push("CAUTION: Recent surgery/illness detected. Please consult your healthcare provider before beginning any therapy");
  }
  
  // Check for pacemaker/ICD
  if (data.medicalConditions.includes("pacemaker")) {
    warnings.push("CAUTION: Pacemaker/ICD detected. Some electromagnetic therapies may require medical clearance");
  }
  
  // Check for pregnancy
  if (data.medicalConditions.includes("pregnancy")) {
    warnings.push("CAUTION: Pregnancy detected. Some therapies may require obstetric clearance");
  }
  
  // Check for active skin infection
  if (data.medicalConditions.includes("skin_infection")) {
    warnings.push("Light therapy to face is contraindicated due to active skin infection");
  }
  
  if (warnings.length > 0) {
    message = blocked 
      ? "Some therapies are not available due to medical contraindications"
      : "Please review the following precautions before proceeding";
  }
  
  return { blocked, warnings, message };
};

export const getFilteredTherapies = (data: IntakeData, allTherapies: any[]) => {
  const contraindications = checkContraindications(data);
  
  return allTherapies.filter(therapy => {
    // Block light therapy for epilepsy
    if (data.medicalConditions.includes("epilepsy") && 
        (therapy.id.includes("light") || therapy.id === "skin-analysis")) {
      return false;
    }
    
    // Block VR for epilepsy  
    if (data.medicalConditions.includes("epilepsy") && 
        (therapy.id.includes("vr") || therapy.id === "phobia-therapy")) {
      return false;
    }
    
    // Block face light therapy for skin infection
    if (data.medicalConditions.includes("skin_infection") && 
        therapy.id === "skin-analysis") {
      return false;
    }
    
    // Block therapies based on sensitivities
    if (data.hasSensitivities) {
      if (therapy.id.includes("light") || therapy.id === "skin-analysis") return false;
      if (therapy.category === "Sound Therapy") return false;
      if (therapy.id.includes("vr") || therapy.id === "phobia-therapy") return false;
    }
    
    return true;
  });
};