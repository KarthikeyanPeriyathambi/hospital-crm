export interface InsuranceClaim {
  id: string;
  patientId: string;
  patientName: string;
  policyNumber: string;
  providerName: string; // TPA
  diagnosis: string;
  admissionDate?: string;
  dischargeDate?: string;
  claimAmount: number;
  approvedAmount?: number;
  status: 'Pending' | 'Approved' | 'Rejected' | 'More Info Required';
  submissionDate: string;
  lastUpdated: string;
  documents: string[]; // URLs or names
  remarks?: string;
}
