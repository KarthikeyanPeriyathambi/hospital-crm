import { InsuranceClaim } from '../types/insurance';

export const mockClaims: InsuranceClaim[] = [
  {
    id: 'CLM-9988',
    patientId: 'P-1001',
    patientName: 'Robert Fox',
    policyNumber: 'BC-99887766',
    providerName: 'BlueCross',
    diagnosis: 'Acute Cardiac Arrest',
    admissionDate: '2023-10-20',
    dischargeDate: '2023-10-24',
    claimAmount: 5000,
    status: 'Pending',
    submissionDate: '2023-10-25',
    lastUpdated: '2023-10-25',
    documents: ['Discharge Summary.pdf', 'Final Bill.pdf']
  },
  {
    id: 'CLM-7766',
    patientId: 'P-1005',
    patientName: 'Jane Cooper',
    policyNumber: 'AET-112233',
    providerName: 'Aetna',
    diagnosis: 'Viral Fever',
    claimAmount: 1200,
    approvedAmount: 1000,
    status: 'Approved',
    submissionDate: '2023-10-15',
    lastUpdated: '2023-10-18',
    documents: ['Bill.pdf']
  }
];
