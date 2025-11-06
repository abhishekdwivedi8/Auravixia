// Patient Demographics Service
// Handles storing and retrieving patient demographic information

export interface PatientDemographics {
  fullName: string;
  dateOfBirth: string;
  age: string;
  gender: string;
  bloodGroup: string;
  height: string;
  weight: string;
  bmi: string;
  phone: string;
  email: string;
  address: string;
  emergencyContact: string;
  emergencyPhone: string;
  allergies: string;
  currentMedications: string;
  chronicConditions: string;
  insuranceProvider: string;
  insuranceNumber: string;
  primaryPhysician: string;
  physicianPhone: string;
  lastUpdated?: string;
}

const DEMOGRAPHICS_KEY = 'patient_demographics';

export const demographicsService = {
  // Save demographics to localStorage
  saveDemographics: (demographics: PatientDemographics): void => {
    try {
      const dataToSave = {
        ...demographics,
        lastUpdated: new Date().toISOString()
      };
      localStorage.setItem(DEMOGRAPHICS_KEY, JSON.stringify(dataToSave));
      console.log('Demographics saved successfully');
    } catch (error) {
      console.error('Error saving demographics:', error);
      throw error;
    }
  },

  // Get demographics from localStorage
  getDemographics: (): PatientDemographics | null => {
    try {
      const data = localStorage.getItem(DEMOGRAPHICS_KEY);
      if (!data) return null;
      return JSON.parse(data);
    } catch (error) {
      console.error('Error loading demographics:', error);
      return null;
    }
  },

  // Clear demographics
  clearDemographics: (): void => {
    try {
      localStorage.removeItem(DEMOGRAPHICS_KEY);
      console.log('Demographics cleared');
    } catch (error) {
      console.error('Error clearing demographics:', error);
    }
  },

  // Calculate BMI from height and weight
  calculateBMI: (heightCm: string, weightKg: string): string => {
    const height = parseFloat(heightCm);
    const weight = parseFloat(weightKg);
    
    if (!height || !weight || height <= 0 || weight <= 0) {
      return '';
    }
    
    // BMI = weight (kg) / (height (m))^2
    const heightM = height / 100;
    const bmi = weight / (heightM * heightM);
    return bmi.toFixed(1);
  },

  // Get patient name for reports
  getPatientName: (): string => {
    const demographics = demographicsService.getDemographics();
    return demographics?.fullName || 'Patient';
  },

  // Get formatted patient info for reports
  getPatientInfoForReport: () => {
    const demographics = demographicsService.getDemographics();
    if (!demographics) return null;

    return {
      name: demographics.fullName || 'Patient',
      age: demographics.age || 'N/A',
      gender: demographics.gender || 'N/A',
      dateOfBirth: demographics.dateOfBirth || 'N/A',
      bloodGroup: demographics.bloodGroup || 'N/A',
      phone: demographics.phone || 'N/A',
      email: demographics.email || 'N/A',
      address: demographics.address || 'N/A',
      allergies: demographics.allergies || 'None reported',
      currentMedications: demographics.currentMedications || 'None reported',
      chronicConditions: demographics.chronicConditions || 'None reported',
      emergencyContact: demographics.emergencyContact || 'N/A',
      emergencyPhone: demographics.emergencyPhone || 'N/A',
      insuranceProvider: demographics.insuranceProvider || 'N/A',
      insuranceNumber: demographics.insuranceNumber || 'N/A',
      primaryPhysician: demographics.primaryPhysician || 'N/A',
      physicianPhone: demographics.physicianPhone || 'N/A'
    };
  }
};
