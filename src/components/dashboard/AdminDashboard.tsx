import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Users, Calendar, DollarSign, Activity, FlaskConical, Pill, BedDouble, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { mockPatients } from '../../data/mockPatients';
import { mockAppointments } from '../../data/mockAppointments';
import { mockInvoices } from '../../data/mockBilling';
import { mockLabRequests } from '../../data/mockLab';
import { mockBeds } from '../../data/mockIpd';
import { mockMedicines } from '../../data/mockPharmacy';
import { mockDoctors } from '../../data/mockDoctors';
import { CalendarWidget } from './widgets/CalendarWidget';
import { BirthdayWidget } from './widgets/BirthdayWidget';

const data = [
  { name: 'Jan', revenue: 4000, patients: 240 },
  { name: 'Feb', revenue: 3000, patients: 139 },
  { name: 'Mar', revenue: 2000, patients: 980 },
  { name: 'Apr', revenue: 2780, patients: 390 },
  { name: 'May', revenue: 1890, patients: 480 },
  { name: 'Jun', revenue: 2390, patients: 380 },
  { name: 'Jul', revenue: 3490, patients: 430 },
];

const deptData = [
  { name: 'Cardio', visits: 400 },
  { name: 'Neuro', visits: 300 },
  { name: 'Ortho', visits: 300 },
  { name: 'Pediatric', visits: 200 },
  { name: 'General', visits: 500 },
];

export const AdminDashboard = () => {
  // Stats Calculation
  const totalPatients = mockPatients.length;
  const totalAppointments = mockAppointments.length; // Ideally filter for today
  const revenueToday = mockInvoices
    .filter(inv => inv.date === new Date().toISOString().split('T')[0])
    .reduce((sum, inv) => sum + inv.totalAmount, 0);
  const pendingLab = mockLabRequests.filter(r => r.status === 'Pending').length;
  const lowStockMeds = mockMedicines.filter(m => m.stockQuantity <= m.reorderLevel).length;
  const activeDoctors = mockDoctors.filter(d => d.status === 'Active').length;
  const occupiedBeds = mockBeds.filter(b => b.status === 'Occupied').length;
  const totalBeds = mockBeds.length;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Admin Dashboard</h1>
        <p className="text-slate-500">Hospital overview and analytics.</p>
      </div>

      {/* Top Stats Row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
            <Users className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalPatients}</div>
            <p className="text-xs text-slate-500">+12% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Appointments Today</CardTitle>
            <Calendar className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalAppointments}</div>
            <p className="text-xs text-slate-500">4 cancelled</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue Today</CardTitle>
            <DollarSign className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${revenueToday.toFixed(2)}</div>
            <p className="text-xs text-slate-500">+8% from yesterday</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Doctors</CardTitle>
            <Activity className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeDoctors}</div>
            <p className="text-xs text-slate-500">Currently on duty</p>
          </CardContent>
        </Card>
      </div>

      {/* Secondary Stats Row */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-blue-50 border-blue-100">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-600">Pending Lab Tests</p>
              <p className="text-2xl font-bold text-blue-700">{pendingLab}</p>
            </div>
            <FlaskConical className="h-8 w-8 text-blue-300" />
          </CardContent>
        </Card>
        <Card className="bg-yellow-50 border-yellow-100">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-yellow-600">Pharmacy Alerts</p>
              <p className="text-2xl font-bold text-yellow-700">{lowStockMeds}</p>
            </div>
            <Pill className="h-8 w-8 text-yellow-300" />
          </CardContent>
        </Card>
        <Card className="bg-purple-50 border-purple-100">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-600">Bed Occupancy</p>
              <p className="text-2xl font-bold text-purple-700">{occupiedBeds} / {totalBeds}</p>
            </div>
            <BedDouble className="h-8 w-8 text-purple-300" />
          </CardContent>
        </Card>
      </div>

      {/* Charts & Widgets Row */}
      <div className="grid gap-4 md:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Revenue & Patient Growth</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPatients" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="revenue" stroke="#2563eb" fillOpacity={1} fill="url(#colorRevenue)" />
                <Area type="monotone" dataKey="patients" stroke="#10b981" fillOpacity={1} fill="url(#colorPatients)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="col-span-3 space-y-4">
           <CalendarWidget />
           <BirthdayWidget />
        </div>
      </div>
      
      {/* Bottom Row */}
      <div className="grid gap-4 md:grid-cols-2">
         <Card>
            <CardHeader>
               <CardTitle>Department Visits</CardTitle>
            </CardHeader>
            <CardContent>
               <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={deptData}>
                     <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                     <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                     <Tooltip cursor={{fill: 'transparent'}} />
                     <Bar dataKey="visits" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
               </ResponsiveContainer>
            </CardContent>
         </Card>
      </div>
    </div>
  );
};
