import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { AdminDashboard } from '../../components/dashboard/AdminDashboard';
import { DoctorDashboard } from '../../components/dashboard/DoctorDashboard';
import { ReceptionDashboard } from '../../components/dashboard/ReceptionDashboard';
import { LabTechnicianDashboard } from '../../components/dashboard/LabTechnicianDashboard';

export const DashboardHome = () => {
  const user = useSelector((state: RootState) => state.auth.user);

  // Default to Admin dashboard if no user or role not matched (for demo purposes)
  // In a real app, you might redirect to login or show a specific default
  const role = user?.role || 'Admin';

  switch (role) {
    case 'Admin':
      return <AdminDashboard />;
    case 'Doctor':
      return <DoctorDashboard />;
    case 'Reception':
      return <ReceptionDashboard />;
    case 'Nurse':
      // Reuse Reception or Doctor dashboard for Nurse for now, or create specific
      return <ReceptionDashboard />; 
    case 'Accountant':
      // Could reuse Admin or specific
      return <AdminDashboard />;
    case 'Lab Technician': // Ensure this matches your role string exactly
      return <LabTechnicianDashboard />;
    default:
      return <AdminDashboard />;
  }
};
