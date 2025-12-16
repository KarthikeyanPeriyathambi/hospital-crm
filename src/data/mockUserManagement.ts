import { UserAccount, Role, AuditLog } from '../types/userManagement';

export const mockUsers: UserAccount[] = [
  {
    id: 'U-001',
    username: 'admin',
    email: 'admin@hospital.com',
    role: 'Administrator',
    status: 'Active',
    lastLogin: '2023-10-26 09:00:00',
  },
  {
    id: 'U-002',
    username: 'dr.sarah',
    email: 'sarah@hospital.com',
    role: 'Doctor',
    status: 'Active',
    lastLogin: '2023-10-26 08:30:00',
  },
  {
    id: 'U-003',
    username: 'nurse.emma',
    email: 'emma@hospital.com',
    role: 'Nurse',
    status: 'Active',
    lastLogin: '2023-10-25 22:00:00',
  }
];

export const mockRoles: Role[] = [
  { id: 'R-1', name: 'Administrator', description: 'Full access to all modules', permissions: ['All'] },
  { id: 'R-2', name: 'Doctor', description: 'Access to Patients, Appointments, and EMR', permissions: ['Patients', 'Appointments', 'EMR'] },
  { id: 'R-3', name: 'Nurse', description: 'Access to Ward management and Vitals', permissions: ['Patients', 'Wards'] },
  { id: 'R-4', name: 'Pharmacist', description: 'Access to Pharmacy module only', permissions: ['Pharmacy'] },
];

export const mockAuditLogs: AuditLog[] = [
  { id: 'L-1', userId: 'U-001', userName: 'admin', action: 'User Login', module: 'Auth', details: 'Logged in successfully', timestamp: '2023-10-26 09:00:00', ipAddress: '192.168.1.1' },
  { id: 'L-2', userId: 'U-002', userName: 'dr.sarah', action: 'View Patient', module: 'Patients', details: 'Viewed profile of Robert Fox', timestamp: '2023-10-26 08:45:00', ipAddress: '192.168.1.5' },
  { id: 'L-3', userId: 'U-001', userName: 'admin', action: 'Update Stock', module: 'Pharmacy', details: 'Added 500 units of Paracetamol', timestamp: '2023-10-25 14:20:00', ipAddress: '192.168.1.1' },
];
