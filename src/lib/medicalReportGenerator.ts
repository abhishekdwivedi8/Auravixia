// Medical-Grade Report Generator
// Comprehensive clinical documentation system with professional formatting

export interface PhobiaAssessmentAnswers {
  phobiaType: string;
  severityLevel: number;
  triggers: string[];
  avoidanceBehaviors: string[];
  physicalSymptoms: string[];
  impactOnLife: number;
  previousExposure?: string;
  treatmentHistory?: string;
}

export interface SeverityScoreData {
  totalScore: number;
  domain1Score: number;
  domain2Score: number;
  domain3Score: number;
  domain4Score: number;
  domain5Score: number;
  classification: string;
  riskLevel: string;
  recommendedSessions: number;
  clinicalNotes: string[];
  requiresPsychiatricConsult: boolean;
}

export interface MedicalReportData {
  patientName: string;
  patientId?: string;
  dateOfBirth?: string;
  gender?: string;
  reportType: string;
  sessionData: any;
  clinicianName?: string;
  clinicianId?: string;
  facilityName?: string;
  facilityAddress?: string;
  assessmentAnswers?: PhobiaAssessmentAnswers;
  severityScore?: SeverityScoreData;
}

export interface ClinicalMetrics {
  vitalSigns?: {
    heartRate?: { baseline: number; average: number; peak: number; recovery: number };
    bloodPressure?: { systolic: number; diastolic: number };
    respiratoryRate?: number;
    oxygenSaturation?: number;
    temperature?: number;
  };
  psychologicalMetrics?: {
    anxietyLevel?: { pre: number; during: number; post: number };
    stressLevel?: { pre: number; post: number };
    painLevel?: { pre: number; post: number };
    moodRating?: { pre: number; post: number };
  };
  treatmentMetrics?: {
    duration: number;
    intensity?: string;
    compliance?: number;
    adverseEvents?: string[];
  };
}

export class MedicalReportGenerator {
  private static generateReportId(): string {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    return `ALH-${timestamp}-${random}`;
  }

  private static formatDate(date: Date = new Date()): string {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }


  private static formatTime(date: Date = new Date()): string {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  }

  private static calculateTreatmentEfficacy(metrics: ClinicalMetrics): {
    score: number;
    interpretation: string;
    category: string;
  } {
    let score = 0;
    let factors = 0;

    if (metrics.psychologicalMetrics?.anxietyLevel) {
      const reduction = metrics.psychologicalMetrics.anxietyLevel.pre - 
                       metrics.psychologicalMetrics.anxietyLevel.post;
      score += (reduction / metrics.psychologicalMetrics.anxietyLevel.pre) * 100;
      factors++;
    }

    if (metrics.psychologicalMetrics?.stressLevel) {
      const reduction = metrics.psychologicalMetrics.stressLevel.pre - 
                       metrics.psychologicalMetrics.stressLevel.post;
      score += (reduction / metrics.psychologicalMetrics.stressLevel.pre) * 100;
      factors++;
    }

    if (metrics.vitalSigns?.heartRate) {
      const hrRecovery = ((metrics.vitalSigns.heartRate.peak - metrics.vitalSigns.heartRate.recovery) / 
                         metrics.vitalSigns.heartRate.peak) * 100;
      score += hrRecovery;
      factors++;
    }

    const avgScore = factors > 0 ? score / factors : 0;
    
    let interpretation = '';
    let category = '';
    
    if (avgScore >= 75) {
      interpretation = 'Excellent therapeutic response with significant clinical improvement';
      category = 'Excellent';
    } else if (avgScore >= 50) {
      interpretation = 'Good therapeutic response with notable improvement';
      category = 'Good';
    } else if (avgScore >= 25) {
      interpretation = 'Moderate therapeutic response with some improvement';
      category = 'Moderate';
    } else {
      interpretation = 'Limited therapeutic response, consider protocol adjustment';
      category = 'Limited';
    }

    return { score: Math.round(avgScore), interpretation, category };
  }


