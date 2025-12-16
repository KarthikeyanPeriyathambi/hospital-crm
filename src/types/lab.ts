export interface LabTest {
  id: string;
  code: string;
  name: string;
  category: 'Hematology' | 'Biochemistry' | 'Microbiology' | 'Pathology' | 'Radiology';
  price: number;
  turnaroundTime: string; // e.g., "24 hours"
  normalRange?: string;
  units?: string;
}

export interface LabRequest {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  testId: string;
  testName: string;
  requestDate: string;
  priority: 'Normal' | 'Urgent';
  status: 'Pending' | 'In Progress' | 'Completed' | 'Cancelled';
  result?: string; // Simple result summary or JSON string
  reportUrl?: string; // Link to PDF
  technicianName?: string;
  completionDate?: string;
}
