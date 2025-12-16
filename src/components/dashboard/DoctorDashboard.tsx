import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Calendar, Users, FileText, FlaskConical, Clock, CheckCircle2 } from 'lucide-react';
import { mockAppointments } from '../../data/mockAppointments';
import { mockLabRequests } from '../../data/mockLab';
import { CalendarWidget } from './widgets/CalendarWidget';
import { BirthdayWidget } from './widgets/BirthdayWidget';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';

export const DoctorDashboard = () => {
  const navigate = useNavigate();
  // Mock logged in doctor ID
  const doctorId = '1'; 
  
  const myAppointments = mockAppointments.filter(a => a.doctorId === doctorId);
  const todayAppointments = myAppointments.filter(a => a.date === new Date().toISOString().split('T')[0]);
  const myLabResults = mockLabRequests.filter(r => r.doctorId === doctorId && r.status === 'Completed');

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Doctor Dashboard</h1>
        <p className="text-slate-500">Welcome back, Dr. Sarah Wilson.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card className="bg-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-blue-100 text-sm font-medium">Appointments Today</p>
                <h3 className="text-3xl font-bold mt-2">{todayAppointments.length}</h3>
              </div>
              <div className="p-2 bg-blue-500 rounded-lg">
                <Calendar className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-slate-500 text-sm font-medium">Total Patients</p>
                <h3 className="text-3xl font-bold mt-2 text-slate-900">1,204</h3>
              </div>
              <div className="p-2 bg-slate-100 rounded-lg">
                <Users className="h-6 w-6 text-slate-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-slate-500 text-sm font-medium">Pending Reports</p>
                <h3 className="text-3xl font-bold mt-2 text-slate-900">5</h3>
              </div>
              <div className="p-2 bg-yellow-100 rounded-lg">
                <FlaskConical className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-slate-500 text-sm font-medium">Surgeries</p>
                <h3 className="text-3xl font-bold mt-2 text-slate-900">2</h3>
              </div>
              <div className="p-2 bg-red-100 rounded-lg">
                <ActivityIcon className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Appointments List */}
        <Card className="col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Today's Schedule</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => navigate('/appointments/list')}>View All</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {todayAppointments.length > 0 ? (
                todayAppointments.map(apt => (
                  <div key={apt.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="flex flex-col items-center justify-center h-12 w-12 bg-blue-50 rounded-lg text-blue-700 font-bold">
                        <span className="text-xs">{apt.timeSlot.split(':')[0]}</span>
                        <span className="text-xs">{apt.timeSlot.split(':')[1]}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900">{apt.patientName}</h4>
                        <p className="text-sm text-slate-500">{apt.type} • {apt.status}</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" onClick={() => navigate(`/patients/view/${apt.patientId}`)}>
                      Case Sheet
                    </Button>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-slate-500">No appointments scheduled for today.</div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Sidebar Widgets */}
        <div className="space-y-6">
          <CalendarWidget />
          <Card>
            <CardHeader>
              <CardTitle>Recent Lab Results</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {myLabResults.slice(0, 3).map(res => (
                  <div key={res.id} className="flex items-start gap-3 text-sm border-b pb-2 last:border-0">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5" />
                    <div>
                      <p className="font-medium text-slate-900">{res.testName}</p>
                      <p className="text-xs text-slate-500">{res.patientName}</p>
                    </div>
                  </div>
                ))}
                {myLabResults.length === 0 && <p className="text-slate-500 text-sm">No recent results.</p>}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

const ActivityIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
);
