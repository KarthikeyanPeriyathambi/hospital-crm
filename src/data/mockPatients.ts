import { Patient } from '../types/patient';

export const mockPatients: Patient[] = [
  {
    id: 'P-1001',
    fullName: 'Robert Fox',
    gender: 'Male',
    dob: '1985-04-12',
    age: 39,
    phone: '+1 (555) 999-8888',
    email: 'robert.fox@example.com',
    address: '4528 Woodland Ave, Somewhere, NY',
    bloodGroup: 'A+',
    allergies: ['Penicillin', 'Peanuts'],
    chronicDiseases: ['Hypertension'],
    primaryDoctorId: '1', // Dr. Sarah Wilson
    paymentMode: 'Insurance',
    insuranceProvider: 'BlueCross',
    insuranceId: 'BC-99887766',
    emergencyContactName: 'Jenny Fox',
    emergencyContactPhone: '+1 (555) 111-2222',
    emergencyContactRelation: 'Wife',
    familyMembers: [
      { id: 'f1', name: 'Jenny Fox', relation: 'Wife', phone: '+1 (555) 111-2222', age: 35 },
      { id: 'f2', name: 'Timmy Fox', relation: 'Son', phone: '', age: 8 }
    ],
    registrationDate: '2023-01-15',
    medicalHistory: [
      { id: 'h1', condition: 'Hypertension', diagnosisDate: '2020-05-10', status: 'Managed', notes: 'Taking daily medication' }
    ],
    surgeries: [
      { id: 's1', procedureName: 'Appendectomy', date: '2015-08-20', surgeon: 'Dr. Smith' }
    ],
    currentMedications: [
      { id: 'm1', name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', startDate: '2020-05-11' }
    ],
    visits: [
      {
        id: 'v1',
        patientId: 'P-1001',
        date: '2023-10-10',
        doctorName: 'Dr. Sarah Wilson',
        visitReason: 'Regular Checkup',
        type: 'OPD',
        vitals: {
          bloodPressure: '120/80',
          heartRate: 72,
          temperature: 98.6,
          respiratoryRate: 16,
          weight: 78,
          height: 175,
          oxygenSaturation: 98
        },
        diagnosis: 'Stable condition',
        prescription: 'Continue current medication',
        labTests: ['Lipid Profile'],
        notes: 'Patient is doing well. BP is under control.'
      }
    ],
    documents: [
      { id: 'd1', name: 'Previous Lab Report', type: 'PDF', date: '2023-01-15', url: '#' },
      { id: 'd2', name: 'Insurance Card', type: 'JPG', date: '2023-01-15', url: '#' }
    ]
  },
  {
    id: 'P-1002',
    fullName: 'Eleanor Pena',
    gender: 'Female',
    dob: '1992-09-28',
    age: 31,
    phone: '+1 (555) 777-6666',
    email: 'eleanor.p@example.com',
    address: '8921 Sunset Blvd, Los Angeles, CA',
    bloodGroup: 'O-',
    allergies: [],
    chronicDiseases: [],
    primaryDoctorId: '',
    paymentMode: 'Self-Pay',
    emergencyContactName: 'Mark Pena',
    emergencyContactPhone: '+1 (555) 333-4444',
    emergencyContactRelation: 'Brother',
    familyMembers: [],
    registrationDate: '2023-06-20',
    medicalHistory: [],
    surgeries: [],
    currentMedications: [],
    visits: [],
    documents: []
  }
];
