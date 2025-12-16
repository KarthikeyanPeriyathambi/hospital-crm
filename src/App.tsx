import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { LoginPage } from './pages/auth/LoginPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { DashboardLayout } from './layouts/DashboardLayout';
import { DashboardHome } from './pages/dashboard/DashboardHome';
import { AddDoctor } from './pages/doctors/AddDoctor';
import { DoctorList } from './pages/doctors/DoctorList';
import { DoctorProfile } from './pages/doctors/DoctorProfile';
import { EditDoctor } from './pages/doctors/EditDoctor';
import { AddNurse } from './pages/nurses/AddNurse';
import { NurseList } from './pages/nurses/NurseList';
import { NurseProfile } from './pages/nurses/NurseProfile';
import { EditNurse } from './pages/nurses/EditNurse';
import { AddPatient } from './pages/patients/AddPatient';
import { PatientList } from './pages/patients/PatientList';
import { EditPatient } from './pages/patients/EditPatient';
import { PatientProfile } from './pages/patients/PatientProfile';
import { PatientVisits } from './pages/patients/PatientVisits';
import { AddAppointment } from './pages/appointments/AddAppointment';
import { AppointmentList } from './pages/appointments/AppointmentList';
import { EditAppointment } from './pages/appointments/EditAppointment';
import { MedicineList } from './pages/pharmacy/MedicineList';
import { AddMedicine } from './pages/pharmacy/AddMedicine';
import { PharmacyBilling } from './pages/pharmacy/PharmacyBilling';
import { UserList } from './pages/users/UserList';
import { AddUser } from './pages/users/AddUser';
import { RoleManagement } from './pages/users/RoleManagement';
import { AuditLogs } from './pages/users/AuditLogs';
import { BedManagement } from './pages/opd-ipd/BedManagement';
import { AdmissionForm } from './pages/opd-ipd/AdmissionForm';
import { IPDPatientDetails } from './pages/opd-ipd/IPDPatientDetails';
import { LabDashboard } from './pages/laboratory/LabDashboard';
import { AddLabRequest } from './pages/laboratory/AddLabRequest';
import { TestCatalog } from './pages/laboratory/TestCatalog';
import { InvoiceList } from './pages/billing/InvoiceList';
import { CreateInvoice } from './pages/billing/CreateInvoice';
import { InvoiceDetails } from './pages/billing/InvoiceDetails';
import { InsuranceList } from './pages/insurance/InsuranceList';
import { ClaimForm } from './pages/insurance/ClaimForm';
import { ClaimDetails } from './pages/insurance/ClaimDetails';
import { CommunicationCenter } from './pages/crm/CommunicationCenter';
import { FeedbackComplaints } from './pages/crm/FeedbackComplaints';
import { EmployeeList } from './pages/hr/EmployeeList';
import { Payroll } from './pages/hr/Payroll';
import { LeaveManagement } from './pages/hr/LeaveManagement';
import { AssetsEquipment } from './pages/inventory/AssetsEquipment';
import { PurchaseOrders } from './pages/inventory/PurchaseOrders';
import { SupplierList } from './pages/inventory/SupplierList';

// New Modules
import { ReportsAnalytics } from './pages/reports/ReportsAnalytics';
import { SettingsPage } from './pages/settings/SettingsPage';

// Placeholder component for routes that aren't implemented yet
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="p-4">
    <h1 className="text-2xl font-bold mb-4">{title}</h1>
    <div className="p-8 border-2 border-dashed border-slate-200 rounded-lg flex items-center justify-center text-slate-400">
      Module Content Placeholder
    </div>
  </div>
);

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<DashboardHome />} />
            
            {/* Patients Routes */}
            <Route path="patients/add" element={<AddPatient />} />
            <Route path="patients/list" element={<PatientList />} />
            <Route path="patients/view/:id" element={<PatientProfile />} />
            <Route path="patients/edit/:id" element={<EditPatient />} />
            <Route path="patients/visits" element={<PatientVisits />} />
            
            {/* Appointments Routes */}
            <Route path="appointments/add" element={<AddAppointment />} />
            <Route path="appointments/list" element={<AppointmentList />} />
            <Route path="appointments/edit/:id" element={<EditAppointment />} />
            
            {/* Doctors Routes */}
            <Route path="doctors/add" element={<AddDoctor />} />
            <Route path="doctors/list" element={<DoctorList />} />
            <Route path="doctors/view/:id" element={<DoctorProfile />} />
            <Route path="doctors/edit/:id" element={<EditDoctor />} />

            {/* Nurses Routes */}
            <Route path="nurses/add" element={<AddNurse />} />
            <Route path="nurses/list" element={<NurseList />} />
            <Route path="nurses/view/:id" element={<NurseProfile />} />
            <Route path="nurses/edit/:id" element={<EditNurse />} />

            {/* Pharmacy Routes */}
            <Route path="pharmacy/inventory" element={<MedicineList />} />
            <Route path="pharmacy/add" element={<AddMedicine />} />
            <Route path="pharmacy/billing" element={<PharmacyBilling />} />

            {/* OPD / IPD Routes */}
            <Route path="opd-ipd" element={<BedManagement />} />
            <Route path="opd-ipd/admission" element={<AdmissionForm />} />
            <Route path="opd-ipd/patient/:id" element={<IPDPatientDetails />} />

            {/* Laboratory Routes */}
            <Route path="laboratory" element={<LabDashboard />} />
            <Route path="laboratory/tests" element={<TestCatalog />} />
            <Route path="laboratory/add-request" element={<AddLabRequest />} />

            {/* Billing Routes */}
            <Route path="billing" element={<InvoiceList />} />
            <Route path="billing/create" element={<CreateInvoice />} />
            <Route path="billing/view/:id" element={<InvoiceDetails />} />

            {/* Insurance Routes */}
            <Route path="insurance" element={<InsuranceList />} />
            <Route path="insurance/claims" element={<InsuranceList />} />
            <Route path="insurance/new-claim" element={<ClaimForm />} />
            <Route path="insurance/view/:id" element={<ClaimDetails />} />

            {/* CRM Routes */}
            <Route path="crm/communication" element={<CommunicationCenter />} />
            <Route path="crm/feedback" element={<FeedbackComplaints />} />

            {/* HR Routes */}
            <Route path="hr/employees" element={<EmployeeList />} />
            <Route path="hr/payroll" element={<Payroll />} />
            <Route path="hr/leaves" element={<LeaveManagement />} />

            {/* Inventory Routes */}
            <Route path="inventory/assets" element={<AssetsEquipment />} />
            <Route path="inventory/orders" element={<PurchaseOrders />} />
            <Route path="inventory/suppliers" element={<SupplierList />} />

            {/* User Management Routes */}
            <Route path="users/list" element={<UserList />} />
            <Route path="users/add" element={<AddUser />} />
            <Route path="users/roles" element={<RoleManagement />} />
            <Route path="users/audit-logs" element={<AuditLogs />} />
            
            {/* Reports & Settings */}
            <Route path="reports" element={<ReportsAnalytics />} />
            <Route path="settings" element={<SettingsPage />} />
            
            {/* Placeholders */}
            <Route path="reception" element={<PlaceholderPage title="Reception" />} />
            
            <Route path="*" element={<PlaceholderPage title="Under Construction" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
