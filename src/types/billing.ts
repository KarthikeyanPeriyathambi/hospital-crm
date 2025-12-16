export interface InvoiceItem {
  id: string;
  description: string;
  category: 'Consultation' | 'Lab Test' | 'Pharmacy' | 'IPD' | 'Other';
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Invoice {
  id: string;
  patientId: string;
  patientName: string;
  doctorId?: string;
  doctorName?: string;
  date: string;
  dueDate: string;
  items: InvoiceItem[];
  subTotal: number;
  taxAmount: number;
  discountAmount: number;
  totalAmount: number;
  status: 'Paid' | 'Pending' | 'Overdue' | 'Draft';
  paymentMode?: 'Cash' | 'Card' | 'Insurance' | 'Online';
  notes?: string;
}
