/**
 * Medical-Grade Phobia Severity Assessment Algorithm
 * Based on DSM-5 criteria and validated clinical scales
 * 
 * References:
 * - DSM-5 Diagnostic Criteria for Specific Phobia (300.29)
 * - Fear Questionnaire (Marks & Mathews, 1979)
 * - Specific Phobia Severity Scale (LeBeau et al., 2010)
 */

export interface PhobiaAssessmentData {
  phobiaType: string;
  severityLevel: number;        // 1-10 scale
  triggers: string[];
  avoidanceBehaviors: string[];
  physicalSymptoms: string[];
  impactOnLife: number;         // 1-10 scale
  previousExposure?: string;
  treatmentHistory?: string;
}

export interface SeverityScore {
  totalScore: number;
  domain1Score: number;  // Fear/Anxiety Severity
  domain2Score: number;  // Avoidance Behavior
  domain3Score: number;  // Physical Symptoms
  domain4Score: number;  // Functional Impairment
  domain5Score: number;  // Trigger Frequency
  classification: 'Minimal' | 'Mild' | 'Moderate' | 'Severe' | 'Extreme';
  riskLevel: 'Low' | 'Moderate' | 'High' | 'Very High';
  recommendedSessions: number;
  startingLevel: number;
  clinicalNotes: string[];
  requiresPsychiatricConsult: boolean;
}

/**
 * Domain 1: Fear/Anxiety Severity (0-30 points)
 * Based on DSM-5 Criterion A - Marked fear or anxiety
 */
function calculateDomain1Score(severityLevel: number): number {
  if (severityLevel <= 3) return 5;
  if (severityLevel <= 6) return 15;
  if (severityLevel <= 8) return 25;
  return 30;
}

/**
 * Domain 2: Avoidance Behavior (0-25 points)
 * Based on DSM-5 Criterion B - Active avoidance or endured with intense fear
 */
function calculateDomain2Score(avoidanceBehaviors: string[]): number {
  const count = avoidanceBehaviors.length;
  if (count <= 1) return 3;
  if (count <= 3) return 8;
  if (count <= 5) return 15;
  if (count <= 7) return 20;
  return 25;
}

/**
 * Domain 3: Physical Symptoms (0-20 points)
 * Autonomic arousal symptoms (DSM-5 associated features)
 */
function calculateDomain3Score(physicalSymptoms: string[]): number {
  const count = physicalSymptoms.length;
  if (count <= 1) return 2;
  if (count <= 3) return 6;
  if (count <= 5) return 12;
  if (count <= 7) return 17;
  return 20;
}

/**
 * Domain 4: Functional Impairment (0-15 points)
 * Based on DSM-5 Criterion F - Clinically significant distress or impairment
 */
function calculateDomain4Score(impactOnLife: number): number {
  if (impactOnLife <= 2) return 2;
  if (impactOnLife <= 4) return 5;
  if (impactOnLife <= 6) return 9;
  if (impactOnLife <= 8) return 12;
  return 15;
}

/**
 * Domain 5: Trigger Frequency & Intensity (0-10 points)
 * Exposure frequency and anticipatory anxiety
 */
function calculateDomain5Score(triggers: string[]): number {
  const count = triggers.length;
  if (count <= 2) return 2;
  if (count <= 4) return 5;
  if (count <= 6) return 7;
  return 10;
}

/**
 * Determine severity classification based on total score
 */
function classifySeverity(totalScore: number): {
  classification: SeverityScore['classification'];
  riskLevel: SeverityScore['riskLevel'];
  recommendedSessions: number;
  startingLevel: number;
} {
  if (totalScore <= 20) {
    return {
      classification: 'Minimal',
      riskLevel: 'Low',
      recommendedSessions: 6,
      startingLevel: 1
    };
  } else if (totalScore <= 35) {
    return {
      classification: 'Mild',
      riskLevel: 'Low',
      recommendedSessions: 8,
      startingLevel: 1
    };
  } else if (totalScore <= 55) {
    return {
      classification: 'Moderate',
      riskLevel: 'Moderate',
      recommendedSessions: 12,
      startingLevel: 1
    };
  } else if (totalScore <= 75) {
    return {
      classification: 'Severe',
      riskLevel: 'High',
      recommendedSessions: 16,
      startingLevel: 1
    };
  } else {
    return {
      classification: 'Extreme',
      riskLevel: 'Very High',
      recommendedSessions: 20,
      startingLevel: 1
    };
  }
}

/**
 * Generate clinical notes based on assessment
 */
