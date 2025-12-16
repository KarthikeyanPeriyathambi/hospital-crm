export interface Qualification {
  id: string;
  degree: string;
  institution: string;
  year: string;
}

export interface Schedule {
  day: string;
  startTime: string;
  endTime: string;
  breakStart: string;
  breakEnd: string;
  isAvailable: boolean;
}

export interface Doctor {
  id: string;
  // Personal
  fullName: string;
  age: number;
  gender: string;
  aadharId: string;
  email: string;
  phone: string;
  bloodGroup: string;
  address: string;
  photoUrl?: string;

  // Professional
  department: string;
  specialization: string;
  consultancyFee: number;
  joiningDate: string;
  status: 'Active' | 'On Leave' | 'Resigned';
  
  // Dynamic Data
  qualifications: Qualification[];
  schedule: Schedule[];
}
