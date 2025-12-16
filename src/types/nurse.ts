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

export interface Nurse {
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
  role: 'Head Nurse' | 'Senior Nurse' | 'Staff Nurse' | 'Assistant Nurse' | 'Intern';
  department: string;
  joiningDate: string;
  status: 'Active' | 'On Leave' | 'Resigned';
  shift: 'Morning' | 'Evening' | 'Night' | 'Rotating';
  
  // Dynamic Data
  qualifications: Qualification[];
  schedule: Schedule[];
}