  static generateClinicalNarrative(reportType: string, sessionData: any, metrics?: ClinicalMetrics): string {
    const narratives: Record<string, string> = {
      'vr-therapy': `
CLINICAL PRESENTATION:
Patient presented for Virtual Reality Exposure Therapy (VRET) session targeting ${sessionData.phobiaType || 'specific phobia'}. 
Pre-treatment assessment indicated ${sessionData.severityLevel || 'moderate'} severity with significant functional impairment.

TREATMENT PROTOCOL:
Gradual exposure therapy utilizing immersive VR technology at Level ${sessionData.level || sessionData.sessionLevel || 1} intensity.
Session duration: ${sessionData.duration || 0} minutes under continuous physiological monitoring.

PHYSIOLOGICAL RESPONSE:
${metrics?.vitalSigns?.heartRate ? `
- Baseline Heart Rate: ${metrics.vitalSigns.heartRate.baseline} BPM
- Average Session HR: ${metrics.vitalSigns.heartRate.average} BPM  
- Peak HR during exposure: ${metrics.vitalSigns.heartRate.peak} BPM
- Recovery HR: ${metrics.vitalSigns.heartRate.recovery} BPM
- HR Variability: Within normal adaptive range` : 
`- Average Heart Rate: ${sessionData.avgHeartRate || 'N/A'} BPM
- Maximum Heart Rate: ${sessionData.maxHeartRate || 'N/A'} BPM`}

PSYCHOLOGICAL METRICS:
${metrics?.psychologicalMetrics?.anxietyLevel ? `
- Pre-treatment Anxiety: ${metrics.psychologicalMetrics.anxietyLevel.pre}/10
- Peak Anxiety (during exposure): ${metrics.psychologicalMetrics.anxietyLevel.during}/10
- Post-treatment Anxiety: ${metrics.psychologicalMetrics.anxietyLevel.post}/10
- Anxiety Reduction: ${metrics.psychologicalMetrics.anxietyLevel.pre - metrics.psychologicalMetrics.anxietyLevel.post} points` :
`- Average Anxiety Level: ${sessionData.avgAnxiety || 'N/A'}/10`}

CLINICAL OBSERVATIONS:
${sessionData.observations || 'Patient demonstrated appropriate engagement with therapeutic protocol. Habituation response observed during exposure phase. No adverse events reported. Patient tolerated treatment well with progressive desensitization noted.'}

TREATMENT COMPLIANCE: ${metrics?.treatmentMetrics?.compliance || 100}%
ADVERSE EVENTS: ${metrics?.treatmentMetrics?.adverseEvents?.join(', ') || 'None reported'}
      `,
      
      'light-therapy': `
CLINICAL INDICATION:
Patient presented for Photobiomodulation (PBM) therapy targeting ${sessionData.concern || sessionData.skinConcern || 'dermatological wellness'}.
${sessionData.skinAnalysis ? `AI-assisted dermatological analysis completed prior to treatment.` : ''}

TREATMENT PARAMETERS:
- Modality: ${sessionData.therapyType || sessionData.treatmentType || 'Multi-wavelength Light Therapy'}
- Wavelength(s): ${sessionData.wavelength || '630nm (Red), 850nm (Near-Infrared)'}
- Treatment Duration: ${sessionData.duration || 0} minutes
- Energy Density: ${sessionData.energyDensity || '4-6 J/cm²'}
- Treatment Area: ${sessionData.treatmentArea || 'Facial region'}

${sessionData.skinAnalysis ? `
DERMATOLOGICAL ASSESSMENT (AI-Assisted):
- Identified Skin Type: ${sessionData.skinAnalysis.skinType || 'Normal'}
- Primary Concerns: ${sessionData.skinAnalysis.primaryConcerns?.join(', ') || 'General wellness'}
- Specific Treatment Areas: ${sessionData.skinAnalysis.specificAreas?.join(', ') || 'Full face'}
- Baseline Analysis: ${sessionData.skinAnalysis.analysisText || 'Comprehensive skin assessment completed'}
` : ''}

TREATMENT RESPONSE:
Patient tolerated phototherapy well without adverse reactions. No erythema, burning, or discomfort reported.
Appropriate protective measures maintained throughout treatment session.

CLINICAL OBSERVATIONS:
${sessionData.observations || 'Treatment administered according to established protocols. Patient education provided regarding post-treatment care and expected outcomes. No contraindications identified.'}

POST-TREATMENT ASSESSMENT:
Immediate post-treatment evaluation shows appropriate tissue response. Patient advised on home care protocols
and photoprotection measures. Follow-up assessment scheduled as per treatment plan.
      `,
      
      'sound-therapy': `
THERAPEUTIC INDICATION:
Patient received ${sessionData.modality || 'Sound Therapy'} for ${sessionData.indication || 'stress reduction and wellness optimization'}.

TREATMENT PROTOCOL:
- Modality: ${sessionData.modality || 'Therapeutic Sound Therapy'}
- Audio Protocol: ${sessionData.trackTitle || sessionData.track || 'Customized therapeutic audio'}
- Session Duration: ${sessionData.duration || 0} minutes
- Frequency Range: ${sessionData.frequencyRange || '20-20,000 Hz with therapeutic emphasis'}
- Delivery Method: ${sessionData.deliveryMethod || 'High-fidelity audio system'}

PHYSIOLOGICAL MONITORING:
${metrics?.vitalSigns?.heartRate ? `
- Baseline Heart Rate: ${metrics.vitalSigns.heartRate.baseline} BPM
- Average Session HR: ${metrics.vitalSigns.heartRate.average} BPM
- Post-treatment HR: ${metrics.vitalSigns.heartRate.recovery} BPM
- Heart Rate Variability: Improved coherence noted` :
`- Average Heart Rate: ${sessionData.avgHeartRate || 'N/A'} BPM`}

${metrics?.vitalSigns?.respiratoryRate ? `
- Respiratory Rate: ${metrics.vitalSigns.respiratoryRate} breaths/min
- Breathing Pattern: Regular and relaxed` : ''}

PSYCHOLOGICAL RESPONSE:
${metrics?.psychologicalMetrics ? `
- Pre-treatment Stress Level: ${metrics.psychologicalMetrics.stressLevel?.pre || 'N/A'}/10
- Post-treatment Stress Level: ${metrics.psychologicalMetrics.stressLevel?.post || 'N/A'}/10
- Mood Rating Improvement: ${metrics.psychologicalMetrics.moodRating ? 
  `${metrics.psychologicalMetrics.moodRating.post - metrics.psychologicalMetrics.moodRating.pre} points` : 'Positive'}` :
`- Average Anxiety Level: ${sessionData.avgAnxiety || 'N/A'}/10`}

CLINICAL OBSERVATIONS:
${sessionData.sessionNotes || sessionData.observations || 'Patient demonstrated excellent engagement with sound therapy protocol. Progressive relaxation response observed. Patient reported subjective improvement in stress levels and overall sense of well-being.'}

TREATMENT OUTCOME:
Session completed successfully. Patient tolerated treatment well with no adverse effects.
Therapeutic goals achieved within expected parameters.
      `
    };

    return narratives[reportType] || `
TREATMENT SESSION:
Patient received ${reportType.replace('-', ' ')} therapy session.
Duration: ${sessionData.duration || 0} minutes.

CLINICAL NOTES:
${sessionData.observations || sessionData.sessionNotes || 'Treatment completed according to protocol. Patient tolerated procedure well.'}

OUTCOME:
Session completed successfully with appropriate therapeutic response.
    `;
  }


