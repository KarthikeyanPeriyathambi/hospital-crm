import { Equipment, Supplier, PurchaseOrder } from '../types/inventory';

export const mockEquipment: Equipment[] = [
  { id: 'EQ-001', name: 'MRI Scanner', model: 'Magnetom Vida', serialNumber: 'SN-998877', manufacturer: 'Siemens', purchaseDate: '2020-01-15', warrantyExpiry: '2025-01-15', status: 'Operational', department: 'Radiology', lastServiceDate: '2023-06-01' },
  { id: 'EQ-002', name: 'Ventilator', model: 'Servo-U', serialNumber: 'SN-112233', manufacturer: 'Getinge', purchaseDate: '2021-05-20', warrantyExpiry: '2024-05-20', status: 'Maintenance', department: 'ICU', lastServiceDate: '2023-10-01' },
];

export const mockSuppliers: Supplier[] = [
  { id: 'SUP-001', name: 'MedTech Solutions', contactPerson: 'David Miller', phone: '555-9988', email: 'sales@medtech.com', address: '123 Tech Park, NY', category: 'Medical Devices' },
  { id: 'SUP-002', name: 'PharmaPlus', contactPerson: 'Sarah Jenkins', phone: '555-7766', email: 'orders@pharmaplus.com', address: '456 Drug St, NJ', category: 'Pharmaceuticals' },
];

export const mockPurchaseOrders: PurchaseOrder[] = [
  { id: 'PO-1001', supplierId: 'SUP-002', supplierName: 'PharmaPlus', orderDate: '2023-10-20', expectedDelivery: '2023-10-27', items: [{ itemName: 'Paracetamol', quantity: 1000, unitPrice: 0.5 }, { itemName: 'Syringes', quantity: 500, unitPrice: 0.2 }], totalAmount: 600, status: 'Ordered' },
];
