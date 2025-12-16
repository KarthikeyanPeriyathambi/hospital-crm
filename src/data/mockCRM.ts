import { CommunicationLog, Feedback, Complaint } from '../types/crm';

export const mockCommLogs: CommunicationLog[] = [
  { id: 'C1', recipient: 'Robert Fox', type: 'SMS', message: 'Appointment Reminder: Tomorrow at 10 AM', status: 'Sent', timestamp: '2023-10-26 09:00' },
  { id: 'C2', recipient: 'Eleanor Pena', type: 'Email', message: 'Your Lab Report is ready', status: 'Sent', timestamp: '2023-10-26 10:30' },
  { id: 'C3', recipient: 'Jane Cooper', type: 'WhatsApp', message: 'Follow-up checkup scheduled', status: 'Pending', timestamp: '2023-10-26 11:00' },
];

export const mockFeedback: Feedback[] = [
  { id: 'F1', patientName: 'Robert Fox', rating: 5, comment: 'Excellent service by Dr. Sarah!', date: '2023-10-25', source: 'App' },
  { id: 'F2', patientName: 'Alice Smith', rating: 3, comment: 'Wait time was too long.', date: '2023-10-24', source: 'In-Person' },
];

export const mockComplaints: Complaint[] = [
  { id: 'CMP-001', complainantName: 'John Doe', subject: 'AC not working in Ward A', description: 'The air conditioning in room 102 is malfunctioning.', priority: 'High', status: 'Open', date: '2023-10-26' },
  { id: 'CMP-002', complainantName: 'Mary Jane', subject: 'Billing Error', description: 'Charged twice for consultation.', priority: 'Medium', status: 'In Progress', date: '2023-10-25', assignedTo: 'Accountant' },
];
