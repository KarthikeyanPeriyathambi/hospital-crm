export interface Medicine {
  id: string;
  name: string;
  genericName: string;
  category: string;
  manufacturer: string;
  batchNo: string;
  expiryDate: string;
  price: number;
  stockQuantity: number;
  reorderLevel: number;
  location: string; // e.g., Shelf A-1
}

export interface BillItem {
  medicineId: string;
  medicineName: string;
  batchNo: string;
  quantity: number;
  price: number;
  total: number;
}

export interface PharmacyBill {
  id: string;
  patientId: string;
  patientName: string;
  doctorName: string;
  items: BillItem[];
  subTotal: number;
  tax: number;
  discount: number;
  grandTotal: number;
  paymentMode: 'Cash' | 'Card' | 'UPI' | 'Insurance';
  date: string;
  status: 'Paid' | 'Pending' | 'Cancelled';
}
