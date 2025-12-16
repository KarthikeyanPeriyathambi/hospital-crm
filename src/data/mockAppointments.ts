import { Appointment } from '../types/appointment';
import { addDays, format } from 'date-fns';

const today = new Date();

export const mockAppointments: Appointment[] = [
  {
    id: 'APT-1001',
    patientId: 'P-1001',
    patientName: 'Robert Fox',
    doctorId: '1',
    doctorName: 'Dr. Sarah Wilson',
    date: format(today, 'yyyy-MM-dd'),
    timeSlot: '09:30',
    type: 'OPD',
    status: 'Confirmed',
    paymentMode: 'Insurance',
    paymentStatus: 'Pending',
    amount: 150,
    notes: 'Regular cardiac checkup'
  },
  {
    id: 'APT-1002',
    patientId: 'P-1002',
    patientName: 'Eleanor Pena',
    doctorId: '2',
    doctorName: 'Dr. James Carter',
    date: format(today, 'yyyy-MM-dd'),
    timeSlot: '11:00',
    type: 'Consultation',
    status: 'Pending',
    paymentMode: 'Cash',
    paymentStatus: 'Paid',
    amount: 200,
    notes: 'Neurology consultation'
  },
  {
    id: 'APT-1003',
    patientId: 'P-1001',
    patientName: 'Robert Fox',
    doctorId: '1',
    doctorName: 'Dr. Sarah Wilson',
    date: format(addDays(today, 1), 'yyyy-MM-dd'),
    timeSlot: '14:00',
    type: 'Follow-up',
    status: 'Confirmed',
    paymentMode: 'Insurance',
    paymentStatus: 'Pending',
    amount: 100
  },
  {
    id: 'APT-1004',
    patientId: 'P-1005',
    patientName: 'Jane Cooper',
    doctorId: '1',
    doctorName: 'Dr. Sarah Wilson',
    date: format(addDays(today, 2), 'yyyy-MM-dd'),
    timeSlot: '10:00',
    type: 'OPD',
    status: 'Cancelled',
    paymentMode: 'Card',
    paymentStatus: 'Paid',
    amount: 150,
    notes: 'Patient requested reschedule'
  }
];
