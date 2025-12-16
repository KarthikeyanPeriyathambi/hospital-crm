import { Bed, Ward, IpdAdmission } from '../types/ipd';

export const mockWards: Ward[] = [
  { id: 'W-001', name: 'General Ward Male', type: 'General', floor: '1st Floor', totalBeds: 10 },
  { id: 'W-002', name: 'General Ward Female', type: 'General', floor: '1st Floor', totalBeds: 10 },
  { id: 'W-003', name: 'ICU', type: 'ICU', floor: '2nd Floor', totalBeds: 5 },
  { id: 'W-004', name: 'Private Suites', type: 'Private', floor: '3rd Floor', totalBeds: 8 },
];

export const mockBeds: Bed[] = [
  // ICU Beds
  { id: 'B-ICU-01', number: 'ICU-01', wardId: 'W-003', type: 'ICU', status: 'Occupied', pricePerDay: 500 },
  { id: 'B-ICU-02', number: 'ICU-02', wardId: 'W-003', type: 'ICU', status: 'Available', pricePerDay: 500 },
  { id: 'B-ICU-03', number: 'ICU-03', wardId: 'W-003', type: 'Ventilator', status: 'Maintenance', pricePerDay: 800 },
  // General Beds
  { id: 'B-GM-01', number: 'GM-01', wardId: 'W-001', type: 'General', status: 'Occupied', pricePerDay: 50 },
  { id: 'B-GM-02', number: 'GM-02', wardId: 'W-001', type: 'General', status: 'Available', pricePerDay: 50 },
  { id: 'B-GM-03', number: 'GM-03', wardId: 'W-001', type: 'General', status: 'Available', pricePerDay: 50 },
  // Private Beds
  { id: 'B-PV-01', number: 'PV-01', wardId: 'W-004', type: 'Private', status: 'Occupied', pricePerDay: 200 },
  { id: 'B-PV-02', number: 'PV-02', wardId: 'W-004', type: 'Private', status: 'Available', pricePerDay: 200 },
];

export const mockAdmissions: IpdAdmission[] = [
  {
    id: 'ADM-1001',
    patientId: 'P-1001',
    patientName: 'Robert Fox',
    doctorId: '1',
    doctorName: 'Dr. Sarah Wilson',
    bedId: 'B-ICU-01',
    wardId: 'W-003',
    admissionDate: '2023-10-20',
    status: 'Admitted',
    diagnosis: 'Acute Cardiac Arrest',
    emergencyContact: '+1 555-0123',
    notes: 'Patient requires constant monitoring.',
    nursingNotes: [
      { id: 'NN-1', date: '2023-10-20', time: '10:00', nurseName: 'Emma Thompson', note: 'Patient admitted. Vitals stable.' },
      { id: 'NN-2', date: '2023-10-21', time: '08:00', nurseName: 'Emma Thompson', note: 'Morning medication administered.' }
    ],
    treatmentChart: [
      { 
        id: 'DT-1', date: '2023-10-21', time: '09:00', 
        vitals: { bp: '120/80', temp: '98.6', pulse: '72', spo2: '98' },
        medicationsGiven: ['Aspirin', 'Atorvastatin'],
        instructions: 'Monitor BP every 2 hours'
      }
    ]
  },
  {
    id: 'ADM-1002',
    patientId: 'P-1005',
    patientName: 'Jane Cooper',
    doctorId: '2',
    doctorName: 'Dr. James Carter',
    bedId: 'B-GM-01',
    wardId: 'W-001',
    admissionDate: '2023-10-22',
    status: 'Admitted',
    diagnosis: 'Viral Fever',
    emergencyContact: '+1 555-0199',
    notes: 'IV Fluids started.',
    nursingNotes: [],
    treatmentChart: []
  }
];
