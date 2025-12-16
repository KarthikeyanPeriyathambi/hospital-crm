import { Medicine, PharmacyBill } from '../types/pharmacy';

export const mockMedicines: Medicine[] = [
  {
    id: 'MED-001',
    name: 'Paracetamol 500mg',
    genericName: 'Acetaminophen',
    category: 'Analgesic',
    manufacturer: 'PharmaCorp',
    batchNo: 'B-2023-001',
    expiryDate: '2025-12-31',
    price: 5.00,
    stockQuantity: 500,
    reorderLevel: 100,
    location: 'Shelf A-1'
  },
  {
    id: 'MED-002',
    name: 'Amoxicillin 250mg',
    genericName: 'Amoxicillin',
    category: 'Antibiotic',
    manufacturer: 'MediLife',
    batchNo: 'B-2023-045',
    expiryDate: '2024-06-30', // Near expiry
    price: 12.50,
    stockQuantity: 45, // Low stock
    reorderLevel: 50,
    location: 'Shelf B-3'
  },
  {
    id: 'MED-003',
    name: 'Cetirizine 10mg',
    genericName: 'Cetirizine',
    category: 'Antihistamine',
    manufacturer: 'AllergyCare',
    batchNo: 'B-2023-089',
    expiryDate: '2026-01-15',
    price: 3.00,
    stockQuantity: 200,
    reorderLevel: 50,
    location: 'Shelf A-2'
  },
  {
    id: 'MED-004',
    name: 'Metformin 500mg',
    genericName: 'Metformin',
    category: 'Antidiabetic',
    manufacturer: 'DiabetoFix',
    batchNo: 'B-2022-999',
    expiryDate: '2023-12-01', // Expired
    price: 8.00,
    stockQuantity: 10,
    reorderLevel: 30,
    location: 'Shelf C-1'
  }
];

export const mockBills: PharmacyBill[] = [
  {
    id: 'INV-1001',
    patientId: 'P-1001',
    patientName: 'Robert Fox',
    doctorName: 'Dr. Sarah Wilson',
    items: [
      { medicineId: 'MED-001', medicineName: 'Paracetamol 500mg', batchNo: 'B-2023-001', quantity: 2, price: 5.00, total: 10.00 }
    ],
    subTotal: 10.00,
    tax: 1.00,
    discount: 0,
    grandTotal: 11.00,
    paymentMode: 'Cash',
    date: '2023-10-25',
    status: 'Paid'
  }
];
