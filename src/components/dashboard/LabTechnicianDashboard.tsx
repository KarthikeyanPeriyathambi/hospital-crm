import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { FlaskConical, Clock, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Button } from '../ui/button';
import { useNavigate } from 'react-router-dom';
import { mockLabRequests } from '../../data/mockLab';
import { CalendarWidget } from './widgets/CalendarWidget';

export const LabTechnicianDashboard = () => {
  const navigate = useNavigate();
  
  const pending = mockLabRequests.filter(r => r.status === 'Pending');
  const inProgress = mockLabRequests.filter(r => r.status === 'In Progress');
  const completed = mockLabRequests.filter(r => r.status === 'Completed');
  const urgent = mockLabRequests.filter(r => r.priority === 'Urgent' && r.status !== 'Completed');

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Lab Technician Dashboard</h1>
        <p className="text-slate-500">Manage test queue and results.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card className="bg-yellow-50 border-yellow-100">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-yellow-700 text-sm font-medium">Pending</p>
                <h3 className="text-3xl font-bold mt-2 text-yellow-800">{pending.length}</h3>
              </div>
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-blue-50 border-blue-100">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-blue-700 text-sm font-medium">In Progress</p>
                <h3 className="text-3xl font-bold mt-2 text-blue-800">{inProgress.length}</h3>
              </div>
              <FlaskConical className="h-6 w-6 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-green-50 border-green-100">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-green-700 text-sm font-medium">Completed</p>
                <h3 className="text-3xl font-bold mt-2 text-green-800">{completed.length}</h3>
              </div>
              <CheckCircle2 className="h-6 w-6 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-red-50 border-red-100">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-red-700 text-sm font-medium">Urgent</p>
                <h3 className="text-3xl font-bold mt-2 text-red-800">{urgent.length}</h3>
              </div>
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>Priority Queue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {urgent.length > 0 ? (
                urgent.map(req => (
                  <div key={req.id} className="flex items-center justify-between p-4 border border-red-100 bg-red-50/30 rounded-lg">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-slate-900">{req.testName}</h4>
                        <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded font-medium">URGENT</span>
                      </div>
                      <p className="text-sm text-slate-500">Patient: {req.patientName} • Dr. {req.doctorName}</p>
                    </div>
                    <Button size="sm" onClick={() => navigate('/laboratory')}>Process</Button>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-slate-500">No urgent tests pending.</div>
              )}
              
              <h4 className="font-semibold text-slate-700 mt-6 mb-2">Next in Line</h4>
              {pending.slice(0, 3).map(req => (
                 <div key={req.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium text-slate-900">{req.testName}</h4>
                      <p className="text-sm text-slate-500">{req.patientName}</p>
                    </div>
                    <Button size="sm" variant="outline" onClick={() => navigate('/laboratory')}>Start</Button>
                  </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
           <CalendarWidget />
        </div>
      </div>
    </div>
  );
};
