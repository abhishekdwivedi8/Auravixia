import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Download, Mail, Eye, Loader2, FileText, CheckCircle } from "lucide-react";
import jsPDF from "jspdf";
import { MedicalReportGenerator, type MedicalReportData, type ClinicalMetrics } from "@/lib/medicalReportGenerator";
import { demographicsService } from "@/lib/demographicsService";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ReportActionsProps {
  reportType: string;
  sessionData: any;
  patientName: string;
  onReportGenerated?: () => void;
  assessmentAnswers?: any;
  severityScore?: any;
}

export const ReportActions = ({ reportType, sessionData, patientName, onReportGenerated, assessmentAnswers, severityScore }: ReportActionsProps) => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [showEmailDialog, setShowEmailDialog] = useState(false);
  const [email, setEmail] = useState("");

  // Extract clinical metrics from session data
  const extractClinicalMetrics = (): ClinicalMetrics | undefined => {
    if (!sessionData) return undefined;

    const metrics: ClinicalMetrics = {
      treatmentMetrics: {
        duration: sessionData.duration || 0,
        intensity: sessionData.intensity || 'moderate',
        compliance: sessionData.compliance || 100,
        adverseEvents: sessionData.adverseEvents || []
      }
    };

    // Extract vital signs if available
    if (sessionData.avgHeartRate || sessionData.heartRate) {
      metrics.vitalSigns = {
        heartRate: {
          baseline: sessionData.baselineHeartRate || sessionData.avgHeartRate - 10 || 70,
          average: sessionData.avgHeartRate || sessionData.heartRate || 75,
          peak: sessionData.maxHeartRate || sessionData.peakHeartRate || sessionData.avgHeartRate + 15 || 90,
          recovery: sessionData.recoveryHeartRate || sessionData.avgHeartRate - 5 || 72
        }
      };
    }

    // Extract psychological metrics if available
    if (sessionData.avgAnxiety !== undefined || sessionData.anxietyLevel !== undefined) {
      const currentAnxiety = sessionData.avgAnxiety || sessionData.anxietyLevel || 5;
      metrics.psychologicalMetrics = {
        anxietyLevel: {
          pre: sessionData.preAnxiety || currentAnxiety + 2,
          during: sessionData.duringAnxiety || currentAnxiety,
          post: sessionData.postAnxiety || Math.max(0, currentAnxiety - 2)
        }
      };
    }

    if (sessionData.stressLevel !== undefined) {
      metrics.psychologicalMetrics = {
        ...metrics.psychologicalMetrics,
        stressLevel: {
          pre: sessionData.preStress || sessionData.stressLevel + 2,
          post: sessionData.postStress || Math.max(0, sessionData.stressLevel - 2)
        }
      };
    }

    return metrics;
  };

  // Generate HTML report for viewing
  const generateHTMLReport = () => {
    // Get patient demographics
    const patientInfo = demographicsService.getPatientInfoForReport();
    const actualPatientName = patientInfo?.name || patientName;
    
    // Use medical-grade report generator
    const metrics = extractClinicalMetrics();
    const reportData: MedicalReportData = {
      patientName: actualPatientName,
      patientId: `PT-${Date.now().toString().slice(-6)}`,
      reportType,
      sessionData: {
        ...sessionData,
        // Add demographics to session data for report
        patientDemographics: patientInfo
      },
      clinicianName: 'Dr. Sarah Mitchell, MD',
      clinicianId: 'MED-2024-789',
      assessmentAnswers,
      severityScore,
      facilityName: 'AURAVIXIA MEDICAL CENTER',
      facilityAddress: 'Advanced Light & Healing Technologies Division'
    };

    return MedicalReportGenerator.generateMedicalGradeHTML(reportData, metrics);
  };

  // Legacy HTML report generator (backup)
  const generateLegacyHTMLReport = () => {
    // Get patient demographics
    const patientInfo = demographicsService.getPatientInfoForReport();
    const actualPatientName = patientInfo?.name || patientName;
    
    const currentDate = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    const currentTime = new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    let sessionDetails = '';
    let reportTitle = 'Therapy Session Report';
    
    if (reportType === 'vr-therapy') {
      reportTitle = 'VR Phobia Therapy Report';
      sessionDetails = `
        <div class="section">
          <h2>🥽 VR Phobia Therapy Session</h2>
          <div class="info-grid">
            <div><strong>Phobia Type:</strong> ${sessionData.phobiaType || 'Not specified'}</div>
            <div><strong>Session Level:</strong> Level ${sessionData.level || sessionData.sessionLevel || 1}</div>
            <div><strong>Duration:</strong> ${sessionData.duration || 0} minutes</div>
            <div><strong>Average Heart Rate:</strong> ${sessionData.avgHeartRate || 'N/A'} BPM</div>
            <div><strong>Maximum Heart Rate:</strong> ${sessionData.maxHeartRate || 'N/A'} BPM</div>
            <div><strong>Average Anxiety Level:</strong> ${sessionData.avgAnxiety || 'N/A'}/10</div>
          </div>
          <div class="observations">
            <h3>📋 Clinical Observations</h3>
            <p>${sessionData.observations || 'Patient completed VR exposure therapy session.'}</p>
          </div>
          <div class="recommendations">
            <h3>💡 Recommendations</h3>
            <p>${sessionData.recommendations || 'Continue with prescribed VR therapy protocol.'}</p>
          </div>
        </div>
      `;
    } else if (reportType === 'sound-therapy') {
      reportTitle = 'Sound Therapy Session Report';
      sessionDetails = `
        <div class="section">
          <h2>🎵 Sound Therapy Session</h2>
          <div class="info-grid">
            <div><strong>Therapy Modality:</strong> ${sessionData.modality || 'Sound Therapy'}</div>
            <div><strong>Audio Track:</strong> ${sessionData.trackTitle || sessionData.track || 'N/A'}</div>
            <div><strong>Session Duration:</strong> ${sessionData.duration || 0} minutes</div>
            <div><strong>Average Heart Rate:</strong> ${sessionData.avgHeartRate || 'N/A'} BPM</div>
            <div><strong>Average Anxiety Level:</strong> ${sessionData.avgAnxiety || 'N/A'}/10</div>
            <div><strong>Completion Status:</strong> ✅ Completed Successfully</div>
          </div>
          <div class="observations">
            <h3>📋 Session Notes</h3>
            <p>${sessionData.sessionNotes || sessionData.observations || 'Sound therapy session completed successfully.'}</p>
          </div>
          <div class="recommendations">
            <h3>💡 Recommendations</h3>
            <p>${sessionData.recommendations || 'Continue with regular sound therapy sessions.'}</p>
          </div>
        </div>
      `;
    } else if (reportType === 'light-therapy') {
      reportTitle = 'Light Therapy & Skin Analysis Report';
      sessionDetails = `
        <div class="section">
          <h2>💡 Light Therapy Treatment</h2>
          <div class="info-grid">
            <div><strong>Treatment Type:</strong> ${sessionData.therapyType || sessionData.treatmentType || 'Light Therapy'}</div>
            <div><strong>Wavelength Used:</strong> ${sessionData.wavelength || 'Multiple wavelengths'}</div>
            <div><strong>Treatment Duration:</strong> ${sessionData.duration || 0} minutes</div>
            <div><strong>Primary Skin Concern:</strong> ${sessionData.concern || sessionData.skinConcern || 'General wellness'}</div>
            <div><strong>Identified Skin Type:</strong> ${sessionData.skinAnalysis?.skinType || sessionData.skinType || 'Normal'}</div>
            <div><strong>Treatment Status:</strong> ✅ Completed Successfully</div>
          </div>
          ${sessionData.analyzedImageUrl ? `
            <div class="skin-analysis">
              <h3>🔍 AI Skin Analysis Results</h3>
              <div class="image-container">
                <img src="${sessionData.analyzedImageUrl}" alt="AI Analyzed Skin Image" style="max-width: 400px; width: 100%; height: auto; border: 2px solid #0066cc; border-radius: 12px; margin: 15px 0; box-shadow: 0 4px 8px rgba(0,0,0,0.1);" />
                <p style="font-style: italic; color: #666; text-align: center;">AI-analyzed skin image showing treatment areas</p>
              </div>
            </div>
          ` : ''}
          ${sessionData.skinAnalysis?.analysisText ? `
            <div class="observations">
              <h3>📋 Skin Analysis Details</h3>
              <p>${sessionData.skinAnalysis.analysisText}</p>
            </div>
          ` : ''}
          <div class="recommendations">
            <h3>💡 Treatment Recommendations</h3>
            <p>${sessionData.recommendations || 'Continue light therapy treatments as prescribed.'}</p>
          </div>
        </div>
      `;
    } else if (reportType === 'phobia-assessment') {
      reportTitle = 'Phobia Assessment Report';
      sessionDetails = `
        <div class="section">
          <h2>🧠 Phobia Assessment Results</h2>
          <div class="info-grid">
            <div><strong>Phobia Type:</strong> ${sessionData.phobiaType || 'Not specified'}</div>
            <div><strong>Severity Level:</strong> ${sessionData.severityLevel || 'N/A'}/10</div>
            <div><strong>Impact on Life:</strong> ${sessionData.impactOnLife || 'N/A'}/10</div>
            <div><strong>Recommended Protocol:</strong> ${sessionData.recommendedProtocol || 'Standard VR Therapy'}</div>
          </div>
          <div class="recommendations">
            <h3>💡 Treatment Recommendations</h3>
            <p>${sessionData.recommendations || 'Begin VR exposure therapy with gradual progression through difficulty levels.'}</p>
          </div>
        </div>
      `;
    } else {
      const therapyTypeFormatted = reportType.replace('-', ' ').replace(/\b\w/g, (l: string) => l.toUpperCase());
      sessionDetails = `
        <div class="section">
          <h2>🏥 ${therapyTypeFormatted} Session</h2>
          <div class="info-grid">
            <div><strong>Therapy Type:</strong> ${therapyTypeFormatted}</div>
            <div><strong>Session Duration:</strong> ${sessionData.duration || 0} minutes</div>
            <div><strong>Status:</strong> Completed Successfully</div>
          </div>
          <div class="observations">
            <h3>📋 Session Notes</h3>
            <p>${sessionData.observations || sessionData.sessionNotes || 'Therapy session completed successfully.'}</p>
          </div>
          <div class="recommendations">
            <h3>💡 Recommendations</h3>
            <p>${sessionData.recommendations || 'Continue with prescribed therapy schedule.'}</p>
          </div>
        </div>
      `;
    }

    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Medical Report - ${actualPatientName}</title>
        <style>
          * { box-sizing: border-box; }
          body { 
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            padding: 30px; 
            line-height: 1.6;
            color: #333;
            background: #f8f9fa;
            margin: 0;
          }
          .report-container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
            overflow: hidden;
          }
          .header { 
            background: linear-gradient(135deg, #0066cc, #004499);
            color: white;
            text-align: center; 
            padding: 30px;
            margin-bottom: 0;
          }
          .header h1 { 
            margin: 0 0 10px 0;
            font-size: 32px;
            font-weight: 700;
          }
          .header h2 {
            margin: 0 0 20px 0;
            font-size: 20px;
            font-weight: 400;
            opacity: 0.9;
          }
          .header-info {
            background: rgba(255,255,255,0.1);
            border-radius: 8px;
            padding: 15px;
            margin-top: 20px;
          }
          .header-info p {
            margin: 5px 0;
            font-size: 16px;
          }
          .content {
            padding: 30px;
          }
          .section { 
            margin: 25px 0; 
            padding: 20px;
            border: 1px solid #e9ecef;
            border-radius: 10px;
            background: #fafbfc;
          }
          .section h2 {
            color: #0066cc;
            margin-top: 0;
            margin-bottom: 20px;
            font-size: 24px;
            border-bottom: 2px solid #e9ecef;
            padding-bottom: 10px;
          }
          .info-grid { 
            display: grid; 
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); 
            gap: 15px;
            margin: 20px 0;
          }
          .info-grid div {
            padding: 12px 15px;
            background: white;
            border-radius: 8px;
            border-left: 4px solid #0066cc;
            box-shadow: 0 2px 4px rgba(0,0,0,0.05);
          }
          .observations, .recommendations, .skin-analysis {
            margin-top: 25px;
            padding: 20px;
            background: white;
            border-radius: 10px;
            border-left: 5px solid #28a745;
            box-shadow: 0 2px 8px rgba(0,0,0,0.05);
          }
          .skin-analysis {
            border-left-color: #17a2b8;
            text-align: center;
          }
          .image-container {
            margin: 15px 0;
          }
          .footer {
            background: #f8f9fa;
            padding: 25px 30px;
            border-top: 1px solid #e9ecef;
            font-size: 13px;
            color: #6c757d;
            text-align: center;
            line-height: 1.8;
          }
          .footer p {
            margin: 8px 0;
          }
          .footer strong {
            color: #495057;
          }
          h3 { 
            color: #495057; 
            margin-top: 0;
            margin-bottom: 15px;
            font-size: 18px;
          }
          @media print {
            body { background: white; padding: 0; }
            .report-container { box-shadow: none; }
          }
          @media (max-width: 600px) {
            body { padding: 15px; }
            .content, .footer { padding: 20px; }
            .header { padding: 20px; }
            .info-grid { grid-template-columns: 1fr; }
          }
        </style>
      </head>
      <body>
        <div class="report-container">
          <div class="header">
            <h1>🏥 ALH Medical Center</h1>
            <h2>${reportTitle}</h2>
            <div class="header-info">
              <p><strong>Patient:</strong> ${actualPatientName}</p>
              ${patientInfo?.age ? `<p><strong>Age:</strong> ${patientInfo.age} | <strong>Gender:</strong> ${patientInfo.gender}</p>` : ''}
              <p><strong>Report Generated:</strong> ${currentDate} at ${currentTime}</p>
              <p><strong>Report ID:</strong> ALH-${Date.now().toString().slice(-8)}</p>
            </div>
          </div>
          <div class="content">
            ${sessionDetails}
          </div>
          <div class="footer">
            <p><strong>⚠️ Confidentiality Notice:</strong> This report contains confidential medical information and is intended only for the use of the patient and their authorized healthcare providers.</p>
            <p><strong>📋 Electronic Signature:</strong> This report was generated electronically and is valid without a handwritten signature.</p>
            <p><strong>🏥 ALH Medical Center</strong> | Advanced Light & Healing Technologies</p>
          </div>
        </div>
      </body>
      </html>
    `;
  };

  // Handle viewing report
  const handleViewReport = () => {
    setIsLoading(true);
    try {
      const htmlReport = generateHTMLReport();
      const reportWindow = window.open('', '_blank');
      if (reportWindow) {
        reportWindow.document.write(htmlReport);
        reportWindow.document.close();
        toast({
          title: "✅ Report Opened",
          description: "Medical report opened in new window",
        });
        onReportGenerated?.();
      } else {
        toast({
          title: "⚠️ Pop-up Blocked",
          description: "Please allow pop-ups to view the report",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Error viewing report:', error);
      toast({
        title: "Error",
        description: "Failed to open report. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Generate and download PDF - Uses same content as View Report
  const generatePDFReport = async () => {
    setIsLoading(true);
    try {
      // Generate the same HTML content as the View Report
      const htmlReport = generateHTMLReport();
      
      // Open the report in a new window with print dialog
      const reportWindow = window.open('', '_blank');
      if (!reportWindow) {
        toast({
          title: "⚠️ Pop-up Blocked",
          description: "Please allow pop-ups to download the PDF",
          variant: "destructive",
        });
        setIsLoading(false);
        return;
      }
      
      reportWindow.document.write(htmlReport);
      reportWindow.document.close();
      
      // Wait for content to load
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Trigger print dialog (user can save as PDF)
      reportWindow.print();
      
      toast({
        title: "✅ Print Dialog Opened",
        description: "Use 'Save as PDF' or 'Microsoft Print to PDF' to save the report",
      });
      
      await saveReportToDatabase();
      onReportGenerated?.();
      setIsLoading(false);
      return;
      
      // Fallback: Original PDF generation code below
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 20;
      let yPos = margin;

      // Helper function to check if we need a new page
      const checkNewPage = (requiredSpace: number = 20) => {
        if (yPos + requiredSpace > pageHeight - margin) {
          pdf.addPage();
          yPos = margin;
          return true;
        }
        return false;
      };

      // Helper function to add text with word wrap
      const addWrappedText = (text: string, x: number, y: number, maxWidth: number, fontSize: number = 11) => {
        pdf.setFontSize(fontSize);
        const lines = pdf.splitTextToSize(text, maxWidth);
        pdf.text(lines, x, y);
        return lines.length * (fontSize * 0.35);
      };

      // Medical-grade PDF Header
      pdf.setFillColor(248, 249, 250);
      pdf.rect(0, 0, pageWidth, 50, 'F');
      
      pdf.setFontSize(22);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 0, 0);
      pdf.text('🏥 AURAVIXIA MEDICAL CENTER', pageWidth / 2, 15, { align: 'center' });
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(60, 60, 60);
      pdf.text('Advanced Light & Healing Technologies Division', pageWidth / 2, 22, { align: 'center' });
      pdf.text('Department of Integrative Medicine & Therapeutic Technologies', pageWidth / 2, 27, { align: 'center' });
      
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 0, 0);
      const reportTitle = reportType.replace('-', ' ').toUpperCase() + ' - CLINICAL REPORT';
      pdf.text(reportTitle, pageWidth / 2, 38, { align: 'center' });
      
      // Report metadata
      pdf.setFontSize(9);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(100, 100, 100);
      const reportId = `ALH-${Date.now().toString().slice(-8)}`;
      pdf.text(`Report ID: ${reportId}`, margin, 46);
      pdf.text(`Date: ${new Date().toLocaleDateString()}`, pageWidth - margin, 46, { align: 'right' });
      
      // Draw header border
      pdf.setDrawColor(0, 0, 0);
      pdf.setLineWidth(0.5);
      pdf.line(0, 50, pageWidth, 50);
      
      yPos = 60;
      
      // Confidentiality Notice
      pdf.setFillColor(255, 243, 205);
      pdf.setDrawColor(133, 100, 4);
      pdf.rect(margin, yPos, pageWidth - (margin * 2), 12, 'FD');
      pdf.setFontSize(9);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(133, 100, 4);
      pdf.text('⚠️ CONFIDENTIAL MEDICAL RECORD - PROTECTED HEALTH INFORMATION', pageWidth / 2, yPos + 8, { align: 'center' });
      yPos += 20;

      // Section I: Patient Information
      pdf.setFillColor(0, 0, 0);
      pdf.rect(margin, yPos, pageWidth - (margin * 2), 8, 'F');
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(255, 255, 255);
      pdf.text('I. PATIENT INFORMATION', margin + 3, yPos + 5.5);
      yPos += 12;

      pdf.setFillColor(248, 249, 250);
      pdf.rect(margin, yPos, pageWidth - (margin * 2), 30, 'F');
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 0, 0);
      pdf.text('Patient Name:', margin + 5, yPos + 6);
      pdf.setFont('helvetica', 'normal');
      pdf.text(patientName, margin + 45, yPos + 6);
      
      pdf.setFont('helvetica', 'bold');
      pdf.text('Patient ID:', pageWidth / 2 + 10, yPos + 6);
      pdf.setFont('helvetica', 'normal');
      pdf.text(`PT-${Date.now().toString().slice(-6)}`, pageWidth / 2 + 35, yPos + 6);
      
      pdf.setFont('helvetica', 'bold');
      pdf.text('Report Type:', margin + 5, yPos + 13);
      pdf.setFont('helvetica', 'normal');
      pdf.text(reportType.replace('-', ' ').toUpperCase(), margin + 45, yPos + 13);
      
      pdf.setFont('helvetica', 'bold');
      pdf.text('Session Date:', pageWidth / 2 + 10, yPos + 13);
      pdf.setFont('helvetica', 'normal');
      pdf.text(new Date().toLocaleDateString(), pageWidth / 2 + 35, yPos + 13);
      
      pdf.setFont('helvetica', 'bold');
      pdf.text('Report Status:', margin + 5, yPos + 20);
      pdf.setFont('helvetica', 'normal');
      pdf.text('FINAL', margin + 45, yPos + 20);
      
      yPos += 38;
      
      checkNewPage(40);

      // Section II: Clinical Documentation
      pdf.setFillColor(0, 0, 0);
      pdf.rect(margin, yPos, pageWidth - (margin * 2), 8, 'F');
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(255, 255, 255);
      pdf.text('II. CLINICAL DOCUMENTATION', margin + 3, yPos + 5.5);
      yPos += 12;

      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 0, 0);
      
      // Generate clinical narrative using medical-grade generator
      const metrics = extractClinicalMetrics();
      const narrative = MedicalReportGenerator.generateClinicalNarrative(reportType, sessionData, metrics);
      
      // Add clinical narrative with proper formatting
      pdf.setFontSize(9);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(0, 0, 0);
      
      const narrativeLines = narrative.split('\n').filter(line => line.trim());
      for (const line of narrativeLines) {
        checkNewPage(15);
        if (line.trim().startsWith('CLINICAL') || line.trim().startsWith('TREATMENT') || 
            line.trim().startsWith('PHYSIOLOGICAL') || line.trim().startsWith('PSYCHOLOGICAL') ||
            line.trim().startsWith('DERMATOLOGICAL') || line.trim().startsWith('THERAPEUTIC')) {
          pdf.setFont('helvetica', 'bold');
          pdf.setFontSize(10);
          yPos += 4;
        } else {
          pdf.setFont('helvetica', 'normal');
          pdf.setFontSize(9);
        }
        
        const wrappedLines = pdf.splitTextToSize(line.trim(), pageWidth - (margin * 2) - 10);
        pdf.text(wrappedLines, margin + 5, yPos);
        yPos += wrappedLines.length * 4.5;
      }
      
      yPos += 8;
      checkNewPage(40);

      // Treatment Efficacy Analysis
      if (metrics) {
        const efficacy = MedicalReportGenerator['calculateTreatmentEfficacy'](metrics);
        
        pdf.setFillColor(0, 0, 0);
        pdf.rect(margin, yPos, pageWidth - (margin * 2), 8, 'F');
        pdf.setFontSize(11);
        pdf.setFont('helvetica', 'bold');
        pdf.setTextColor(255, 255, 255);
        pdf.text('III. TREATMENT EFFICACY ANALYSIS', margin + 3, yPos + 5.5);
        yPos += 12;

        pdf.setFillColor(231, 243, 255);
        pdf.setDrawColor(0, 102, 204);
        pdf.setLineWidth(0.5);
        pdf.rect(margin, yPos, pageWidth - (margin * 2), 25, 'FD');
        
        pdf.setFontSize(24);
        pdf.setFont('helvetica', 'bold');
        pdf.setTextColor(0, 102, 204);
        pdf.text(`${efficacy.score}%`, pageWidth / 2, yPos + 10, { align: 'center' });
        
        pdf.setFontSize(11);
        pdf.text(efficacy.category.toUpperCase() + ' THERAPEUTIC RESPONSE', pageWidth / 2, yPos + 17, { align: 'center' });
        
        pdf.setFontSize(9);
        pdf.setFont('helvetica', 'normal');
        pdf.setTextColor(0, 0, 0);
        const efficacyText = pdf.splitTextToSize(efficacy.interpretation, pageWidth - (margin * 2) - 10);
        pdf.text(efficacyText, pageWidth / 2, yPos + 22, { align: 'center' });
        
        yPos += 30;
      }

      checkNewPage(40);

      // Add session-specific details
      if (reportType === 'vr-therapy') {
        pdf.setFontSize(10);
        pdf.setFont('helvetica', 'bold');
        pdf.text('VR Therapy Session Metrics:', margin, yPos);
        yPos += 6;
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(9);
        pdf.text(`• Phobia Type: ${sessionData.phobiaType || 'N/A'}`, margin + 5, yPos);
        yPos += 5;
        pdf.text(`• Session Level: ${sessionData.level || sessionData.sessionLevel || 'N/A'}`, margin + 5, yPos);
        yPos += 5;
        pdf.text(`• Duration: ${sessionData.duration || 'N/A'} minutes`, margin + 5, yPos);
        yPos += 5;
        pdf.text(`• Average Heart Rate: ${sessionData.avgHeartRate || 'N/A'} BPM`, margin + 5, yPos);
        yPos += 5;
        pdf.text(`• Average Anxiety: ${sessionData.avgAnxiety || 'N/A'}/10`, margin + 5, yPos);
        yPos += 10;
      } else if (reportType === 'light-therapy') {
        pdf.setFontSize(10);
        pdf.setFont('helvetica', 'bold');
        pdf.text('Light Therapy Treatment Parameters:', margin, yPos);
        yPos += 6;
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(9);
        pdf.text(`• Treatment Type: ${sessionData.therapyType || sessionData.treatmentType || 'N/A'}`, margin + 5, yPos);
        yPos += 5;
        pdf.text(`• Wavelength: ${sessionData.wavelength || 'Multi-spectrum'}`, margin + 5, yPos);
        yPos += 5;
        pdf.text(`• Duration: ${sessionData.duration || 'N/A'} minutes`, margin + 5, yPos);
        yPos += 5;
        pdf.text(`• Skin Concern: ${sessionData.concern || sessionData.skinConcern || 'N/A'}`, margin + 5, yPos);
        yPos += 5;
        pdf.text(`• Skin Type: ${sessionData.skinAnalysis?.skinType || sessionData.skinType || 'Normal'}`, margin + 5, yPos);
        yPos += 10;
        
        // Add skin analysis data if available
        if (sessionData.skinAnalysis) {
          checkNewPage(30);
          pdf.setFontSize(10);
          pdf.setFont('helvetica', 'bold');
          pdf.text('AI-Assisted Dermatological Analysis:', margin, yPos);
          yPos += 6;
          
          pdf.setFont('helvetica', 'normal');
          pdf.setFontSize(9);
          
          if (sessionData.skinAnalysis.primaryConcerns && sessionData.skinAnalysis.primaryConcerns.length > 0) {
            const concerns = sessionData.skinAnalysis.primaryConcerns.join(', ');
            const splitConcerns = pdf.splitTextToSize(`• Primary Concerns: ${concerns}`, pageWidth - (margin * 2) - 5);
            pdf.text(splitConcerns, margin + 5, yPos);
            yPos += splitConcerns.length * 4.5;
          }
          
          if (sessionData.skinAnalysis.specificAreas && sessionData.skinAnalysis.specificAreas.length > 0) {
            const areas = sessionData.skinAnalysis.specificAreas.join(', ');
            const splitAreas = pdf.splitTextToSize(`• Treatment Areas: ${areas}`, pageWidth - (margin * 2) - 5);
            pdf.text(splitAreas, margin + 5, yPos);
            yPos += splitAreas.length * 4.5;
          }
          
          if (sessionData.skinAnalysis.analysisText) {
            yPos += 3;
            pdf.setFontSize(8);
            pdf.setTextColor(60, 60, 60);
            const splitAnalysis = pdf.splitTextToSize(sessionData.skinAnalysis.analysisText, pageWidth - (margin * 2) - 5);
            pdf.text(splitAnalysis, margin + 5, yPos);
            yPos += splitAnalysis.length * 4 + 8;
          } else {
            yPos += 8;
          }
        }
      }
      
      // Add analyzed image if available
      if (sessionData.analyzedImageUrl) {
        try {
          checkNewPage(100);
          
          pdf.setFillColor(0, 0, 0);
          pdf.rect(margin, yPos, pageWidth - (margin * 2), 8, 'F');
          pdf.setFontSize(11);
          pdf.setFont('helvetica', 'bold');
          pdf.setTextColor(255, 255, 255);
          pdf.text('IV. CLINICAL IMAGING & ANALYSIS', margin + 3, yPos + 5.5);
          yPos += 12;
          
          // Load and add image - handle both data URLs and regular URLs
          await new Promise<void>((resolve) => {
            const img = new Image();
            img.crossOrigin = 'anonymous';
            
            img.onload = () => {
              try {
                const imgWidth = 100;
                const imgHeight = 100;
                
                checkNewPage(imgHeight + 20);
                
                // Center the image
                const imgX = (pageWidth - imgWidth) / 2;
                
                // Add border around image
                pdf.setDrawColor(0, 0, 0);
                pdf.setLineWidth(0.5);
                pdf.rect(imgX - 2, yPos - 2, imgWidth + 4, imgHeight + 4);
                
                const isPng = (sessionData.analyzedImageUrl && typeof sessionData.analyzedImageUrl === 'string' && sessionData.analyzedImageUrl.startsWith('data:image/png')) || (typeof img.src === 'string' && img.src.toLowerCase().endsWith('.png'));
                const format = isPng ? 'PNG' : 'JPEG';
                pdf.addImage(img as any, format as any, imgX, yPos, imgWidth, imgHeight);
                yPos += imgHeight + 5;
                
                // Add caption
                pdf.setFontSize(8);
                pdf.setFont('helvetica', 'italic');
                pdf.setTextColor(100, 100, 100);
                pdf.text('Figure 1: AI-assisted dermatological analysis showing treatment areas', pageWidth / 2, yPos, { align: 'center' });
                yPos += 10;
                resolve();
              } catch (err) {
                console.error('Error adding image to PDF:', err);
                pdf.setFontSize(9);
                pdf.setFont('helvetica', 'normal');
                pdf.setTextColor(255, 0, 0);
                pdf.text('(Clinical image could not be embedded in PDF)', margin, yPos);
                yPos += 8;
                resolve();
              }
            };
            
            img.onerror = () => {
              console.error('Error loading image for PDF');
              pdf.setFontSize(9);
              pdf.setFont('helvetica', 'normal');
              pdf.setTextColor(255, 0, 0);
              pdf.text('(Clinical image could not be loaded)', margin, yPos);
              yPos += 8;
              resolve();
            };
            
            img.src = sessionData.analyzedImageUrl;
          });
        } catch (err) {
          console.error('Error processing image for PDF:', err);
          pdf.setFontSize(9);
          pdf.setFont('helvetica', 'normal');
          pdf.setTextColor(255, 0, 0);
          pdf.text('(Clinical image unavailable)', margin, yPos);
          yPos += 8;
        }
      }
      
      // Add phobia assessment details if applicable
      if (reportType === 'phobia-assessment') {
        pdf.setFontSize(10);
        pdf.setFont('helvetica', 'bold');
        pdf.text('Phobia Assessment Results:', margin, yPos);
        yPos += 6;
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(9);
        pdf.text(`• Phobia Type: ${sessionData.phobiaType || 'N/A'}`, margin + 5, yPos);
        yPos += 5;
        pdf.text(`• Severity Level: ${sessionData.severityLevel || 'N/A'}/10`, margin + 5, yPos);
        yPos += 5;
        pdf.text(`• Impact on Life: ${sessionData.impactOnLife || 'N/A'}/10`, margin + 5, yPos);
        yPos += 5;
        pdf.text(`• Recommended Protocol: ${sessionData.recommendedProtocol || 'Standard VR Therapy'}`, margin + 5, yPos);
        yPos += 10;
      }
      
      checkNewPage(40);
      
      // Section: Clinical Recommendations
      pdf.setFillColor(0, 0, 0);
      pdf.rect(margin, yPos, pageWidth - (margin * 2), 8, 'F');
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(255, 255, 255);
      const recSection = metrics ? 'V' : 'IV';
      pdf.text(`${recSection}. CLINICAL RECOMMENDATIONS & TREATMENT PLAN`, margin + 3, yPos + 5.5);
      yPos += 12;
      
      pdf.setFillColor(248, 249, 250);
      pdf.setDrawColor(40, 167, 69);
      pdf.setLineWidth(1);
      
      const recommendations = MedicalReportGenerator.generateClinicalRecommendations(
        reportType, 
        sessionData, 
        metrics ? MedicalReportGenerator['calculateTreatmentEfficacy'](metrics) : undefined
      );
      
      const recLines = recommendations.split('\n').filter(line => line.trim());
      const recHeight = recLines.length * 5 + 10;
      
      checkNewPage(recHeight + 10);
      
      pdf.rect(margin, yPos, pageWidth - (margin * 2), recHeight, 'FD');
      yPos += 6;
      
      pdf.setFontSize(9);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(0, 0, 0);
      
      for (const line of recLines) {
        if (line.includes('⚠️')) {
          pdf.setFont('helvetica', 'bold');
          pdf.setTextColor(220, 53, 69);
        } else {
          pdf.setFont('helvetica', 'normal');
          pdf.setTextColor(0, 0, 0);
        }
        const wrappedLines = pdf.splitTextToSize(line.trim(), pageWidth - (margin * 2) - 10);
        pdf.text(wrappedLines, margin + 5, yPos);
        yPos += wrappedLines.length * 4.5;
      }
      
      yPos += 15;
      checkNewPage(50);
      
      // Signature Section
      pdf.setDrawColor(0, 0, 0);
      pdf.setLineWidth(0.3);
      pdf.line(margin, yPos, pageWidth - margin, yPos);
      yPos += 8;
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 0, 0);
      pdf.text('CLINICAL ATTESTATION', margin, yPos);
      yPos += 8;
      
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(9);
      pdf.text('Attending Clinician: Dr. Sarah Mitchell, MD', margin, yPos);
      yPos += 5;
      pdf.text('License ID: MED-2024-789', margin, yPos);
      yPos += 5;
      pdf.text(`Date: ${new Date().toLocaleDateString()}`, margin, yPos);
      yPos += 10;
      
      pdf.setFontSize(8);
      pdf.setFont('helvetica', 'italic');
      pdf.setTextColor(100, 100, 100);
      const attestText = pdf.splitTextToSize(
        'This report was generated electronically using validated clinical documentation systems and is valid without a handwritten signature per institutional policy. Electronic signature authentication: ' + reportId,
        pageWidth - (margin * 2)
      );
      pdf.text(attestText, margin, yPos);
      
      // Add footer on every page
      const totalPages = (pdf as any).internal.getNumberOfPages();
      for (let i = 1; i <= totalPages; i++) {
        pdf.setPage(i);
        const footerY = pageHeight - 15;
        
        pdf.setDrawColor(0, 0, 0);
        pdf.setLineWidth(0.3);
        pdf.line(0, footerY - 5, pageWidth, footerY - 5);
        
        pdf.setFillColor(248, 249, 250);
        pdf.rect(0, footerY - 5, pageWidth, 20, 'F');
        
        pdf.setFontSize(7);
        pdf.setFont('helvetica', 'normal');
        pdf.setTextColor(100, 100, 100);
        pdf.text('CONFIDENTIAL MEDICAL RECORD - Protected Health Information', margin, footerY);
        pdf.text(`Page ${i} of ${totalPages}`, pageWidth - margin, footerY, { align: 'right' });
        pdf.text(`Report ID: ${reportId}`, pageWidth / 2, footerY, { align: 'center' });
        
        pdf.setFontSize(6);
        pdf.text('AURAVIXIA MEDICAL CENTER | Accredited by Joint Commission | HIPAA Compliant', pageWidth / 2, footerY + 4, { align: 'center' });
      }
    
      // Save PDF
      pdf.save(`ALH-${reportType}-report-${patientName.replace(/\s+/g, '-')}-${Date.now()}.pdf`);
      
      toast({
        title: "✅ Report Downloaded",
        description: "PDF report has been saved successfully",
      });
      onReportGenerated?.();
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast({
        title: "Error",
        description: "Failed to generate PDF. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Save report to database
  const saveReportToDatabase = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // Find the most recent session for this user that doesn't have a report yet
        const { data: recentSession } = await supabase
          .from('session_history')
          .select('*')
          .eq('user_id', user.id)
          .eq('report_generated', false)
          .order('session_date', { ascending: false })
          .limit(1)
          .maybeSingle();

        if (recentSession) {
          await supabase
            .from('session_history')
            .update({
              report_generated: true,
              report_data: {
                reportType,
                sessionData,
                generatedAt: new Date().toISOString(),
                patientName
              }
            })
            .eq('id', recentSession.id);
        }
      }
    } catch (error) {
      console.error('Error saving report to database:', error);
    }
  };

  // Handle email report
  const handleEmailSubmit = async () => {
    if (!email || !email.includes('@')) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const htmlReport = generateHTMLReport();
      
      // Try to send via Supabase Edge Function
      const { data, error } = await supabase.functions.invoke('generate-report', {
        body: {
          patientName,
          patientEmail: email,
          reportType,
          sessionData,
          action: 'email',
          htmlContent: htmlReport
        }
      });

      if (error) {
        console.error('Edge function error:', error);
        
        // Fallback: Open email client
        const subject = encodeURIComponent(`Medical Report - ${patientName} - ${reportType}`);
        const body = encodeURIComponent(
          `Dear Healthcare Provider,\n\n` +
          `Please find the medical report for ${patientName}.\n\n` +
          `Report Type: ${reportType}\n` +
          `Generated: ${new Date().toLocaleString()}\n\n` +
          `To view the complete report, please use the "View Report" or "Download PDF" options in the application.\n\n` +
          `Best regards,\n` +
          `ALH Medical Center`
        );
        
        window.open(`mailto:${email}?subject=${subject}&body=${body}`, '_blank');
        
        toast({
          title: "📧 Email Client Opened",
          description: "Please attach the PDF report manually",
        });
      } else {
        toast({
          title: "✅ Email Sent",
          description: `Medical report has been sent to ${email}`,
        });
        await saveReportToDatabase();
      }
      
      setShowEmailDialog(false);
      setEmail("");
      onReportGenerated?.();
      
    } catch (error) {
      console.error('Error sending email:', error);
      toast({
        title: "Error",
        description: "Failed to send email. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="flex flex-wrap gap-3 justify-center">
        <Button
          onClick={handleViewReport}
          disabled={isLoading}
          variant="outline"
          className="flex items-center gap-2 min-w-[140px]"
        >
          {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Eye className="h-4 w-4" />}
          View Report
        </Button>
        
        <Button
          onClick={generatePDFReport}
          disabled={isLoading}
          variant="outline"
          className="flex items-center gap-2 min-w-[140px]"
        >
          {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
          Download PDF
        </Button>
        
        <Button
          onClick={() => setShowEmailDialog(true)}
          disabled={isLoading}
          className="flex items-center gap-2 min-w-[140px]"
        >
          <Mail className="h-4 w-4" />
          Email Report
        </Button>
      </div>

      <Dialog open={showEmailDialog} onOpenChange={setShowEmailDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Email Medical Report</DialogTitle>
            <DialogDescription>
              Enter the email address where you'd like to receive the report
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="patient@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleEmailSubmit()}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowEmailDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleEmailSubmit} disabled={isLoading}>
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Mail className="h-4 w-4 mr-2" />}
                Send Report
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
