export interface MedicalHistory {
  id: string;
  condition: string;
  diagnosisDate: string;
  status: 'Active' | 'Cured' | 'Managed';
  notes?: string;
}

export interface Surgery {
  id: string;
  procedureName: string;
  date: string;
  surgeon?: string;
  notes?: string;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  startDate: string;
  endDate?: string;
}

export interface VitalSigns {
  bloodPressure: string;
  heartRate: number;
  temperature: number;
  respiratoryRate: number;
  weight: number;
  height: number;
  oxygenSaturation: number;
}

export interface PatientVisit {
  id: string;
  patientId: string;
  date: string;
  doctorName: string;
  visitReason: string;
  vitals: VitalSigns;
  diagnosis: string;
  prescription: string;
  labTests: string[];
  notes: string;
  type: 'OPD' | 'IPD' | 'Emergency';
}

export interface PatientDocument {
  id: string;
  name: string;
  type: string;
  date: string;
  url?: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  phone: string;
  age?: number;
}

export interface Patient {
  id: string;
  // Demographics
  fullName: string;
  gender: 'Male' | 'Female' | 'Other';
  dob: string;
  age: number;
  phone: string;
  email: string;
  address: string;
  photoUrl?: string;
  
  // Medical Info
  bloodGroup: string;
  allergies: string[]; // Keep as array of strings for simple tags
  chronicDiseases: string[]; // Keep as array of strings for simple tags
  primaryDoctorId?: string; // Link to Doctor Module
  
  // Insurance & Payment
  paymentMode: 'Insurance' | 'Self-Pay';
  insuranceProvider?: string;
  insuranceId?: string;
  
  // Family & Emergency
  emergencyContactName: string;
  emergencyContactPhone: string;
  emergencyContactRelation: string;
  familyMembers: FamilyMember[];
  
  // Detailed Records
  medicalHistory: MedicalHistory[];
  surgeries: Surgery[];
  currentMedications: Medication[];
  visits: PatientVisit[];
  documents: PatientDocument[];
  
  registrationDate: string;
}