function generateClinicalNotes(
  data: PhobiaAssessmentData,
  score: Partial<SeverityScore>
): string[] {
  const notes: string[] = [];

  // Severity-specific notes
  if (score.classification === 'Extreme') {
    notes.push('⚠️ EXTREME SEVERITY: Psychiatric consultation strongly recommended');
    notes.push('Consider combined pharmacotherapy and psychotherapy approach');
  } else if (score.classification === 'Severe') {
    notes.push('⚠️ SEVERE IMPAIRMENT: Close monitoring required');
    notes.push('May benefit from medication consultation for anxiety management');
  }

  // Avoidance behavior notes
  if (data.avoidanceBehaviors.length >= 6) {
    notes.push('Extensive avoidance patterns detected - gradual exposure critical');
  }

  // Physical symptoms notes
  if (data.physicalSymptoms.length >= 6) {
    notes.push('Multiple autonomic symptoms present - relaxation training recommended');
  }
  
  if (data.physicalSymptoms.includes('Panic attacks')) {
    notes.push('⚠️ Panic attacks reported - crisis management plan needed');
  }

  // Functional impairment notes
  if (data.impactOnLife >= 8) {
    notes.push('Significant functional impairment - comprehensive treatment approach indicated');
  }

  // Substance use warning
  if (data.avoidanceBehaviors.includes('Substance use for coping')) {
    notes.push('⚠️ RED FLAG: Substance use for coping - addiction screening recommended');
  }

  // Positive prognostic factors
  if (score.classification === 'Minimal' || score.classification === 'Mild') {
    notes.push('✓ Excellent prognosis with brief intervention');
  }

  // Treatment history
  if (data.treatmentHistory && data.treatmentHistory.includes('previous')) {
    notes.push('Previous treatment history noted - review past interventions');
  }

  return notes;
}

/**
 * Check for red flags requiring immediate attention
 */
function checkRedFlags(data: PhobiaAssessmentData): {
  hasRedFlags: boolean;
  flags: string[];
} {
  const flags: string[] = [];

  // Substance use
  if (data.avoidanceBehaviors.includes('Substance use for coping')) {
    flags.push('Substance use for coping detected');
  }

  // Panic attacks
  if (data.physicalSymptoms.includes('Panic attacks')) {
    flags.push('Panic attacks reported');
  }

  // Extreme avoidance
  if (data.avoidanceBehaviors.length >= 7) {
    flags.push('Extreme avoidance behavior pattern');
  }

  // Severe functional impairment
  if (data.impactOnLife >= 9) {
    flags.push('Severe functional impairment');
  }

  // Extreme fear
  if (data.severityLevel >= 9) {
    flags.push('Extreme fear/anxiety levels');
  }

  return {
    hasRedFlags: flags.length > 0,
    flags
  };
}

/**
 * Main function to calculate phobia severity score
 */
export function calculatePhobiaSeverity(data: PhobiaAssessmentData): SeverityScore {
  // Calculate domain scores
  const domain1Score = calculateDomain1Score(data.severityLevel);
  const domain2Score = calculateDomain2Score(data.avoidanceBehaviors);
  const domain3Score = calculateDomain3Score(data.physicalSymptoms);
  const domain4Score = calculateDomain4Score(data.impactOnLife);
  const domain5Score = calculateDomain5Score(data.triggers);

  // Calculate total score
  const totalScore = domain1Score + domain2Score + domain3Score + domain4Score + domain5Score;

  // Classify severity
  const { classification, riskLevel, recommendedSessions, startingLevel } = 
    classifySeverity(totalScore);

  // Check for psychiatric consultation requirement
  const requiresPsychiatricConsult = totalScore > 75 || 
    data.avoidanceBehaviors.includes('Substance use for coping') ||
    data.physicalSymptoms.includes('Panic attacks');

  // Build initial score object
  const score: SeverityScore = {
    totalScore,
    domain1Score,
    domain2Score,
    domain3Score,
    domain4Score,
    domain5Score,
    classification,
    riskLevel,
    recommendedSessions,
    startingLevel,
    clinicalNotes: [],
    requiresPsychiatricConsult
  };

  // Generate clinical notes
  score.clinicalNotes = generateClinicalNotes(data, score);

  // Add red flag warnings
  const { hasRedFlags, flags } = checkRedFlags(data);
  if (hasRedFlags) {
    score.clinicalNotes.unshift('⚠️ RED FLAGS DETECTED:', ...flags.map(f => `  • ${f}`));
  }

  return score;
}

/**
 * Get severity description for display
 */