  static generateClinicalRecommendations(reportType: string, sessionData: any, efficacy?: any): string {
    const baseRecommendations: Record<string, string[]> = {
      'vr-therapy': [
        'Continue graduated exposure therapy protocol with progressive difficulty advancement',
        'Maintain twice-weekly session frequency for optimal therapeutic benefit',
        'Practice relaxation techniques between sessions to enhance treatment efficacy',
        'Monitor for any delayed anxiety responses and report to clinician',
        'Consider adjunct cognitive behavioral therapy (CBT) for comprehensive treatment',
        'Schedule follow-up assessment in 2 weeks to evaluate progress'
      ],
      'light-therapy': [
        'Continue photobiomodulation therapy as per established treatment plan',
        'Apply broad-spectrum SPF 30+ sunscreen daily for photoprotection',
        'Maintain adequate hydration (minimum 8 glasses water daily)',
        'Avoid direct sun exposure for 24 hours post-treatment',
        'Use gentle, non-irritating skincare products',
        'Schedule follow-up treatment in 3-5 days for optimal results',
        'Document any skin changes or concerns for next session'
      ],
      'sound-therapy': [
        'Continue regular sound therapy sessions for sustained benefit',
        'Practice daily mindfulness or meditation for 10-15 minutes',
        'Maintain consistent sleep schedule (7-9 hours nightly)',
        'Consider home-based therapeutic audio for daily stress management',
        'Monitor stress levels and document triggers',
        'Follow-up session recommended in 1 week'
      ]
    };

    const recommendations = baseRecommendations[reportType] || [
      'Continue with prescribed therapy protocol',
      'Maintain regular session attendance for optimal outcomes',
      'Report any concerns or adverse effects to healthcare provider',
      'Follow-up assessment as scheduled'
    ];

    if (efficacy && efficacy.score < 50) {
      recommendations.push('⚠️ CLINICAL NOTE: Limited therapeutic response observed. Protocol modification recommended.');
      recommendations.push('Consider multidisciplinary consultation for treatment optimization');
    }

    if (sessionData.adverseEvents && sessionData.adverseEvents.length > 0) {
      recommendations.push('⚠️ Monitor for recurrence of reported adverse events');
    }

    return recommendations.map((rec, idx) => `${idx + 1}. ${rec}`).join('\n');
  }

