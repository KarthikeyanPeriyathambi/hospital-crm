export interface Permission {
  id: string;
  module: string;
  actions: ('read' | 'write' | 'delete')[];
}

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[]; // Simplified list of modules accessible
}

export interface UserAccount {
  id: string;
  username: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive';
  lastLogin: string;
  avatarUrl?: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  module: string;
  details: string;
  timestamp: string;
  ipAddress: string;
}
