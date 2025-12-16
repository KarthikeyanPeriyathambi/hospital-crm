import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { UserPlus, CalendarPlus, Receipt, Users, Phone, Search } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { useNavigate } from 'react-router-dom';
import { mockAppointments } from '../../data/mockAppointments';
import { CalendarWidget } from './widgets/CalendarWidget';
import { BirthdayWidget } from './widgets/BirthdayWidget';

export const ReceptionDashboard = () => {
  const navigate = useNavigate();
  const today = new Date().toISOString().split('T')[0];
  const todayAppointments = mockAppointments.filter(a => a.date === today);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Reception Dashboard</h1>
        <p className="text-slate-500">Front desk operations and quick actions.</p>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-4">
        <Button 
          className="h-24 flex flex-col items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-lg"
          onClick={() => navigate('/patients/add')}
        >
          <UserPlus className="h-8 w-8" />
          New Patient
        </Button>
        <Button 
          className="h-24 flex flex-col items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-lg"
          onClick={() => navigate('/appointments/add')}
        >
          <CalendarPlus className="h-8 w-8" />
          Book Appointment
        </Button>
        <Button 
          className="h-24 flex flex-col items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-lg"
          onClick={() => navigate('/billing/create')}
        >
          <Receipt className="h-8 w-8" />
          Quick Bill
        </Button>
        <Button 
          className="h-24 flex flex-col items-center justify-center gap-2 bg-slate-700 hover:bg-slate-800 text-lg"
          onClick={() => navigate('/patients/list')}
        >
          <Search className="h-8 w-8" />
          Find Patient
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          {/* Today's Appointments */}
          <Card>
            <CardHeader>
              <CardTitle>Today's Appointments ({todayAppointments.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border border-slate-200 overflow-hidden">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-700 uppercase text-xs font-semibold">
                    <tr>
                      <th className="px-4 py-3">Time</th>
                      <th className="px-4 py-3">Patient</th>
                      <th className="px-4 py-3">Doctor</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {todayAppointments.length > 0 ? (
                      todayAppointments.map(apt => (
                        <tr key={apt.id}>
                          <td className="px-4 py-3 font-medium">{apt.timeSlot}</td>
                          <td className="px-4 py-3">{apt.patientName}</td>
                          <td className="px-4 py-3">{apt.doctorName}</td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              apt.status === 'Confirmed' ? 'bg-green-100 text-green-800' : 
                              apt.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-slate-100'
                            }`}>
                              {apt.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <Button size="sm" variant="ghost" className="h-6 text-xs" onClick={() => navigate(`/appointments/edit/${apt.id}`)}>
                              Check-in
                            </Button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="p-4 text-center text-slate-500">No appointments for today.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
          
          {/* Doctor Availability (Mock) */}
          <Card>
            <CardHeader>
              <CardTitle>Doctor Availability</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {['Dr. Sarah Wilson', 'Dr. James Carter', 'Dr. Emily Chen'].map((doc, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 border rounded-lg bg-slate-50">
                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
                    <div>
                      <p className="font-medium text-sm text-slate-900">{doc}</p>
                      <p className="text-xs text-slate-500">OPD 10{i+1}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <CalendarWidget />
          <BirthdayWidget />
        </div>
      </div>
    </div>
  );
};
