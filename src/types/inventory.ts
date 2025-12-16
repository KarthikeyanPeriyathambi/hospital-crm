export interface Equipment {
  id: string;
  name: string;
  model: string;
  serialNumber: string;
  manufacturer: string;
  purchaseDate: string;
  warrantyExpiry: string;
  status: 'Operational' | 'Maintenance' | 'Broken';
  department: string;
  lastServiceDate?: string;
}

export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  category: string; // e.g., "Medical Devices", "Pharma"
}

export interface PurchaseOrder {
  id: string;
  supplierId: string;
  supplierName: string;
  orderDate: string;
  expectedDelivery: string;
  items: { itemName: string; quantity: number; unitPrice: number }[];
  totalAmount: number;
  status: 'Draft' | 'Ordered' | 'Received' | 'Cancelled';
}
