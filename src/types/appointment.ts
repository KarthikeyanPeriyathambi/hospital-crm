export interface Appointment {
  id: string;
  patientId: string;
  patientName: string; // Denormalized for easier display
  doctorId: string;
  doctorName: string; // Denormalized
  date: string; // YYYY-MM-DD
  timeSlot: string; // HH:mm
  type: 'OPD' | 'Follow-up' | 'Consultation' | 'Emergency';
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  paymentMode: 'Cash' | 'Card' | 'Insurance' | 'Online';
  paymentStatus: 'Paid' | 'Pending';
  amount: number;
  notes?: string;
}
