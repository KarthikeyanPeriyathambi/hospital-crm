import { Employee, LeaveRequest, PayrollRecord } from '../types/hr';

export const mockEmployees: Employee[] = [
  { id: 'E-001', fullName: 'Mark Wilson', role: 'Receptionist', department: 'Front Desk', email: 'mark@hospital.com', phone: '555-0101', joiningDate: '2022-01-15', salary: 3000, status: 'Active' },
  { id: 'E-002', fullName: 'Lisa Ray', role: 'HR Manager', department: 'HR', email: 'lisa@hospital.com', phone: '555-0102', joiningDate: '2021-05-20', salary: 5000, status: 'Active' },
  { id: 'E-003', fullName: 'Tom Cook', role: 'Technician', department: 'Laboratory', email: 'tom@hospital.com', phone: '555-0103', joiningDate: '2023-03-10', salary: 3500, status: 'On Leave' },
];

export const mockLeaves: LeaveRequest[] = [
  { id: 'L-1', employeeId: 'E-003', employeeName: 'Tom Cook', type: 'Sick', startDate: '2023-10-26', endDate: '2023-10-28', reason: 'Viral Fever', status: 'Approved' },
  { id: 'L-2', employeeId: 'E-001', employeeName: 'Mark Wilson', type: 'Vacation', startDate: '2023-11-01', endDate: '2023-11-05', reason: 'Family Trip', status: 'Pending' },
];

export const mockPayroll: PayrollRecord[] = [
  { id: 'PAY-001', employeeId: 'E-001', employeeName: 'Mark Wilson', month: 'September 2023', basicSalary: 3000, allowances: 200, deductions: 100, netSalary: 3100, status: 'Paid', paymentDate: '2023-09-30' },
  { id: 'PAY-002', employeeId: 'E-002', employeeName: 'Lisa Ray', month: 'September 2023', basicSalary: 5000, allowances: 500, deductions: 200, netSalary: 5300, status: 'Paid', paymentDate: '2023-09-30' },
];
