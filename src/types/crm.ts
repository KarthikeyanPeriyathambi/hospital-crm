export interface CommunicationLog {
  id: string;
  recipient: string;
  type: 'SMS' | 'Email' | 'WhatsApp';
  message: string;
  status: 'Sent' | 'Failed' | 'Pending';
  timestamp: string;
}

export interface Feedback {
  id: string;
  patientName: string;
  rating: number; // 1-5
  comment: string;
  date: string;
  source: 'Website' | 'App' | 'In-Person';
}

export interface Complaint {
  id: string;
  complainantName: string;
  subject: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High';
  status: 'Open' | 'In Progress' | 'Resolved';
  date: string;
  assignedTo?: string;
}
