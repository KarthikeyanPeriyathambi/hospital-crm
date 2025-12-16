import { Doctor } from '../types/doctor';

export const mockDoctors: Doctor[] = [
  {
    id: '1',
    fullName: 'Dr. Sarah Wilson',
    age: 45,
    gender: 'Female',
    aadharId: '1234-5678-9012',
    email: 'sarah.wilson@hospital.com',
    phone: '+1 (555) 123-4567',
    bloodGroup: 'O+',
    address: '42 Medical Center Dr, Cityville',
    department: 'Cardiology',
    specialization: 'Interventional Cardiology',
    consultancyFee: 150,
    joiningDate: '2018-03-15',
    status: 'Active',
    qualifications: [
      { id: 'q1', degree: 'MBBS', institution: 'Harvard Medical School', year: '2005' },
      { id: 'q2', degree: 'MD', institution: 'Johns Hopkins', year: '2009' }
    ],
    schedule: [
      { day: 'Monday', startTime: '09:00', endTime: '17:00', breakStart: '13:00', breakEnd: '14:00', isAvailable: true },
      { day: 'Tuesday', startTime: '09:00', endTime: '17:00', breakStart: '13:00', breakEnd: '14:00', isAvailable: true },
      { day: 'Wednesday', startTime: '09:00', endTime: '17:00', breakStart: '13:00', breakEnd: '14:00', isAvailable: true },
      { day: 'Thursday', startTime: '09:00', endTime: '17:00', breakStart: '13:00', breakEnd: '14:00', isAvailable: true },
      { day: 'Friday', startTime: '09:00', endTime: '13:00', breakStart: '', breakEnd: '', isAvailable: true },
    ]
  },
  {
    id: '2',
    fullName: 'Dr. James Carter',
    age: 38,
    gender: 'Male',
    aadharId: '9876-5432-1098',
    email: 'james.carter@hospital.com',
    phone: '+1 (555) 987-6543',
    bloodGroup: 'A-',
    address: '15 Health Ave, Metropolis',
    department: 'Neurology',
    specialization: 'Neurosurgeon',
    consultancyFee: 200,
    joiningDate: '2020-06-01',
    status: 'On Leave',
    qualifications: [
      { id: 'q3', degree: 'MBBS', institution: 'Oxford University', year: '2008' },
      { id: 'q4', degree: 'MS', institution: 'Cambridge', year: '2012' }
    ],
    schedule: []
  }
];
