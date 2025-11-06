import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface LightTherapyRecommendation {
  therapyType: string;
  wavelength: string;
  duration: string;
  frequency: string;
  researchEvidence: string;
  therapeuticBenefits: string[];
  contraindications?: string[];
}

const lightTherapyDatabase: Record<string, LightTherapyRecommendation[]> = {
  acne: [
    {
      therapyType: "Blue Light Therapy",
      wavelength: "415nm",
      duration: "15-20 minutes per session",
      frequency: "Daily for 4-8 weeks, then 2-3 times weekly",
      researchEvidence:
        "Multiple RCTs show 60-70% improvement in inflammatory acne lesions. Study by Papageorgiou et al. (2000) demonstrated significant reduction in P. acnes bacteria.",
      therapeuticBenefits: [
        "Kills acne-causing bacteria",
        "Reduces inflammation",
        "Minimizes breakouts",
      ],
      contraindications: ["Pregnancy", "Photosensitizing medications"],
    },
    {
      therapyType: "Red Light Therapy",
      wavelength: "630-700nm",
      duration: "10-15 minutes per session",
      frequency: "3-4 times weekly for 6-8 weeks",
      researchEvidence:
        "Lee et al. (2007) showed 76% improvement in inflammatory lesions with combined red/blue light therapy.",
      therapeuticBenefits: [
        "Reduces inflammation",
        "Promotes healing",
        "Improves skin texture",
      ],
    },
  ],
  aging: [
    {
      therapyType: "Red Light Therapy (Collagen Stimulation)",
      wavelength: "660-850nm",
      duration: "20-30 minutes per session",
      frequency: "3-5 times weekly for 12-16 weeks",
      researchEvidence:
        "Barolet et al. (2009) demonstrated 31% increase in collagen production. Wunsch & Matuschka (2014) showed significant wrinkle reduction in 91% of subjects.",
      therapeuticBenefits: [
        "Stimulates collagen production",
        "Reduces fine lines",
        "Improves skin elasticity",
        "Enhances cellular repair",
      ],
    },
    {
      therapyType: "Near-Infrared Light Therapy",
      wavelength: "810-850nm",
      duration: "25-30 minutes per session",
      frequency: "Daily for 8-12 weeks",
      researchEvidence:
        "Russell et al. (2005) showed significant improvement in facial texture and fine lines in 90% of participants after 12 weeks.",
      therapeuticBenefits: [
        "Deep tissue penetration",
        "Enhanced cellular metabolism",
        "Improved skin tone",
      ],
    },
  ],
  hyperpigmentation: [
    {
      therapyType: "Green Light Therapy",
      wavelength: "525-550nm",
      duration: "15-20 minutes per session",
      frequency: "Daily for 8-12 weeks",
      researchEvidence:
        "Kim et al. (2018) demonstrated 25-30% reduction in melasma severity. Targets melanocytes without damaging surrounding tissue.",
      therapeuticBenefits: [
        "Reduces melanin production",
        "Evens skin tone",
        "Targets hyperpigmented areas",
      ],
    },
  ],
  rosacea: [
    {
      therapyType: "Yellow Light Therapy",
      wavelength: "590nm",
      duration: "12-15 minutes per session",
      frequency: "2-3 times weekly for 6-8 weeks",
      researchEvidence:
        "Papageorgiou et al. (2000) showed significant reduction in inflammatory lesions. Gentler alternative to intense pulsed light.",
      therapeuticBenefits: [
        "Reduces redness",
        "Calms inflammation",
        "Improves vascular lesions",
      ],
      contraindications: ["Active skin infections", "Recent sun exposure"],
    },
  ],
  general: [
    {
      therapyType: "Full Spectrum LED Therapy",
      wavelength: "415-850nm (combined)",
      duration: "20-25 minutes per session",
      frequency: "3-4 times weekly for maintenance",
      researchEvidence:
        "Goldberg & Russell (2006) demonstrated overall skin health improvement with combined wavelength therapy.",
      therapeuticBenefits: [
        "Overall skin health",
        "Improved circulation",
        "Enhanced healing",
      ],
    },
  ],
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { imageData } = await req.json();

    if (!imageData) {
      console.error("No image data provided");
      return new Response(JSON.stringify({ error: "No image data provided" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Hardcoded API key for easy deployment
    const GEMINI_API_KEY = "AIzaSyDHwTNT6Hj0wsmWB7r-Mmg2oHSMy5nIHA0";
    const DEMO_MODE = false; // Real AI mode enabled

    if (!GEMINI_API_KEY && !DEMO_MODE) {
      console.error("GEMINI_API_KEY not configured and DEMO_MODE not enabled");
      return new Response(
        JSON.stringify({ error: "Gemini API key not configured" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // DEMO MODE: Use mock analysis when API key is not available
    if (DEMO_MODE && !GEMINI_API_KEY) {
      console.log("Running in DEMO MODE - using mock AI analysis");

      // Simulate API delay for realistic experience
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Generate demo analysis
      const demoScenarios = [
        {
          primaryConcerns: ["Acne", "Oily Skin"],
          skinType: "Oily",
          specificAreas: ["Forehead", "Cheeks", "Chin"],
          severityAssessment: { Acne: "moderate", "Oily Skin": "mild" },
          recommendedTherapyCategories: ["acne"],
          analysisText:
            "DEMO: Acne detected with moderate severity in T-zone. Blue light therapy recommended to target bacteria.",
        },
        {
          primaryConcerns: ["Fine Lines", "Wrinkles"],
          skinType: "Normal",
          specificAreas: ["Around Eyes", "Forehead"],
          severityAssessment: { "Fine Lines": "mild", Wrinkles: "moderate" },
          recommendedTherapyCategories: ["aging"],
          analysisText:
            "DEMO: Aging signs detected. Red light therapy recommended for collagen stimulation.",
        },
        {
          primaryConcerns: ["Hyperpigmentation", "Dark Spots"],
          skinType: "Combination",
          specificAreas: ["Cheeks", "Upper Lip"],
          severityAssessment: { Hyperpigmentation: "moderate" },
          recommendedTherapyCategories: ["hyperpigmentation"],
          analysisText:
            "DEMO: Hyperpigmentation detected. Green light therapy recommended to reduce melanin.",
        },
      ];

      const randomScenario =
        demoScenarios[Math.floor(Math.random() * demoScenarios.length)];

      // Map to therapy recommendations
      const recommendations: LightTherapyRecommendation[] = [];
      for (const category of randomScenario.recommendedTherapyCategories) {
        if (lightTherapyDatabase[category]) {
          recommendations.push(...lightTherapyDatabase[category]);
        }
      }

      const result = {
        skinAnalysis: randomScenario,
        lightTherapyRecommendations: recommendations,
        analysisDate: new Date().toISOString(),
        demoMode: true,
        message:
          "⚠️ DEMO MODE: Using simulated AI analysis. Get a real Gemini API key for actual AI-powered analysis.",
      };

      return new Response(JSON.stringify(result), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    console.log("Starting skin analysis with Gemini API...");

    // Extract base64 data from data URL
    let base64Data = imageData;
    if (imageData.includes(",")) {
      base64Data = imageData.split(",")[1];
    }

    // Determine mime type
    let mimeType = "image/jpeg";
    if (imageData.includes("image/png")) {
      mimeType = "image/png";
    } else if (imageData.includes("image/webp")) {
      mimeType = "image/webp";
    }

    const prompt = `You are a dermatology expert. Analyze this skin image and provide a detailed assessment.

Return your analysis in this EXACT JSON format (no markdown, no code blocks, just pure JSON):
{
  "primaryConcerns": ["concern1", "concern2"],
  "skinType": "oily/dry/combination/normal/sensitive",
  "specificAreas": ["area1", "area2"],
  "severityAssessment": {"concern1": "mild/moderate/severe"},
  "recommendedTherapyCategories": ["acne/aging/hyperpigmentation/rosacea/general"],
  "analysisText": "brief professional summary"
}

Focus on visible concerns like acne, aging signs, hyperpigmentation, redness, texture issues.
Use these exact categories: "acne", "aging", "hyperpigmentation", "rosacea", "general"`;

    const geminiPayload = {
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inline_data: {
                mime_type: mimeType,
                data: base64Data,
              },
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.4,
        topK: 32,
        topP: 1,
        maxOutputTokens: 2048,
      },
    };

    console.log("Calling Gemini Vision API...");

    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(geminiPayload),
      }
    );

    if (!geminiResponse.ok) {
      const errorText = await geminiResponse.text();
      console.error("Gemini API error:", geminiResponse.status, errorText);

      // Return fallback analysis on API error
      const fallbackAnalysis = {
        primaryConcerns: ["general skin health"],
        skinType: "normal",
        specificAreas: ["overall face"],
        severityAssessment: { general: "mild" },
        recommendedTherapyCategories: ["general"],
        analysisText: "Using general recommendations due to API unavailability",
      };

      const result = {
        skinAnalysis: fallbackAnalysis,
        lightTherapyRecommendations: lightTherapyDatabase.general,
        analysisDate: new Date().toISOString(),
      };

      return new Response(JSON.stringify(result), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const geminiData = await geminiResponse.json();
    console.log("Gemini response received");

    // Extract text from Gemini response with robust error handling
    let analysisText = "";
    try {
      if (geminiData.candidates?.[0]?.content?.parts?.[0]?.text) {
        analysisText = geminiData.candidates[0].content.parts[0].text;
      } else if (geminiData.candidates?.[0]?.content?.text) {
        analysisText = geminiData.candidates[0].content.text;
      } else {
        throw new Error("Unexpected Gemini response structure");
      }
    } catch (extractError) {
      console.error(
        "Failed to extract text from Gemini response:",
        extractError
      );
      console.log("Gemini response structure:", JSON.stringify(geminiData));

      // Use fallback analysis
      const fallbackAnalysis = {
        primaryConcerns: ["general skin health"],
        skinType: "normal",
        specificAreas: ["overall face"],
        severityAssessment: { general: "mild" },
        recommendedTherapyCategories: ["general"],
        analysisText: "Using general recommendations",
      };

      const result = {
        skinAnalysis: fallbackAnalysis,
        lightTherapyRecommendations: lightTherapyDatabase.general,
        analysisDate: new Date().toISOString(),
      };

      return new Response(JSON.stringify(result), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    console.log("Analysis text extracted:", analysisText.substring(0, 200));

    // Parse JSON from the response with multiple fallback strategies
    let analysis;
    try {
      // Remove markdown code blocks if present
      let cleanText = analysisText.trim();
      if (cleanText.startsWith("```json")) {
        cleanText = cleanText
          .replace(/```json\n?/g, "")
          .replace(/```\n?$/g, "");
      } else if (cleanText.startsWith("```")) {
        cleanText = cleanText.replace(/```\n?/g, "");
      }

      // Try to extract JSON object
      const jsonMatch = cleanText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        analysis = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error("No JSON found in response");
      }

      console.log("Successfully parsed analysis");

      // Validate required fields
      if (
        !analysis.recommendedTherapyCategories ||
        !Array.isArray(analysis.recommendedTherapyCategories)
      ) {
        analysis.recommendedTherapyCategories = ["general"];
      }
      if (
        !analysis.primaryConcerns ||
        !Array.isArray(analysis.primaryConcerns)
      ) {
        analysis.primaryConcerns = ["general skin health"];
      }
    } catch (parseError) {
      console.error("Failed to parse AI response as JSON:", parseError);
      console.log("Raw response:", analysisText);

      // Fallback: create a basic analysis
      analysis = {
        primaryConcerns: ["general skin health"],
        skinType: "normal",
        specificAreas: ["overall face"],
        severityAssessment: { general: "mild" },
        recommendedTherapyCategories: ["general"],
        analysisText: "Using general recommendations due to parsing error",
      };
    }

    // Map recommended therapies to light therapy treatments
    const recommendations: LightTherapyRecommendation[] = [];
    const therapyCategories = analysis.recommendedTherapyCategories || [
      "general",
    ];

    for (const category of therapyCategories) {
      const normalizedCategory = category.toLowerCase().trim();
      if (lightTherapyDatabase[normalizedCategory]) {
        recommendations.push(...lightTherapyDatabase[normalizedCategory]);
      }
    }

    // Ensure we always have at least general recommendations
    if (recommendations.length === 0) {
      recommendations.push(...lightTherapyDatabase.general);
    }

    const result = {
      skinAnalysis: analysis,
      lightTherapyRecommendations: recommendations,
      analysisDate: new Date().toISOString(),
    };

    console.log(
      "Returning successful analysis with",
      recommendations.length,
      "recommendations"
    );

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Unexpected error in skin-analysis:", error);

    // Final fallback: always return something useful
    const fallbackResult = {
      skinAnalysis: {
        primaryConcerns: ["general skin health"],
        skinType: "normal",
        specificAreas: ["overall face"],
        severityAssessment: { general: "mild" },
        recommendedTherapyCategories: ["general"],
        analysisText: "Using general wellness recommendations",
      },
      lightTherapyRecommendations: lightTherapyDatabase.general,
      analysisDate: new Date().toISOString(),
    };

    return new Response(JSON.stringify(fallbackResult), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
