import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Search, Filter, X } from 'lucide-react';
import { mockPatients } from '../../data/mockPatients';

export const PatientVisits = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Flatten all visits from all patients for a master list
  const allVisits = mockPatients.flatMap(p => 
    p.visits.map(v => ({ ...v, patientName: p.fullName }))
  );

  const filteredVisits = allVisits.filter(visit => {
    const matchesSearch = 
      visit.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      visit.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      visit.visitReason.toLowerCase().includes(searchTerm.toLowerCase());
    
    const visitDate = new Date(visit.date);
    const start = startDate ? new Date(startDate) : null;
    const end = endDate ? new Date(endDate) : null;

    const matchesStart = start ? visitDate >= start : true;
    const matchesEnd = end ? visitDate <= end : true;

    return matchesSearch && matchesStart && matchesEnd;
  });

  const clearFilters = () => {
    setSearchTerm('');
    setStartDate('');
    setEndDate('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Patient Visits</h1>
        <p className="text-slate-500">Master record of all OPD/IPD visits and case sheets.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Visit History</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-6 items-end">
            <div className="flex-1 w-full space-y-2">
              <span className="text-sm font-medium text-slate-700">Search</span>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <Input 
                  placeholder="Search Patient, Doctor or Reason..." 
                  className="pl-9"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="w-full md:w-40 space-y-2">
              <span className="text-sm font-medium text-slate-700">Start Date</span>
              <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            </div>
            <div className="w-full md:w-40 space-y-2">
              <span className="text-sm font-medium text-slate-700">End Date</span>
              <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
            </div>
            <Button variant="outline" onClick={clearFilters} title="Clear Filters">
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="rounded-md border border-slate-200 overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-700 uppercase text-xs font-semibold">
                <tr>
                  <th className="px-6 py-3">Date</th>
                  <th className="px-6 py-3">Patient</th>
                  <th className="px-6 py-3">Doctor</th>
                  <th className="px-6 py-3">Reason</th>
                  <th className="px-6 py-3">Type</th>
                  <th className="px-6 py-3">Diagnosis</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {filteredVisits.length > 0 ? (
                  filteredVisits.map((visit) => (
                    <tr key={visit.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-medium">{visit.date}</td>
                      <td className="px-6 py-4">{visit.patientName}</td>
                      <td className="px-6 py-4">{visit.doctorName}</td>
                      <td className="px-6 py-4">{visit.visitReason}</td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">{visit.type}</span>
                      </td>
                      <td className="px-6 py-4 text-slate-600 truncate max-w-xs">{visit.diagnosis}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-slate-500">No visits found matching criteria.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
