import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { Users, DollarSign, Activity, Pill, FlaskConical, TrendingUp } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Download } from 'lucide-react';

// Mock Data for Charts
const patientTrendData = [
  { day: 'Mon', opd: 45, ipd: 12, emergency: 5 },
  { day: 'Tue', opd: 52, ipd: 15, emergency: 3 },
  { day: 'Wed', opd: 48, ipd: 10, emergency: 8 },
  { day: 'Thu', opd: 61, ipd: 18, emergency: 4 },
  { day: 'Fri', opd: 55, ipd: 14, emergency: 6 },
  { day: 'Sat', opd: 38, ipd: 8, emergency: 10 },
  { day: 'Sun', opd: 25, ipd: 5, emergency: 12 },
];

const revenueData = [
  { month: 'Jan', pharmacy: 4000, lab: 2400, consultation: 5000 },
  { month: 'Feb', pharmacy: 3000, lab: 1398, consultation: 4500 },
  { month: 'Mar', pharmacy: 2000, lab: 9800, consultation: 6000 },
  { month: 'Apr', pharmacy: 2780, lab: 3908, consultation: 5500 },
  { month: 'May', pharmacy: 1890, lab: 4800, consultation: 5800 },
  { month: 'Jun', pharmacy: 2390, lab: 3800, consultation: 6200 },
];

const departmentData = [
  { name: 'Cardiology', value: 400 },
  { name: 'Neurology', value: 300 },
  { name: 'Orthopedics', value: 300 },
  { name: 'Pediatrics', value: 200 },
  { name: 'General', value: 500 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

const doctorPerformance = [
  { name: 'Dr. Sarah Wilson', dept: 'Cardiology', patients: 145, revenue: 15000, rating: 4.9 },
  { name: 'Dr. James Carter', dept: 'Neurology', patients: 98, revenue: 12500, rating: 4.8 },
  { name: 'Dr. Emily Chen', dept: 'Pediatrics', patients: 110, revenue: 8000, rating: 4.7 },
  { name: 'Dr. Michael Brown', dept: 'Orthopedics', patients: 85, revenue: 18000, rating: 4.6 },
];

export const ReportsAnalytics = () => {
  return (
    <div className="space-y-6 container mx-auto p-4 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Reports & Analytics</h1>
          <p className="text-slate-500">Comprehensive insights into hospital performance.</p>
        </div>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" /> Export Report
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-blue-50 border-blue-100">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-600">Total Patients (This Month)</p>
              <h3 className="text-2xl font-bold text-blue-700">1,245</h3>
              <p className="text-xs text-blue-600 flex items-center mt-1">
                <TrendingUp className="h-3 w-3 mr-1" /> +12% vs last month
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full text-blue-600">
              <Users className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-green-50 border-green-100">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-600">Total Revenue</p>
              <h3 className="text-2xl font-bold text-green-700">$142,300</h3>
              <p className="text-xs text-green-600 flex items-center mt-1">
                <TrendingUp className="h-3 w-3 mr-1" /> +8.5% vs last month
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-full text-green-600">
              <DollarSign className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-purple-50 border-purple-100">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-600">Lab Tests Conducted</p>
              <h3 className="text-2xl font-bold text-purple-700">856</h3>
              <p className="text-xs text-purple-600 mt-1">98% Completion Rate</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full text-purple-600">
              <FlaskConical className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-orange-50 border-orange-100">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-orange-600">Pharmacy Sales</p>
              <h3 className="text-2xl font-bold text-orange-700">3,402</h3>
              <p className="text-xs text-orange-600 mt-1">Units Dispensed</p>
            </div>
            <div className="p-3 bg-orange-100 rounded-full text-orange-600">
              <Pill className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Daily Patient Footfall</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={patientTrendData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="opd" name="OPD" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="ipd" name="IPD" fill="#10b981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="emergency" name="Emergency" fill="#ef4444" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Revenue Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="consultation" stackId="1" stroke="#8884d8" fill="#8884d8" />
                  <Area type="monotone" dataKey="pharmacy" stackId="1" stroke="#82ca9d" fill="#82ca9d" />
                  <Area type="monotone" dataKey="lab" stackId="1" stroke="#ffc658" fill="#ffc658" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 & Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Department Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={departmentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {departmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Doctor Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-700 uppercase text-xs font-semibold">
                  <tr>
                    <th className="px-6 py-3">Doctor Name</th>
                    <th className="px-6 py-3">Department</th>
                    <th className="px-6 py-3 text-right">Patients Seen</th>
                    <th className="px-6 py-3 text-right">Revenue</th>
                    <th className="px-6 py-3 text-right">Rating</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {doctorPerformance.map((doc, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-medium">{doc.name}</td>
                      <td className="px-6 py-4 text-slate-500">{doc.dept}</td>
                      <td className="px-6 py-4 text-right">{doc.patients}</td>
                      <td className="px-6 py-4 text-right font-medium">${doc.revenue.toLocaleString()}</td>
                      <td className="px-6 py-4 text-right">
                        <span className="inline-flex items-center px-2 py-1 rounded bg-yellow-100 text-yellow-700 text-xs font-bold">
                          {doc.rating} ★
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