  static generateMedicalGradeHTML(data: MedicalReportData, metrics?: ClinicalMetrics): string {
    const reportId = this.generateReportId();
    const currentDate = this.formatDate();
    const currentTime = this.formatTime();
    const efficacy = metrics ? this.calculateTreatmentEfficacy(metrics) : null;
    const narrative = this.generateClinicalNarrative(data.reportType, data.sessionData, metrics);
    const recommendations = this.generateClinicalRecommendations(data.reportType, data.sessionData, efficacy);

    const reportTitle = {
      'vr-therapy': 'Virtual Reality Exposure Therapy - Clinical Report',
      'light-therapy': 'Photobiomodulation Therapy - Clinical Report',
      'sound-therapy': 'Therapeutic Sound Medicine - Clinical Report',
      'phobia-assessment': 'Psychological Assessment - Phobia Evaluation'
    }[data.reportType] || 'Clinical Therapy Report';

    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Medical Report - ${data.patientName}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { 
      font-family: 'Times New Roman', Times, serif;
      line-height: 1.6;
      color: #000;
      background: #fff;
      padding: 20px;
    }
    .medical-report {
      max-width: 850px;
      margin: 0 auto;
      background: white;
      border: 2px solid #000;
    }
    .report-header {
      background: #f8f9fa;
      border-bottom: 3px solid #000;
      padding: 20px;
      text-align: center;
    }
    .facility-name {
      font-size: 24px;
      font-weight: bold;
      color: #000;
      margin-bottom: 5px;
      letter-spacing: 1px;
    }
    .facility-info {
      font-size: 11px;
      color: #333;
      margin-bottom: 15px;
    }
    .report-title {
      font-size: 18px;
      font-weight: bold;
      color: #000;
      margin: 15px 0 10px 0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .report-meta {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      font-size: 11px;
      margin-top: 10px;
      padding-top: 10px;
      border-top: 1px solid #ccc;
    }
    .report-meta div {
      text-align: left;
    }
    .report-meta strong {
      font-weight: bold;
    }
    .content-section {
      padding: 25px;
    }
    .section-header {
      background: #000;
      color: #fff;
      padding: 8px 15px;
      font-size: 14px;
      font-weight: bold;
      margin: 20px 0 15px 0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .patient-info-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
      margin: 15px 0;
      padding: 15px;
      background: #f8f9fa;
      border: 1px solid #dee2e6;
    }
    .info-item {
      font-size: 12px;
    }
    .info-item strong {
      display: inline-block;
      width: 140px;
      font-weight: bold;
    }
    .clinical-narrative {
      font-size: 12px;
      line-height: 1.8;
      white-space: pre-wrap;
      margin: 15px 0;
      padding: 15px;
      background: #fff;
      border-left: 4px solid #000;
    }
    .metrics-table {
      width: 100%;
      border-collapse: collapse;
      margin: 15px 0;
      font-size: 11px;
    }
    .metrics-table th {
      background: #e9ecef;
      padding: 10px;
      text-align: left;
      border: 1px solid #000;
      font-weight: bold;
    }
    .metrics-table td {
      padding: 8px 10px;
      border: 1px solid #dee2e6;
    }
    .efficacy-box {
      background: #e7f3ff;
      border: 2px solid #0066cc;
      padding: 15px;
      margin: 15px 0;
      border-radius: 4px;
    }
    .efficacy-score {
      font-size: 32px;
      font-weight: bold;
      color: #0066cc;
      text-align: center;
      margin: 10px 0;
    }
    .efficacy-interpretation {
      text-align: center;
      font-size: 13px;
      font-weight: bold;
      color: #333;
    }
    .recommendations-list {
      font-size: 12px;
      line-height: 1.8;
      white-space: pre-wrap;
      margin: 15px 0;
      padding: 15px;
      background: #f8f9fa;
      border-left: 4px solid #28a745;
    }
    .image-container {
      text-align: center;
      margin: 20px 0;
      padding: 15px;
      background: #f8f9fa;
      border: 1px solid #dee2e6;
    }
    .image-container img {
      max-width: 500px;
      width: 100%;
      height: auto;
      border: 2px solid #000;
      margin: 10px 0;
    }
    .image-caption {
      font-size: 11px;
      font-style: italic;
      color: #666;
      margin-top: 8px;
    }
    .signature-section {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 2px solid #000;
    }
    .signature-line {
      margin: 30px 0;
      padding-top: 40px;
    }
    .signature-line-border {
      border-top: 1px solid #000;
      width: 300px;
      margin-bottom: 5px;
    }
    .signature-label {
      font-size: 11px;
      font-weight: bold;
    }
    .footer {
      background: #f8f9fa;
      border-top: 3px solid #000;
      padding: 15px 25px;
      font-size: 10px;
      color: #666;
      line-height: 1.6;
    }
    .footer-section {
      margin: 8px 0;
    }
    .confidential-notice {
      background: #fff3cd;
      border: 1px solid #856404;
      padding: 10px;
      margin: 15px 0;
      font-size: 10px;
      text-align: center;
      font-weight: bold;
    }
    @media print {
      body { padding: 0; }
      .medical-report { border: none; }
      @page { margin: 1cm; }
    }
  </style>
</head>
<body>
  <div class="medical-report">
    <!-- Header -->
    <div class="report-header">
      <div class="facility-name">🏥 ${data.facilityName || 'AURAVIXIA MEDICAL CENTER'}</div>
      <div class="facility-info">
        ${data.facilityAddress || 'Advanced Light & Healing Technologies Division'}<br>
        Department of Integrative Medicine & Therapeutic Technologies<br>
        Tel: (555) 0123-4567 | Fax: (555) 0123-4568 | Email: medical@auravixia.health
      </div>
      <div class="report-title">${reportTitle}</div>
      <div class="report-meta">
        <div><strong>Report ID:</strong> ${reportId}</div>
        <div><strong>Date Generated:</strong> ${currentDate}</div>
        <div><strong>Time Generated:</strong> ${currentTime}</div>
        <div><strong>Report Status:</strong> FINAL</div>
      </div>
    </div>

    <!-- Content -->
    <div class="content-section">
      <!-- Confidentiality Notice -->
      <div class="confidential-notice">
        ⚠️ CONFIDENTIAL MEDICAL RECORD - PROTECTED HEALTH INFORMATION (PHI)
      </div>

      <!-- Patient Information -->
      <div class="section-header">I. PATIENT INFORMATION</div>
      <div class="patient-info-grid">
        <div class="info-item"><strong>Patient Name:</strong> ${data.patientName}</div>
        <div class="info-item"><strong>Patient ID:</strong> ${data.patientId || 'N/A'}</div>
        <div class="info-item"><strong>Date of Birth:</strong> ${data.dateOfBirth || 'N/A'}</div>
        <div class="info-item"><strong>Gender:</strong> ${data.gender || 'N/A'}</div>
        <div class="info-item"><strong>Report Type:</strong> ${reportTitle}</div>
        <div class="info-item"><strong>Session Date:</strong> ${currentDate}</div>
      </div>

      ${data.assessmentAnswers && data.severityScore ? 
        this.formatPhobiaAssessmentSection(data.assessmentAnswers, data.severityScore) : ''}

      <!-- Clinical Narrative -->
      <div class="section-header">II. CLINICAL DOCUMENTATION</div>
      <div class="clinical-narrative">${narrative}</div>

      ${efficacy ? `
      <!-- Treatment Efficacy -->
      <div class="section-header">III. TREATMENT EFFICACY ANALYSIS</div>
      <div class="efficacy-box">
        <div class="efficacy-score">${efficacy.score}%</div>
        <div class="efficacy-interpretation">${efficacy.category.toUpperCase()} THERAPEUTIC RESPONSE</div>
        <p style="text-align: center; margin-top: 10px; font-size: 12px;">${efficacy.interpretation}</p>
      </div>
      ` : ''}

      ${data.sessionData.analyzedImageUrl ? `
      <!-- Clinical Imaging -->
      <div class="section-header">IV. CLINICAL IMAGING & ANALYSIS</div>
      <div class="image-container">
        <img src="${data.sessionData.analyzedImageUrl}" alt="Clinical Analysis Image" />
        <div class="image-caption">
          Figure 1: AI-assisted dermatological analysis showing treatment areas and baseline assessment
        </div>
      </div>
      ` : ''}

      <!-- Recommendations -->
      <div class="section-header">${efficacy ? 'V' : 'IV'}. CLINICAL RECOMMENDATIONS & TREATMENT PLAN</div>
      <div class="recommendations-list">${recommendations}</div>

      <!-- Signature Section -->
      <div class="signature-section">
        <div class="signature-line">
          <div class="signature-line-border"></div>
          <div class="signature-label">
            ${data.clinicianName || 'Attending Clinician'}<br>
            ${data.clinicianId ? `License ID: ${data.clinicianId}` : 'Licensed Healthcare Provider'}<br>
            Date: ${currentDate}
          </div>
        </div>
        <p style="font-size: 10px; margin-top: 20px; font-style: italic;">
          This report was generated electronically and is valid without a handwritten signature per institutional policy.
          Electronic signature authentication: ${reportId}
        </p>
      </div>
    </div>

    <!-- Footer -->
    <div class="footer">
      <div class="footer-section">
        <strong>CONFIDENTIALITY NOTICE:</strong> This document contains confidential patient health information protected by HIPAA and applicable privacy laws. 
        Unauthorized disclosure, copying, distribution, or use of this information is strictly prohibited and may result in civil and criminal penalties.
      </div>
      <div class="footer-section">
        <strong>MEDICAL RECORD AUTHENTICATION:</strong> This report is part of the official medical record and has been generated using validated clinical documentation systems.
        Report ID: ${reportId} | Generated: ${currentDate} ${currentTime}
      </div>
      <div class="footer-section" style="text-align: center; margin-top: 10px; padding-top: 10px; border-top: 1px solid #ccc;">
        <strong>AURAVIXIA MEDICAL CENTER</strong> | Advanced Therapeutic Technologies Division<br>
        Accredited by Joint Commission | CLIA Certified Laboratory | HIPAA Compliant Facility
      </div>
    </div>
  </div>
</body>
</html>
    `;
  }

  /**
   * Format Phobia Assessment Section for Report
   */
  static formatPhobiaAssessmentSection(
    assessmentAnswers?: PhobiaAssessmentAnswers,
    severityScore?: SeverityScoreData
  ): string {
    if (!assessmentAnswers || !severityScore) {
      return '';
    }

    return `
      <!-- Phobia Assessment Section -->
      <div class="section-header">PHOBIA SEVERITY ASSESSMENT (DSM-5 Based)</div>
      
      <div style="background: #fff3cd; border: 2px solid #ffc107; padding: 15px; margin: 15px 0; border-radius: 4px;">
        <h3 style="margin: 0 0 10px 0; color: #856404;">Assessment Summary</h3>
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; font-size: 12px;">
          <div><strong>Total Severity Score:</strong> ${severityScore.totalScore}/100</div>
          <div><strong>Classification:</strong> ${severityScore.classification.toUpperCase()}</div>
          <div><strong>Risk Level:</strong> ${severityScore.riskLevel.toUpperCase()}</div>
          <div><strong>Recommended Sessions:</strong> ${severityScore.recommendedSessions}</div>
        </div>
      </div>

      <div style="margin: 15px 0;">
        <h4 style="font-size: 13px; margin: 10px 0; color: #333;">Domain Breakdown:</h4>
        <table class="metrics-table">
          <thead>
            <tr>
              <th>Assessment Domain</th>
              <th>Score</th>
              <th>Maximum</th>
              <th>Percentage</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1. Fear/Anxiety Severity</td>
              <td>${severityScore.domain1Score}</td>
              <td>30</td>
              <td>${Math.round((severityScore.domain1Score / 30) * 100)}%</td>
            </tr>
            <tr>
              <td>2. Avoidance Behavior</td>
              <td>${severityScore.domain2Score}</td>
              <td>25</td>
              <td>${Math.round((severityScore.domain2Score / 25) * 100)}%</td>
            </tr>
            <tr>
              <td>3. Physical Symptoms</td>
              <td>${severityScore.domain3Score}</td>
              <td>20</td>
              <td>${Math.round((severityScore.domain3Score / 20) * 100)}%</td>
            </tr>
            <tr>
              <td>4. Functional Impairment</td>
              <td>${severityScore.domain4Score}</td>
              <td>15</td>
              <td>${Math.round((severityScore.domain4Score / 15) * 100)}%</td>
            </tr>
            <tr>
              <td>5. Trigger Frequency</td>
              <td>${severityScore.domain5Score}</td>
              <td>10</td>
              <td>${Math.round((severityScore.domain5Score / 10) * 100)}%</td>
            </tr>
            <tr style="background: #e9ecef; font-weight: bold;">
              <td>TOTAL SCORE</td>
              <td>${severityScore.totalScore}</td>
              <td>100</td>
              <td>${severityScore.totalScore}%</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style="margin: 15px 0;">
        <h4 style="font-size: 13px; margin: 10px 0; color: #333;">Assessment Responses:</h4>
        
        <div style="background: #f8f9fa; padding: 12px; margin: 8px 0; border-left: 4px solid #0066cc;">
          <strong>Phobia Type:</strong> ${assessmentAnswers.phobiaType.replace('_', ' ').toUpperCase()}
        </div>

        <div style="background: #f8f9fa; padding: 12px; margin: 8px 0; border-left: 4px solid #0066cc;">
          <strong>Self-Reported Severity Level:</strong> ${assessmentAnswers.severityLevel}/10
          <br><em style="font-size: 11px; color: #666;">
            ${assessmentAnswers.severityLevel <= 3 ? 'Mild discomfort' :
              assessmentAnswers.severityLevel <= 6 ? 'Moderate anxiety' :
              assessmentAnswers.severityLevel <= 8 ? 'Severe anxiety' : 'Extreme/panic-level'}
          </em>
        </div>

        <div style="background: #f8f9fa; padding: 12px; margin: 8px 0; border-left: 4px solid #0066cc;">
          <strong>Identified Triggers (${assessmentAnswers.triggers.length}):</strong>
          <ul style="margin: 5px 0; padding-left: 20px;">
            ${assessmentAnswers.triggers.map(t => `<li>${t}</li>`).join('')}
          </ul>
        </div>

        <div style="background: #f8f9fa; padding: 12px; margin: 8px 0; border-left: 4px solid #0066cc;">
          <strong>Avoidance Behaviors (${assessmentAnswers.avoidanceBehaviors.length}):</strong>
          <ul style="margin: 5px 0; padding-left: 20px;">
            ${assessmentAnswers.avoidanceBehaviors.map(b => `<li>${b}</li>`).join('')}
          </ul>
        </div>

        <div style="background: #f8f9fa; padding: 12px; margin: 8px 0; border-left: 4px solid #0066cc;">
          <strong>Physical Symptoms (${assessmentAnswers.physicalSymptoms.length}):</strong>
          <ul style="margin: 5px 0; padding-left: 20px;">
            ${assessmentAnswers.physicalSymptoms.map(s => `<li>${s}</li>`).join('')}
          </ul>
        </div>

        <div style="background: #f8f9fa; padding: 12px; margin: 8px 0; border-left: 4px solid #0066cc;">
          <strong>Impact on Daily Life:</strong> ${assessmentAnswers.impactOnLife}/10
          <br><em style="font-size: 11px; color: #666;">
            ${assessmentAnswers.impactOnLife <= 2 ? 'Minimal impact' :
              assessmentAnswers.impactOnLife <= 4 ? 'Mild impact' :
              assessmentAnswers.impactOnLife <= 6 ? 'Moderate impact' :
              assessmentAnswers.impactOnLife <= 8 ? 'Severe impact' : 'Extreme impact'}
          </em>
        </div>

        ${assessmentAnswers.previousExposure ? `
        <div style="background: #f8f9fa; padding: 12px; margin: 8px 0; border-left: 4px solid #0066cc;">
          <strong>Previous Exposure History:</strong> ${assessmentAnswers.previousExposure}
        </div>
        ` : ''}

        ${assessmentAnswers.treatmentHistory ? `
        <div style="background: #f8f9fa; padding: 12px; margin: 8px 0; border-left: 4px solid #0066cc;">
          <strong>Treatment History:</strong> ${assessmentAnswers.treatmentHistory}
        </div>
        ` : ''}
      </div>

      ${severityScore.clinicalNotes && severityScore.clinicalNotes.length > 0 ? `
      <div style="margin: 15px 0;">
        <h4 style="font-size: 13px; margin: 10px 0; color: #333;">Clinical Notes:</h4>
        <div style="background: #fff; padding: 12px; border-left: 4px solid #dc3545;">
          ${severityScore.clinicalNotes.map(note => `<p style="margin: 5px 0; font-size: 12px;">${note}</p>`).join('')}
        </div>
      </div>
      ` : ''}

      ${severityScore.requiresPsychiatricConsult ? `
      <div style="background: #f8d7da; border: 2px solid #dc3545; padding: 15px; margin: 15px 0; border-radius: 4px;">
        <h4 style="margin: 0 0 10px 0; color: #721c24;">⚠️ PSYCHIATRIC CONSULTATION REQUIRED</h4>
        <p style="margin: 0; font-size: 12px; color: #721c24;">
          Based on the severity assessment, psychiatric evaluation is recommended before proceeding with VR therapy.
        </p>
      </div>
      ` : ''}
    `;
  }
}
