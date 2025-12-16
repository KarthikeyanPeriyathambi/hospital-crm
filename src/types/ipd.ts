export interface Bed {
  id: string;
  number: string;
  wardId: string;
  type: 'General' | 'Semi-Private' | 'Private' | 'ICU' | 'Ventilator';
  status: 'Available' | 'Occupied' | 'Maintenance';
  pricePerDay: number;
}

export interface Ward {
  id: string;
  name: string;
  type: string;
  floor: string;
  totalBeds: number;
}

export interface NursingNote {
  id: string;
  date: string;
  time: string;
  nurseName: string;
  note: string;
}

export interface DailyTreatment {
  id: string;
  date: string;
  time: string;
  vitals: {
    bp: string;
    temp: string;
    pulse: string;
    spo2: string;
  };
  medicationsGiven: string[]; // e.g., ["Paracetamol", "Saline"]
  instructions: string;
}

export interface IpdAdmission {
  id: string;
  patientId: string;
  patientName: string; 
  doctorId: string;
  doctorName: string; 
  bedId: string;
  wardId: string;
  admissionDate: string;
  dischargeDate?: string;
  diagnosis: string;
  status: 'Admitted' | 'Discharged';
  emergencyContact: string;
  notes: string;
  
  // Sub-records
  nursingNotes: NursingNote[];
  treatmentChart: DailyTreatment[];
}
