// Mock Skin Analysis - Local Fallback
// This provides demo analysis when Supabase Edge Function is not available

interface SkinAnalysisResult {
  skinAnalysis: {
    primaryConcerns: string[];
    skinType: string;
    specificAreas: string[];
    severityAssessment: Record<string, string>;
    recommendedTherapyCategories: string[];
    analysisText: string;
  };
  lightTherapyRecommendations: any[];
  analysisDate: string;
  demoMode: boolean;
  message: string;
}

const demoScenarios = [
  {
    primaryConcerns: ["Acne", "Oily Skin"],
    skinType: "Oily",
    specificAreas: ["Forehead", "Cheeks", "Chin"],
    severityAssessment: { "Acne": "moderate", "Oily Skin": "mild" },
    recommendedTherapyCategories: ["acne"],
    analysisText: "DEMO: Acne detected with moderate severity, particularly in the T-zone area. Oily skin type with visible pores. Blue light therapy recommended to target acne-causing bacteria."
  },
  {
    primaryConcerns: ["Fine Lines", "Wrinkles", "Loss of Elasticity"],
    skinType: "Normal",
    specificAreas: ["Around Eyes", "Forehead", "Nasolabial Folds"],
    severityAssessment: { "Fine Lines": "mild", "Wrinkles": "moderate" },
    recommendedTherapyCategories: ["aging"],
    analysisText: "DEMO: Visible signs of aging including fine lines around eyes and forehead wrinkles. Red light therapy recommended to stimulate collagen production."
  },
  {
    primaryConcerns: ["Hyperpigmentation", "Dark Spots", "Uneven Tone"],
    skinType: "Combination",
    specificAreas: ["Cheeks", "Upper Lip", "Forehead"],
    severityAssessment: { "Hyperpigmentation": "moderate", "Dark Spots": "mild" },
    recommendedTherapyCategories: ["hyperpigmentation"],
    analysisText: "DEMO: Hyperpigmentation detected with uneven skin tone. Green light therapy recommended to reduce melanin production."
  },
  {
    primaryConcerns: ["Redness", "Visible Blood Vessels", "Sensitivity"],
    skinType: "Sensitive",
    specificAreas: ["Cheeks", "Nose", "Chin"],
    severityAssessment: { "Redness": "moderate", "Sensitivity": "mild" },
    recommendedTherapyCategories: ["rosacea"],
    analysisText: "DEMO: Facial redness and visible blood vessels detected. Yellow light therapy recommended to reduce inflammation."
  },
  {
    primaryConcerns: ["General Skin Health", "Dullness"],
    skinType: "Normal",
    specificAreas: ["Overall Face"],
    severityAssessment: { "Dullness": "mild" },
    recommendedTherapyCategories: ["general"],
    analysisText: "DEMO: Overall healthy skin with minor dullness. Full spectrum LED therapy recommended for general skin health."
  }
];

const lightTherapyDatabase: Record<string, any[]> = {
  acne: [
    {
      therapyType: "Blue Light Therapy",
      wavelength: "415nm",
      duration: "15-20 minutes per session",
      frequency: "Daily for 4-8 weeks, then 2-3 times weekly",
      researchEvidence: "Multiple RCTs show 60-70% improvement in inflammatory acne lesions.",
      therapeuticBenefits: ["Kills acne-causing bacteria", "Reduces inflammation", "Minimizes breakouts"],
      contraindications: ["Pregnancy", "Photosensitizing medications"]
    }
  ],
  aging: [
    {
      therapyType: "Red Light Therapy (Collagen Stimulation)",
      wavelength: "660-850nm",
      duration: "20-30 minutes per session",
      frequency: "3-5 times weekly for 12-16 weeks",
      researchEvidence: "Barolet et al. (2009) demonstrated 31% increase in collagen production.",
      therapeuticBenefits: ["Stimulates collagen production", "Reduces fine lines", "Improves skin elasticity"],
    }
  ],
  hyperpigmentation: [
    {
      therapyType: "Green Light Therapy",
      wavelength: "525-550nm",
      duration: "15-20 minutes per session",
      frequency: "Daily for 8-12 weeks",
      researchEvidence: "Kim et al. (2018) demonstrated 25-30% reduction in melasma severity.",
      therapeuticBenefits: ["Reduces melanin production", "Evens skin tone", "Targets hyperpigmented areas"],
    }
  ],
  rosacea: [
    {
      therapyType: "Yellow Light Therapy",
      wavelength: "590nm",
      duration: "12-15 minutes per session",
      frequency: "2-3 times weekly for 6-8 weeks",
      researchEvidence: "Papageorgiou et al. (2000) showed significant reduction in inflammatory lesions.",
      therapeuticBenefits: ["Reduces redness", "Calms inflammation", "Improves vascular lesions"],
      contraindications: ["Active skin infections", "Recent sun exposure"]
    }
  ],
  general: [
    {
      therapyType: "Full Spectrum LED Therapy",
      wavelength: "415-850nm (combined)",
      duration: "20-25 minutes per session",
      frequency: "3-4 times weekly for maintenance",
      researchEvidence: "Goldberg & Russell (2006) demonstrated overall skin health improvement.",
      therapeuticBenefits: ["Overall skin health", "Improved circulation", "Enhanced healing"],
    }
  ]
};

export async function mockSkinAnalysis(): Promise<SkinAnalysisResult> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Randomly select a scenario
  const randomScenario = demoScenarios[Math.floor(Math.random() * demoScenarios.length)];
  
  // Map to therapy recommendations
  const recommendations: any[] = [];
  for (const category of randomScenario.recommendedTherapyCategories) {
    if (lightTherapyDatabase[category]) {
      recommendations.push(...lightTherapyDatabase[category]);
    }
  }
  
  // Ensure we have at least general recommendations
  if (recommendations.length === 0) {
    recommendations.push(...lightTherapyDatabase.general);
  }
  
  return {
    skinAnalysis: randomScenario,
    lightTherapyRecommendations: recommendations,
    analysisDate: new Date().toISOString(),
    demoMode: true,
    message: "⚠️ LOCAL DEMO MODE: Using simulated analysis. Deploy Supabase Edge Function for real AI."
  };
}
