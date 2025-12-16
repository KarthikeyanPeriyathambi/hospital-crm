import { Nurse } from '../types/nurse';

export const mockNurses: Nurse[] = [
  {
    id: '1',
    fullName: 'Emma Thompson',
    age: 32,
    gender: 'Female',
    aadharId: '4567-8901-2345',
    email: 'emma.t@hospital.com',
    phone: '+1 (555) 234-5678',
    bloodGroup: 'B+',
    address: '789 Pine St, Cityville',
    department: 'ICU',
    role: 'Head Nurse',
    joiningDate: '2019-05-20',
    status: 'Active',
    shift: 'Morning',
    qualifications: [
      { id: 'n1', degree: 'B.Sc Nursing', institution: 'City Medical College', year: '2015' }
    ],
    schedule: [
      { day: 'Monday', startTime: '07:00', endTime: '15:00', breakStart: '11:00', breakEnd: '11:30', isAvailable: true },
      { day: 'Tuesday', startTime: '07:00', endTime: '15:00', breakStart: '11:00', breakEnd: '11:30', isAvailable: true },
      { day: 'Wednesday', startTime: '07:00', endTime: '15:00', breakStart: '11:00', breakEnd: '11:30', isAvailable: true },
      { day: 'Thursday', startTime: '07:00', endTime: '15:00', breakStart: '11:00', breakEnd: '11:30', isAvailable: true },
      { day: 'Friday', startTime: '07:00', endTime: '15:00', breakStart: '11:00', breakEnd: '11:30', isAvailable: true },
    ]
  },
  {
    id: '2',
    fullName: 'John Davis',
    age: 28,
    gender: 'Male',
    aadharId: '5678-9012-3456',
    email: 'john.d@hospital.com',
    phone: '+1 (555) 345-6789',
    bloodGroup: 'O-',
    address: '321 Oak Ave, Metropolis',
    department: 'Emergency',
    role: 'Staff Nurse',
    joiningDate: '2021-08-15',
    status: 'Active',
    shift: 'Night',
    qualifications: [
      { id: 'n2', degree: 'Diploma in Nursing', institution: 'State Nursing School', year: '2018' }
    ],
    schedule: [
      { day: 'Monday', startTime: '22:00', endTime: '06:00', breakStart: '02:00', breakEnd: '02:30', isAvailable: true },
      { day: 'Tuesday', startTime: '22:00', endTime: '06:00', breakStart: '02:00', breakEnd: '02:30', isAvailable: true },
      { day: 'Wednesday', startTime: '22:00', endTime: '06:00', breakStart: '02:00', breakEnd: '02:30', isAvailable: true },
      { day: 'Thursday', startTime: '22:00', endTime: '06:00', breakStart: '02:00', breakEnd: '02:30', isAvailable: true },
      { day: 'Friday', startTime: '22:00', endTime: '06:00', breakStart: '02:00', breakEnd: '02:30', isAvailable: true },
    ]
  }
];