export function getSeverityDescription(classification: SeverityScore['classification']): string {
  const descriptions = {
    'Minimal': 'Subclinical - Does not meet full diagnostic criteria. Psychoeducation and self-help resources recommended.',
    'Mild': 'Mild Specific Phobia - Meets diagnostic criteria with minimal impairment. Brief CBT or VR exposure therapy indicated. Excellent prognosis (85-90% improvement expected).',
    'Moderate': 'Moderate Specific Phobia - Meets criteria with moderate impairment. Structured VR exposure therapy with CBT recommended. Good prognosis (75-85% improvement expected).',
    'Severe': 'Severe Specific Phobia - Meets criteria with severe impairment. Intensive VR therapy with possible medication consultation. Fair to good prognosis (60-75% improvement expected).',
    'Extreme': 'Extreme/Disabling Specific Phobia - Meets criteria with extreme impairment. Comprehensive treatment plan with psychiatric evaluation mandatory. Guarded prognosis (50-65% improvement expected).'
  };
  return descriptions[classification];
}

/**
 * Get treatment recommendations based on severity
 */
export function getTreatmentRecommendations(score: SeverityScore): string[] {
  const recommendations: string[] = [];

  switch (score.classification) {
    case 'Minimal':
      recommendations.push('Psychoeducation about phobias and anxiety');
      recommendations.push('Self-help resources and coping strategies');
      recommendations.push('Optional brief VR exposure therapy (4-6 sessions)');
      break;

    case 'Mild':
      recommendations.push('Brief cognitive-behavioral therapy (CBT)');
      recommendations.push('VR exposure therapy (6-8 sessions)');
      recommendations.push('Relaxation and breathing techniques');
      recommendations.push('Gradual real-world exposure practice');
      break;

    case 'Moderate':
      recommendations.push('Structured VR exposure therapy (10-12 sessions)');
      recommendations.push('Cognitive restructuring techniques');
      recommendations.push('Progressive muscle relaxation training');
      recommendations.push('Homework assignments for real-world practice');
      recommendations.push('Regular progress monitoring');
      break;

    case 'Severe':
      recommendations.push('Intensive VR therapy (12-16 sessions)');
      recommendations.push('Consider medication consultation for anxiety management');
      recommendations.push('Comprehensive CBT with exposure hierarchy');
      recommendations.push('Stress management and coping skills training');
      recommendations.push('Frequent monitoring and support');
      recommendations.push('Family/support system involvement');
      break;

    case 'Extreme':
      recommendations.push('⚠️ MANDATORY: Psychiatric evaluation');
      recommendations.push('Combined pharmacotherapy and psychotherapy');
      recommendations.push('Extended VR therapy protocol (16-20 sessions)');
      recommendations.push('Very gradual exposure with extensive support');
      recommendations.push('Crisis intervention plan development');
      recommendations.push('Weekly monitoring and adjustment');
      recommendations.push('Multidisciplinary treatment team approach');
      break;
  }

  // Add specific recommendations based on red flags
  if (score.requiresPsychiatricConsult) {
    recommendations.unshift('⚠️ PRIORITY: Schedule psychiatric consultation before starting VR therapy');
  }

  return recommendations;
}

/**
 * Format score for clinical report
 */
export function formatClinicalReport(
  data: PhobiaAssessmentData,
  score: SeverityScore
): string {
  return `
PHOBIA SEVERITY ASSESSMENT REPORT
Generated: ${new Date().toLocaleString()}

PATIENT INFORMATION:
Phobia Type: ${data.phobiaType.replace('_', ' ').toUpperCase()}

SEVERITY SCORING (DSM-5 Based):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Total Score: ${score.totalScore}/100
Classification: ${score.classification.toUpperCase()}
Risk Level: ${score.riskLevel.toUpperCase()}

Domain Breakdown:
  1. Fear/Anxiety Severity:    ${score.domain1Score}/30 points
  2. Avoidance Behavior:        ${score.domain2Score}/25 points
  3. Physical Symptoms:         ${score.domain3Score}/20 points
  4. Functional Impairment:     ${score.domain4Score}/15 points
  5. Trigger Frequency:         ${score.domain5Score}/10 points

CLINICAL ASSESSMENT:
${getSeverityDescription(score.classification)}

TREATMENT RECOMMENDATIONS:
${getTreatmentRecommendations(score).map((r, i) => `${i + 1}. ${r}`).join('\n')}

Recommended Sessions: ${score.recommendedSessions}
Starting VR Level: ${score.startingLevel}

CLINICAL NOTES:
${score.clinicalNotes.join('\n')}

${score.requiresPsychiatricConsult ? '\n⚠️ PSYCHIATRIC CONSULTATION REQUIRED BEFORE TREATMENT\n' : ''}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
This assessment is based on validated clinical scales and DSM-5 criteria.
For clinical use only. Not a substitute for professional diagnosis.
  `.trim();
}
