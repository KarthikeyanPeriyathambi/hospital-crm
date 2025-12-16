import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '../lib/utils';
import {
  LayoutDashboard,
  Users,
  Calendar,
  Stethoscope,
  UserPlus,
  ClipboardList,
  Activity,
  FlaskConical,
  Receipt,
  Shield,
  Phone,
  Briefcase,
  Package,
  FileBarChart,
  Settings,
  UserCog,
  ChevronDown,
  ChevronRight,
  Menu,
  Pill,
  BedDouble,
  MessageSquare,
  Truck,
  Wrench
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SidebarItem {
  title: string;
  icon: React.ElementType;
  path?: string;
  subItems?: { title: string; path: string }[];
}

const sidebarItems: SidebarItem[] = [
  { title: 'Dashboard', icon: LayoutDashboard, path: '/' },
  {
    title: 'Patients',
    icon: Users,
    subItems: [
      { title: 'Add Patient', path: '/patients/add' },
      { title: 'List Patients', path: '/patients/list' },
      { title: 'Patient Visits', path: '/patients/visits' },
    ],
  },
  {
    title: 'Appointments',
    icon: Calendar,
    subItems: [
      { title: 'Add Appointment', path: '/appointments/add' },
      { title: 'List Appointments', path: '/appointments/list' },
    ],
  },
  {
    title: 'Doctors',
    icon: Stethoscope,
    subItems: [
      { title: 'Add Doctor', path: '/doctors/add' },
      { title: 'List Doctors', path: '/doctors/list' },
    ],
  },
  {
    title: 'Nurses',
    icon: UserPlus,
    subItems: [
      { title: 'Add Nurse', path: '/nurses/add' },
      { title: 'List Nurses', path: '/nurses/list' },
    ],
  },
  {
    title: 'OPD / IPD',
    icon: BedDouble,
    subItems: [
      { title: 'Bed Management', path: '/opd-ipd' },
      { title: 'New Admission', path: '/opd-ipd/admission' },
    ]
  },
  {
    title: 'Laboratory',
    icon: FlaskConical,
    subItems: [
      { title: 'Lab Dashboard', path: '/laboratory' },
      { title: 'Test Catalog', path: '/laboratory/tests' },
    ]
  },
  {
    title: 'Pharmacy',
    icon: Pill,
    subItems: [
      { title: 'Inventory', path: '/pharmacy/inventory' },
      { title: 'Add Medicine', path: '/pharmacy/add' },
      { title: 'Billing', path: '/pharmacy/billing' },
    ]
  },
  { 
    title: 'Billing & Invoices', 
    icon: Receipt, 
    subItems: [
      { title: 'All Invoices', path: '/billing' },
      { title: 'Create Invoice', path: '/billing/create' },
    ]
  },
  { 
    title: 'Insurance', 
    icon: Shield, 
    subItems: [
      { title: 'Claims List', path: '/insurance/claims' },
      { title: 'New Claim', path: '/insurance/new-claim' },
    ]
  },
  { 
    title: 'CRM & Comm.', 
    icon: MessageSquare, 
    subItems: [
      { title: 'Communication', path: '/crm/communication' },
      { title: 'Feedback & Complaints', path: '/crm/feedback' },
    ]
  },
  { 
    title: 'HR & Staff', 
    icon: Briefcase, 
    subItems: [
      { title: 'Employees', path: '/hr/employees' },
      { title: 'Payroll', path: '/hr/payroll' },
      { title: 'Leave Requests', path: '/hr/leaves' },
    ]
  },
  { 
    title: 'Inventory', 
    icon: Package, 
    subItems: [
      { title: 'Assets & Equipment', path: '/inventory/assets' },
      { title: 'Purchase Orders', path: '/inventory/orders' },
      { title: 'Suppliers', path: '/inventory/suppliers' },
    ]
  },
  { 
    title: 'Reception', 
    icon: ClipboardList, 
    path: '/reception' 
  },
  { title: 'Reports', icon: FileBarChart, path: '/reports' },
  {
    title: 'User Management',
    icon: UserCog,
    subItems: [
      { title: 'Users', path: '/users/list' },
      { title: 'Add User', path: '/users/add' },
      { title: 'Roles & Permissions', path: '/users/roles' },
      { title: 'Audit Logs', path: '/users/audit-logs' },
    ]
  },
  { title: 'Settings', icon: Settings, path: '/settings' },
];

export const Sidebar = ({ isOpen, toggleSidebar }: { isOpen: boolean; toggleSidebar: () => void }) => {
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  const handleExpand = (title: string) => {
    setExpandedItem(expandedItem === title ? null : title);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      <aside
        className={cn(
          "fixed top-0 left-0 z-30 h-screen w-64 bg-primary border-r border-primary/50 text-white transition-transform duration-300 ease-in-out md:translate-x-0 overflow-y-auto",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-white rounded-lg flex items-center justify-center text-primary font-bold">
              H
            </div>
            <span className="text-xl font-bold text-white">MediCare</span>
          </div>
          <button onClick={toggleSidebar} className="md:hidden text-white">
            <Menu className="h-6 w-6" />
          </button>
        </div>

        <nav className="p-4 space-y-1 pb-20">
          {sidebarItems.map((item) => (
            <div key={item.title}>
              {item.subItems ? (
                <div>
                  <button
                    onClick={() => handleExpand(item.title)}
                    className={cn(
                      "flex items-center justify-between w-full p-3 rounded-lg text-sm font-medium transition-colors hover:bg-white/10 text-slate-300 hover:text-white",
                      expandedItem === item.title && "bg-white/10 text-white"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="h-5 w-5" />
                      <span>{item.title}</span>
                    </div>
                    {expandedItem === item.title ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </button>
                  <AnimatePresence>
                    {expandedItem === item.title && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="pl-11 pr-2 py-1 space-y-1">
                          {item.subItems.map((sub) => (
                            <NavLink
                              key={sub.title}
                              to={sub.path}
                              className={({ isActive }) =>
                                cn(
                                  "block p-2 text-sm rounded-md transition-colors hover:text-white",
                                  isActive ? "text-white font-medium bg-secondary" : "text-slate-400"
                                )
                              }
                            >
                              {sub.title}
                            </NavLink>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <NavLink
                  to={item.path!}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 p-3 rounded-lg text-sm font-medium transition-colors hover:bg-white/10 text-slate-300 hover:text-white",
                      isActive && "bg-secondary text-white"
                    )
                  }
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.title}</span>
                </NavLink>
              )}
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
};
