import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { 
  Plus, 
  Search, 
  Download, 
  Edit, 
  Trash2,
  Calendar as CalendarIcon,
  List,
  Clock,
  MessageSquare,
  Mail,
  Receipt
} from 'lucide-react';
import { mockAppointments } from '../../data/mockAppointments';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, parseISO, isToday } from 'date-fns';
import { cn } from '../../lib/utils';

export const AppointmentList = () => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Filter Logic
  const filteredAppointments = mockAppointments.filter(apt => {
    const matchesSearch = 
      apt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter ? apt.status === statusFilter : true;
    
    const aptDate = new Date(apt.date);
    const start = startDate ? new Date(startDate) : null;
    const end = endDate ? new Date(endDate) : null;
    
    const matchesStart = start ? aptDate >= start : true;
    const matchesEnd = end ? aptDate <= end : true;

    return matchesSearch && matchesStatus && matchesStart && matchesEnd;
  });

  const handleExport = () => {
    const headers = ["ID", "Date", "Time", "Patient", "Doctor", "Type", "Status", "Amount"];
    const csvContent = "data:text/csv;charset=utf-8," + 
      [
        headers.join(','),
        ...filteredAppointments.map(a => 
          [a.id, a.date, a.timeSlot, a.patientName, a.doctorName, a.type, a.status, a.amount].join(',')
        )
      ].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "appointments.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReminder = (type: 'SMS' | 'Email', patientName: string) => {
    alert(`${type} reminder sent to ${patientName} successfully!`);
  };

  // Calendar Logic
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today);
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Appointments</h1>
          <p className="text-slate-500">Manage scheduling and patient visits.</p>
        </div>
        <div className="flex gap-2">
          <div className="flex bg-slate-100 p-1 rounded-lg">
            <button
              onClick={() => setViewMode('list')}
              className={cn(
                "px-3 py-1.5 text-sm font-medium rounded-md transition-all",
                viewMode === 'list' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"
              )}
            >
              <div className="flex items-center gap-2">
                <List className="h-4 w-4" /> List
              </div>
            </button>
            <button
              onClick={() => setViewMode('calendar')}
              className={cn(
                "px-3 py-1.5 text-sm font-medium rounded-md transition-all",
                viewMode === 'calendar' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"
              )}
            >
              <div className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4" /> Calendar
              </div>
            </button>
          </div>
          <Button onClick={() => navigate('/appointments/add')} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" /> New Appointment
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-medium">
            {viewMode === 'list' ? 'All Appointments' : `Calendar - ${format(currentMonth, 'MMMM yyyy')}`}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Filters (Only show in List Mode for now, or simplified for Calendar) */}
          {viewMode === 'list' && (
            <div className="flex flex-col md:flex-row gap-4 mb-6 items-end">
              <div className="flex-1 w-full space-y-2">
                <span className="text-sm font-medium text-slate-700">Search</span>
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <Input 
                    placeholder="Search ID, Patient or Doctor..." 
                    className="pl-9"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="w-full md:w-40 space-y-2">
                <span className="text-sm font-medium text-slate-700">Status</span>
                <select 
                  className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="">All Status</option>
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
              <div className="w-full md:w-36 space-y-2">
                <span className="text-sm font-medium text-slate-700">From</span>
                <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
              </div>
              <div className="w-full md:w-36 space-y-2">
                <span className="text-sm font-medium text-slate-700">To</span>
                <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
              </div>
              <Button variant="outline" onClick={handleExport}>
                <Download className="h-4 w-4 mr-2" /> Export
              </Button>
            </div>
          )}

          {/* LIST VIEW */}
          {viewMode === 'list' && (
            <div className="rounded-md border border-slate-200 overflow-hidden">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-700 uppercase text-xs font-semibold">
                  <tr>
                    <th className="px-6 py-3">ID / Date</th>
                    <th className="px-6 py-3">Patient</th>
                    <th className="px-6 py-3">Doctor</th>
                    <th className="px-6 py-3">Type</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {filteredAppointments.length > 0 ? (
                    filteredAppointments.map((apt) => (
                      <tr key={apt.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-medium text-slate-900">{apt.id}</div>
                          <div className="text-xs text-slate-500 flex items-center gap-1">
                            <CalendarIcon className="h-3 w-3" /> {apt.date}
                            <Clock className="h-3 w-3 ml-1" /> {apt.timeSlot}
                          </div>
                        </td>
                        <td className="px-6 py-4 font-medium">{apt.patientName}</td>
                        <td className="px-6 py-4">{apt.doctorName}</td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-800">
                            {apt.type}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={cn(
                            "inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset",
                            apt.status === 'Confirmed' ? "bg-green-50 text-green-700 ring-green-600/20" :
                            apt.status === 'Pending' ? "bg-yellow-50 text-yellow-700 ring-yellow-600/20" :
                            apt.status === 'Cancelled' ? "bg-red-50 text-red-700 ring-red-600/20" :
                            "bg-blue-50 text-blue-700 ring-blue-600/20"
                          )}>
                            {apt.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {/* Quick Action: Generate Invoice for Completed/Confirmed */}
                            {(apt.status === 'Completed' || apt.status === 'Confirmed') && (
                               <Button 
                                variant="ghost" 
                                size="icon" 
                                title="Generate Invoice"
                                onClick={() => navigate(`/billing/create?patientId=${apt.patientId}&doctorId=${apt.doctorId}`)}
                               >
                                <Receipt className="h-4 w-4 text-green-600" />
                               </Button>
                            )}
                            
                            <Button variant="ghost" size="icon" title="Send SMS Reminder" onClick={() => handleReminder('SMS', apt.patientName)}>
                              <MessageSquare className="h-4 w-4 text-slate-400 hover:text-blue-600" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => navigate(`/appointments/edit/${apt.id}`)}>
                              <Edit className="h-4 w-4 text-blue-500" />
                            </Button>
                            <Button variant="ghost" size="icon" className="text-red-500 hover:bg-red-50">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                        No appointments found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* CALENDAR VIEW */}
          {viewMode === 'calendar' && (
            <div className="border rounded-lg overflow-hidden">
               <div className="grid grid-cols-7 bg-slate-50 border-b">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="p-3 text-center text-sm font-semibold text-slate-600">
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 auto-rows-fr bg-white">
                {/* Empty cells for start of month */}
                {Array.from({ length: monthStart.getDay() }).map((_, i) => (
                  <div key={`empty-${i}`} className="min-h-[120px] border-b border-r p-2 bg-slate-50/30" />
                ))}

                {/* Days */}
                {daysInMonth.map((day) => {
                  const dayAppointments = mockAppointments.filter(apt => isSameDay(parseISO(apt.date), day));
                  return (
                    <div key={day.toISOString()} className={cn(
                      "min-h-[120px] border-b border-r p-2 transition-colors hover:bg-slate-50",
                      isToday(day) && "bg-blue-50/30"
                    )}>
                      <div className="flex justify-between items-start mb-1">
                        <span className={cn(
                          "text-sm font-medium h-7 w-7 flex items-center justify-center rounded-full",
                          isToday(day) ? "bg-blue-600 text-white" : "text-slate-700"
                        )}>
                          {format(day, 'd')}
                        </span>
                        {dayAppointments.length > 0 && (
                          <span className="text-xs font-medium text-slate-400">{dayAppointments.length} apts</span>
                        )}
                      </div>
                      <div className="space-y-1">
                        {dayAppointments.map(apt => (
                          <button 
                            key={apt.id}
                            onClick={() => navigate(`/appointments/edit/${apt.id}`)}
                            className={cn(
                              "w-full text-left text-xs p-1.5 rounded truncate border-l-2",
                              apt.status === 'Confirmed' ? "bg-green-50 border-green-500 text-green-700" :
                              apt.status === 'Pending' ? "bg-yellow-50 border-yellow-500 text-yellow-700" :
                              apt.status === 'Cancelled' ? "bg-red-50 border-red-500 text-red-700" :
                              "bg-blue-50 border-blue-500 text-blue-700"
                            )}
                          >
                            <span className="font-semibold">{apt.timeSlot}</span> {apt.patientName}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
