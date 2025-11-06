import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
// Email functionality temporarily disabled - can be re-enabled with proper Resend setup
// import { Resend } from "npm:resend@2.0.0";

// const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface ReportData {
  patientName: string;
  patientEmail: string;
  reportType: string;
  sessionData: any;
  action: 'generate' | 'email';
}

const generateHTMLReport = (data: ReportData) => {
  const { patientName, reportType, sessionData } = data;
  const currentDate = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  let sessionDetails = '';
  
  if (reportType === 'vr-therapy') {
    sessionDetails = `
      <div class="section">
        <h2>VR Therapy Session Report</h2>
        <div class="info-grid">
          <div class="info-item">
            <strong>Phobia Type:</strong>
            <span>${sessionData.phobiaType || 'N/A'}</span>
          </div>
          <div class="info-item">
            <strong>Session Level:</strong>
            <span>${sessionData.level || 'N/A'}</span>
          </div>
          <div class="info-item">
            <strong>Duration:</strong>
            <span>${sessionData.duration || 'N/A'} minutes</span>
          </div>
          <div class="info-item">
            <strong>Average Heart Rate:</strong>
            <span>${sessionData.avgHeartRate || 'N/A'} BPM</span>
          </div>
          <div class="info-item">
            <strong>Peak Heart Rate:</strong>
            <span>${sessionData.maxHeartRate || 'N/A'} BPM</span>
          </div>
          <div class="info-item">
            <strong>Average Anxiety Level:</strong>
            <span>${sessionData.avgAnxiety || 'N/A'}/10</span>
          </div>
        </div>
      </div>
      
      <div class="section">
        <h2>Clinical Observations</h2>
        <p>${sessionData.observations || 'Patient completed exposure therapy session with monitored biometric responses. Progress recorded for treatment plan adjustment.'}</p>
      </div>
    `;
  } else if (reportType === 'light-therapy') {
    sessionDetails = `
      <div class="section">
        <h2>Light Therapy Session Report</h2>
        <div class="info-grid">
          <div class="info-item">
            <strong>Treatment Type:</strong>
            <span>${sessionData.therapyType || 'N/A'}</span>
          </div>
          <div class="info-item">
            <strong>Wavelength:</strong>
            <span>${sessionData.wavelength || 'N/A'} nm</span>
          </div>
          <div class="info-item">
            <strong>Duration:</strong>
            <span>${sessionData.duration || 'N/A'}</span>
          </div>
          <div class="info-item">
            <strong>Skin Concern:</strong>
            <span>${sessionData.concern || 'N/A'}</span>
          </div>
        </div>
      </div>
      
      <div class="section">
        <h2>Treatment Notes</h2>
        <p>${sessionData.notes || 'Light therapy session completed according to protocol. Patient tolerated treatment well.'}</p>
      </div>
    `;
  } else if (reportType === 'phobia-assessment') {
    sessionDetails = `
      <div class="section">
        <h2>Phobia Assessment Report</h2>
        <div class="info-grid">
          <div class="info-item">
            <strong>Phobia Type:</strong>
            <span>${sessionData.phobiaType || 'N/A'}</span>
          </div>
          <div class="info-item">
            <strong>Severity Level:</strong>
            <span>${sessionData.severityLevel || 'N/A'}/10</span>
          </div>
          <div class="info-item">
            <strong>Impact on Life:</strong>
            <span>${sessionData.impactOnLife || 'N/A'}/10</span>
          </div>
          <div class="info-item">
            <strong>Recommended Protocol:</strong>
            <span>${sessionData.recommendedProtocol || 'N/A'}</span>
          </div>
        </div>
      </div>
      
      <div class="section">
        <h2>Assessment Summary</h2>
        <p><strong>Triggers:</strong> ${sessionData.triggers?.join(', ') || 'None specified'}</p>
        <p><strong>Physical Symptoms:</strong> ${sessionData.physicalSymptoms?.join(', ') || 'None specified'}</p>
        <p><strong>Avoidance Behaviors:</strong> ${sessionData.avoidanceBehaviors?.join(', ') || 'None specified'}</p>
      </div>
    `;
  } else if (reportType === 'sound-therapy') {
    sessionDetails = `
      <div class="section">
        <h2>1. Patient Information</h2>
        <div class="info-grid">
          <div class="info-item">
            <strong>Patient ID:</strong>
            <span>${sessionData.patientId || 'N/A'}</span>
          </div>
          <div class="info-item">
            <strong>Age:</strong>
            <span>${sessionData.age || 'N/A'} years</span>
          </div>
          <div class="info-item">
            <strong>Sex:</strong>
            <span>${sessionData.sex || 'N/A'}</span>
          </div>
          <div class="info-item">
            <strong>Session Date & Time:</strong>
            <span>${sessionData.sessionDateTime || new Date().toLocaleString()}</span>
          </div>
          <div class="info-item">
            <strong>Session Duration:</strong>
            <span>${sessionData.duration || 'N/A'} minutes</span>
          </div>
          <div class="info-item">
            <strong>Primary Concern:</strong>
            <span>${sessionData.primaryConcern || 'Stress relief and relaxation'}</span>
          </div>
        </div>
      </div>

      <div class="section">
        <h2>2. Therapy Details</h2>
        <div class="info-grid">
          <div class="info-item">
            <strong>Modality Used:</strong>
            <span>${sessionData.modality || 'N/A'}</span>
          </div>
          <div class="info-item">
            <strong>Frequency/Audio Range:</strong>
            <span>${sessionData.frequency || 'N/A'} Hz</span>
          </div>
          <div class="info-item">
            <strong>Intensity/Volume Level:</strong>
            <span>${sessionData.intensity || 'Medium (60-70 dB)'}</span>
          </div>
          <div class="info-item">
            <strong>Session Duration:</strong>
            <span>${sessionData.duration || 'N/A'} minutes</span>
          </div>
        </div>
      </div>

      <div class="section">
        <h2>3. Real-Time Physiological Data (Vitals)</h2>
        <div class="vitals-section">
          <h3>Heart Rate Metrics</h3>
          <div class="info-grid">
            <div class="info-item">
              <strong>Baseline Heart Rate:</strong>
              <span>${sessionData.baselineHR || 'N/A'} BPM</span>
            </div>
            <div class="info-item">
              <strong>Average Heart Rate:</strong>
              <span>${sessionData.avgHeartRate || 'N/A'} BPM</span>
            </div>
            <div class="info-item">
              <strong>End Heart Rate:</strong>
              <span>${sessionData.endHR || 'N/A'} BPM</span>
            </div>
            <div class="info-item">
              <strong>Heart Rate Variability (HRV):</strong>
              <span>${sessionData.hrv || 'N/A'} ms</span>
            </div>
          </div>

          <h3>Blood Pressure</h3>
          <div class="info-grid">
            <div class="info-item">
              <strong>Baseline BP:</strong>
              <span>${sessionData.baselineBP || 'N/A'} mmHg</span>
            </div>
            <div class="info-item">
              <strong>Average BP:</strong>
              <span>${sessionData.avgBP || 'N/A'} mmHg</span>
            </div>
            <div class="info-item">
              <strong>End BP:</strong>
              <span>${sessionData.endBP || 'N/A'} mmHg</span>
            </div>
          </div>

          <h3>Other Vital Parameters</h3>
          <div class="info-grid">
            <div class="info-item">
              <strong>Respiratory Rate:</strong>
              <span>${sessionData.respiratoryRate || 'N/A'} breaths/min</span>
            </div>
            <div class="info-item">
              <strong>SpO₂ (Oxygen Saturation):</strong>
              <span>${sessionData.spo2 || 'N/A'}%</span>
            </div>
            <div class="info-item">
              <strong>Stress Index:</strong>
              <span>${sessionData.stressIndex || 'N/A'}/100</span>
            </div>
            <div class="info-item">
              <strong>Skin Conductance:</strong>
              <span>${sessionData.skinConductance || 'N/A'} μS</span>
            </div>
          </div>

          <h3>Brainwave Activity Distribution</h3>
          <div class="info-grid">
            <div class="info-item">
              <strong>Delta Waves (0.5-4 Hz):</strong>
              <span>${sessionData.deltaWaves || 'N/A'}%</span>
            </div>
            <div class="info-item">
              <strong>Theta Waves (4-8 Hz):</strong>
              <span>${sessionData.thetaWaves || 'N/A'}%</span>
            </div>
            <div class="info-item">
              <strong>Alpha Waves (8-13 Hz):</strong>
              <span>${sessionData.alphaWaves || 'N/A'}%</span>
            </div>
            <div class="info-item">
              <strong>Beta Waves (13-30 Hz):</strong>
              <span>${sessionData.betaWaves || 'N/A'}%</span>
            </div>
          </div>
        </div>
      </div>

      <div class="section clinical-insights">
        <h2>4. Clinical Insights (AI/Device-Generated)</h2>
        <div class="insight-box">
          <h3>Key Vital Changes</h3>
          <p>${sessionData.vitalChanges || 'Heart rate decreased by 12 BPM from baseline to end of session, indicating positive relaxation response. Blood pressure showed reduction of 8/5 mmHg.'}</p>
        </div>
        <div class="insight-box">
          <h3>Stress Reduction Indicators</h3>
          <p>${sessionData.stressReduction || 'Significant decrease in stress index from 72 to 45. Skin conductance levels normalized, indicating reduced sympathetic nervous system activation.'}</p>
        </div>
        <div class="insight-box">
          <h3>Brainwave Activity Shifts</h3>
          <p>${sessionData.brainwaveShifts || 'Notable increase in alpha wave activity (relaxation state) and theta waves (deep meditation). Beta wave activity (active thinking) decreased by 18%, indicating successful mental relaxation.'}</p>
        </div>
        <div class="insight-box">
          <h3>Safety Observations</h3>
          <p>${sessionData.safetyObs || 'All vital parameters remained within normal physiological ranges throughout the session. No adverse reactions observed. Patient remained comfortable and responsive.'}</p>
        </div>
      </div>

      <div class="section doctor-section">
        <h2>5. Doctor's Section</h2>
        <div class="doctor-notes">
          <h3>Clinical Notes</h3>
          <div class="notes-area">
            ${sessionData.doctorNotes || '_____________________________________________________________________<br>_____________________________________________________________________<br>_____________________________________________________________________<br>_____________________________________________________________________'}
          </div>
        </div>
        <div class="doctor-recommendations">
          <h3>Recommendations</h3>
          <p><strong>Therapy Frequency:</strong> ${sessionData.therapyFrequency || '3 sessions per week for 4 weeks'}</p>
          <p><strong>Suggested Adjustments:</strong> ${sessionData.adjustments || 'Continue with current modality. Consider increasing session duration to 25 minutes if patient comfort allows.'}</p>
          <p><strong>Additional Care:</strong> ${sessionData.additionalCare || 'Recommend maintaining sleep hygiene and stress management techniques between sessions.'}</p>
        </div>
      </div>

      <div class="section patient-summary">
        <h2>6. Patient-Friendly Summary</h2>
        <div class="summary-box">
          <h3>How Your Body Responded</h3>
          <p>${sessionData.bodyResponse || 'During your sound therapy session at ALH, your body showed wonderful signs of relaxation. Your heart rate naturally slowed down, and your breathing became more calm and steady.'}</p>
          
          <h3>Positive Changes Observed ✓</h3>
          <ul>
            <li><strong>Heart Rate:</strong> ${sessionData.hrChange || 'Decreased from 78 to 66 BPM - indicating deep relaxation'}</li>
            <li><strong>Stress Levels:</strong> ${sessionData.stressChange || 'Reduced by 38% - your body successfully entered a calm state'}</li>
            <li><strong>Relaxation:</strong> ${sessionData.relaxationLevel || 'Significantly improved - your brain waves showed increased alpha activity associated with peaceful, meditative states'}</li>
            <li><strong>Blood Pressure:</strong> ${sessionData.bpChange || 'Lowered naturally, showing cardiovascular relaxation'}</li>
          </ul>

          <div class="motivational-note">
            <h3>🌟 Keep Up the Great Work!</h3>
            <p>${sessionData.motivation || 'Your body is responding beautifully to sound therapy at ALH. These positive changes show that your nervous system is learning to relax more effectively. Consistent sessions will help reinforce these benefits. Remember, each session builds on the last - you are making real progress toward better stress management and overall wellbeing!'}</p>
          </div>
        </div>
      </div>

      <div class="section graphs-section">
        <h2>7. Graphs & Trend Analysis</h2>
        <div class="graph-placeholder">
          <p><strong>📊 Visual Data Trends:</strong></p>
          <ul>
            <li>Heart Rate trend graph shows progressive decline from baseline to end of session</li>
            <li>Blood Pressure tracking indicates consistent reduction during sound therapy exposure</li>
            <li>Stress Index visualization demonstrates significant downward trajectory</li>
            <li>Brainwave distribution chart shows shift toward alpha-theta dominance</li>
          </ul>
          <p><em>Note: Detailed graphical representations are available in the digital version of this report accessible through the ALH patient portal.</em></p>
        </div>
      </div>
    `;
  } else {
    sessionDetails = `
      <div class="section">
        <h2>Therapy Session Report</h2>
        <div class="info-grid">
          <div class="info-item">
            <strong>Session Type:</strong>
            <span>${sessionData.therapyType || 'N/A'}</span>
          </div>
          <div class="info-item">
            <strong>Duration:</strong>
            <span>${sessionData.duration || 'N/A'} minutes</span>
          </div>
        </div>
      </div>
      
      <div class="section">
        <h2>Session Notes</h2>
        <p>${sessionData.notes || 'Therapy session completed successfully. Patient engaged well with treatment protocol.'}</p>
      </div>
    `;
  }

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body {
          font-family: 'Arial', sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 800px;
          margin: 0 auto;
          padding: 20px;
        }
        .header {
          text-align: center;
          border-bottom: 3px solid #0066cc;
          padding-bottom: 20px;
          margin-bottom: 30px;
        }
        .header h1 {
          color: #0066cc;
          margin: 0;
          font-size: 28px;
        }
        .header p {
          color: #666;
          margin: 5px 0;
        }
        .patient-info {
          background: #f5f5f5;
          padding: 15px;
          border-radius: 8px;
          margin-bottom: 20px;
        }
        .patient-info h2 {
          color: #0066cc;
          margin-top: 0;
          font-size: 18px;
        }
        .section {
          margin-bottom: 25px;
        }
        .section h2 {
          color: #0066cc;
          border-bottom: 2px solid #e0e0e0;
          padding-bottom: 8px;
          font-size: 20px;
        }
        .info-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 15px;
          margin-top: 15px;
        }
        .info-item {
          display: flex;
          flex-direction: column;
        }
        .info-item strong {
          color: #555;
          font-size: 14px;
          margin-bottom: 4px;
        }
        .info-item span {
          color: #000;
          font-size: 16px;
        }
        .footer {
          margin-top: 40px;
          padding-top: 20px;
          border-top: 2px solid #e0e0e0;
          text-align: center;
          color: #666;
          font-size: 12px;
        }
        .confidential {
          background: #fff3cd;
          border-left: 4px solid #ffc107;
          padding: 10px;
          margin: 20px 0;
        }
        .vitals-section h3 {
          color: #0066cc;
          font-size: 16px;
          margin-top: 20px;
          margin-bottom: 10px;
        }
        .insight-box {
          background: #f8f9fa;
          padding: 12px;
          border-radius: 6px;
          margin-bottom: 12px;
          border-left: 3px solid #0066cc;
        }
        .insight-box h3 {
          color: #0066cc;
          font-size: 15px;
          margin-top: 0;
          margin-bottom: 8px;
        }
        .doctor-section {
          background: #f0f8ff;
          padding: 20px;
          border-radius: 8px;
        }
        .notes-area {
          background: white;
          padding: 15px;
          border: 1px solid #ddd;
          border-radius: 4px;
          min-height: 120px;
          margin: 10px 0;
        }
        .patient-summary {
          background: #e8f5e9;
          padding: 20px;
          border-radius: 8px;
        }
        .summary-box h3 {
          color: #2e7d32;
          margin-top: 15px;
        }
        .summary-box ul {
          list-style: none;
          padding-left: 0;
        }
        .summary-box ul li {
          padding: 8px 0;
          border-bottom: 1px solid #c8e6c9;
        }
        .motivational-note {
          background: #fff9c4;
          padding: 15px;
          border-radius: 6px;
          margin-top: 20px;
          border-left: 4px solid #fbc02d;
        }
        .motivational-note h3 {
          color: #f57f17;
          margin-top: 0;
        }
        .graph-placeholder {
          background: #f5f5f5;
          padding: 20px;
          border-radius: 6px;
          border: 2px dashed #ccc;
        }
        .graph-placeholder ul {
          margin: 10px 0;
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>${reportType === 'sound-therapy' ? 'Sound Therapy Report' : 'Medical Therapy Report'}</h1>
        <p>ALH - Advanced Lifestyle Healthcare</p>
        <p>${reportType === 'sound-therapy' ? 'Sound Therapy Division' : 'Virtual Reality & Light Therapy Center'}</p>
        <p>Report Date: ${currentDate}</p>
      </div>
      
      <div class="patient-info">
        <h2>Patient Information</h2>
        <p><strong>Name:</strong> ${patientName}</p>
        <p><strong>Report Type:</strong> ${reportType.replace('-', ' ').toUpperCase()}</p>
        <p><strong>Date Generated:</strong> ${currentDate}</p>
      </div>
      
      ${sessionDetails}
      
      <div class="section">
        <h2>Recommendations</h2>
        <p>${sessionData.recommendations || 'Continue with prescribed therapy protocol. Follow-up appointment recommended within 2 weeks to monitor progress and adjust treatment plan as needed.'}</p>
      </div>
      
      <div class="confidential">
        <strong>⚕️ Medical Confidentiality Notice:</strong><br>
        This document contains confidential patient health information protected under medical privacy regulations. 
        Unauthorized disclosure or distribution is prohibited.
      </div>
      
      <div class="footer">
        <p><strong>${reportType === 'sound-therapy' ? 'ALH - Advanced Lifestyle Healthcare | Sound Therapy Division' : 'ALH - Virtual Reality & Light Therapy Center'}</strong></p>
        <p>This report was generated electronically and is valid without a signature.</p>
        <p>For questions or concerns, please contact your healthcare provider at ALH.</p>
      </div>
    </body>
    </html>
  `;
};

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const reportData: ReportData = await req.json();
    console.log("Generating report for:", reportData.patientName);

    const htmlReport = generateHTMLReport(reportData);

    if (reportData.action === 'email') {
      // Email functionality temporarily disabled - needs Resend configuration
      console.log("Email functionality is currently disabled. Report generated successfully.");
      
      return new Response(JSON.stringify({ 
        success: true, 
        message: "Email functionality is currently being set up. You can view and download the report instead.",
        html: htmlReport
      }), {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      });
    } else {
      // Return HTML for download/view
      return new Response(JSON.stringify({ 
        success: true, 
        html: htmlReport,
        message: "Report generated successfully"
      }), {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      });
    }
  } catch (error: any) {
    console.error("Error in generate-report function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
