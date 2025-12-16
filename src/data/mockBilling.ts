import { Invoice } from '../types/billing';

export const mockInvoices: Invoice[] = [
  {
    id: 'INV-2023-001',
    patientId: 'P-1001',
    patientName: 'Robert Fox',
    doctorId: '1',
    doctorName: 'Dr. Sarah Wilson',
    date: '2023-10-25',
    dueDate: '2023-11-25',
    status: 'Paid',
    paymentMode: 'Card',
    items: [
      { id: '1', description: 'Cardiac Consultation', category: 'Consultation', quantity: 1, unitPrice: 150, total: 150 },
      { id: '2', description: 'ECG', category: 'Lab Test', quantity: 1, unitPrice: 50, total: 50 }
    ],
    subTotal: 200,
    taxAmount: 20,
    discountAmount: 0,
    totalAmount: 220
  },
  {
    id: 'INV-2023-002',
    patientId: 'P-1002',
    patientName: 'Eleanor Pena',
    date: '2023-10-26',
    dueDate: '2023-10-26',
    status: 'Pending',
    items: [
      { id: '1', description: 'General Ward - 3 Days', category: 'IPD', quantity: 3, unitPrice: 100, total: 300 },
      { id: '2', description: 'Pharmacy Consumables', category: 'Pharmacy', quantity: 1, unitPrice: 45, total: 45 }
    ],
    subTotal: 345,
    taxAmount: 34.5,
    discountAmount: 10,
    totalAmount: 369.5
  }
];
