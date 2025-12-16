import { LabTest, LabRequest } from '../types/lab';

export const mockLabTests: LabTest[] = [
  { id: 'T-001', code: 'CBC', name: 'Complete Blood Count', category: 'Hematology', price: 20, turnaroundTime: '12 hours', normalRange: 'N/A' },
  { id: 'T-002', code: 'LIPID', name: 'Lipid Profile', category: 'Biochemistry', price: 45, turnaroundTime: '24 hours' },
  { id: 'T-003', code: 'BSL-F', name: 'Blood Sugar Fasting', category: 'Biochemistry', price: 10, turnaroundTime: '4 hours', normalRange: '70-100 mg/dL', units: 'mg/dL' },
  { id: 'T-004', code: 'XR-CHEST', name: 'X-Ray Chest PA View', category: 'Radiology', price: 35, turnaroundTime: '2 hours' },
  { id: 'T-005', code: 'URINE-R', name: 'Urine Routine', category: 'Pathology', price: 15, turnaroundTime: '6 hours' },
];

export const mockLabRequests: LabRequest[] = [
  {
    id: 'REQ-1001',
    patientId: 'P-1001',
    patientName: 'Robert Fox',
    doctorId: '1',
    doctorName: 'Dr. Sarah Wilson',
    testId: 'T-001',
    testName: 'Complete Blood Count',
    requestDate: '2023-10-25',
    priority: 'Normal',
    status: 'Completed',
    result: 'Hemoglobin: 14.5, WBC: 7500',
    completionDate: '2023-10-25',
    technicianName: 'Tech. Mike'
  },
  {
    id: 'REQ-1002',
    patientId: 'P-1001',
    patientName: 'Robert Fox',
    doctorId: '1',
    doctorName: 'Dr. Sarah Wilson',
    testId: 'T-002',
    testName: 'Lipid Profile',
    requestDate: '2023-10-26',
    priority: 'Urgent',
    status: 'Pending'
  },
  {
    id: 'REQ-1003',
    patientId: 'P-1002',
    patientName: 'Eleanor Pena',
    doctorId: '2',
    doctorName: 'Dr. James Carter',
    testId: 'T-004',
    testName: 'X-Ray Chest PA View',
    requestDate: '2023-10-26',
    priority: 'Normal',
    status: 'In Progress'
  }
];
