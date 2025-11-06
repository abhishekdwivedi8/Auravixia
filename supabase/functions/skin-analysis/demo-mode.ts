// Demo Mode - Mock AI Analysis for Testing Without API Key

export interface DemoAnalysisResult {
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
}

// Simulate AI analysis based on random selection
export function generateDemoAnalysis(): DemoAnalysisResult['skinAnalysis'] {
  const scenarios = [
    {
      primaryConcerns: ["Acne", "Oily Skin"],
      skinType: "Oily",
      specificAreas: ["Forehead", "Cheeks", "Chin"],
      severityAssessment: { "Acne": "moderate", "Oily Skin": "mild" },
      recommendedTherapyCategories: ["acne"],
      analysisText: "Demo Analysis: The image shows signs of acne with moderate severity, particularly in the T-zone area. Oily skin type detected with visible pores. Blue light therapy is recommended to target acne-causing bacteria, combined with red light for inflammation reduction."
    },
    {
      primaryConcerns: ["Fine Lines", "Wrinkles", "Loss of Elasticity"],
      skinType: "Normal",
      specificAreas: ["Around Eyes", "Forehead", "Nasolabial Folds"],
      severityAssessment: { "Fine Lines": "mild", "Wrinkles": "moderate" },
      recommendedTherapyCategories: ["aging"],
      analysisText: "Demo Analysis: Visible signs of aging detected including fine lines around the eyes and forehead wrinkles. Normal skin type with some loss of elasticity. Red light therapy at 660-850nm is recommended to stimulate collagen production and improve skin texture."
    },
    {
      primaryConcerns: ["Hyperpigmentation", "Dark Spots", "Uneven Tone"],
      skinType: "Combination",
      specificAreas: ["Cheeks", "Upper Lip", "Forehead"],
      severityAssessment: { "Hyperpigmentation": "moderate", "Dark Spots": "mild" },
      recommendedTherapyCategories: ["hyperpigmentation"],
      analysisText: "Demo Analysis: Hyperpigmentation detected with uneven skin tone, particularly on the cheeks and upper lip area. Combination skin type observed. Green light therapy at 525-550nm is recommended to reduce melanin production and even out skin tone."
    },
    {
      primaryConcerns: ["Redness", "Visible Blood Vessels", "Sensitivity"],
      skinType: "Sensitive",
      specificAreas: ["Cheeks", "Nose", "Chin"],
      severityAssessment: { "Redness": "moderate", "Sensitivity": "mild" },
      recommendedTherapyCategories: ["rosacea"],
      analysisText: "Demo Analysis: Facial redness and visible blood vessels detected, consistent with rosacea or sensitive skin. Yellow light therapy at 590nm is recommended to reduce inflammation and calm the skin. Gentle treatment approach advised."
    },
    {
      primaryConcerns: ["General Skin Health", "Dullness"],
      skinType: "Normal",
      specificAreas: ["Overall Face"],
      severityAssessment: { "Dullness": "mild" },
      recommendedTherapyCategories: ["general"],
      analysisText: "Demo Analysis: Overall healthy skin detected with minor dullness. Normal skin type with good texture. Full spectrum LED therapy is recommended for general skin health improvement, enhanced circulation, and maintaining skin vitality."
    }
  ];

  // Randomly select a scenario for variety
  const randomIndex = Math.floor(Math.random() * scenarios.length);
  return scenarios[randomIndex];
}

// Add delay to simulate API call
export async function simulateApiDelay(ms: number = 3000): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
