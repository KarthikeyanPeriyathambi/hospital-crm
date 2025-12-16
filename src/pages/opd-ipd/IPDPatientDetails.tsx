import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { ArrowLeft, Activity, FileText, Clock, Plus, LogOut, BedDouble } from 'lucide-react';
import { mockAdmissions, mockBeds, mockWards } from '../../data/mockIpd';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../../components/ui/dialog';

export const IPDPatientDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const admission = mockAdmissions.find(a => a.id === id);
  
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [isTreatmentModalOpen, setIsTreatmentModalOpen] = useState(false);

  if (!admission) return <div>Admission record not found</div>;

  const bed = mockBeds.find(b => b.id === admission.bedId);
  const ward = mockWards.find(w => w.id === admission.wardId);

  const handleDischarge = () => {
    if(confirm("Are you sure you want to discharge this patient? This will generate the final bill.")) {
      alert("Patient Discharged. Redirecting to Billing...");
      navigate('/billing'); // Assuming a billing route exists or back to list
    }
  };

  return (
    <div className="space-y-6 container mx-auto pb-10">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => navigate('/opd-ipd')}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{admission.patientName}</h1>
            <p className="text-slate-500 text-sm">Admitted: {admission.admissionDate} • ID: {admission.id}</p>
          </div>
        </div>
        <Button variant="destructive" onClick={handleDischarge}>
          <LogOut className="h-4 w-4 mr-2" /> Discharge Patient
        </Button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Admission Info</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-slate-500">Doctor In-Charge</Label>
              <p className="font-medium">{admission.doctorName}</p>
            </div>
            <div>
              <Label className="text-slate-500">Diagnosis</Label>
              <p className="font-medium">{admission.diagnosis}</p>
            </div>
            <div>
              <Label className="text-slate-500">Emergency Contact</Label>
              <p className="font-medium">{admission.emergencyContact}</p>
            </div>
            <div>
              <Label className="text-slate-500">Status</Label>
              <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                {admission.status}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-blue-50 border-blue-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-700">
              <BedDouble className="h-5 w-5" /> Location
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-blue-600">Ward:</span>
                <span className="font-bold text-blue-900">{ward?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-600">Bed No:</span>
                <span className="font-bold text-blue-900">{bed?.number}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-600">Type:</span>
                <span className="font-bold text-blue-900">{bed?.type}</span>
              </div>
              <div className="flex justify-between border-t border-blue-200 pt-2 mt-2">
                <span className="text-blue-600">Daily Rate:</span>
                <span className="font-bold text-blue-900">${bed?.pricePerDay}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Treatment Chart */}
        <Card className="h-full">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-slate-500" /> Treatment Chart
            </CardTitle>
            <Button size="sm" onClick={() => setIsTreatmentModalOpen(true)}>
              <Plus className="h-4 w-4 mr-2" /> Add Vitals
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {admission.treatmentChart.length > 0 ? (
                admission.treatmentChart.map((chart) => (
                  <div key={chart.id} className="border rounded-lg p-3 bg-slate-50">
                    <div className="flex justify-between text-xs text-slate-500 mb-2">
                      <span>{chart.date}</span>
                      <span>{chart.time}</span>
                    </div>
                    <div className="grid grid-cols-4 gap-2 text-center mb-3">
                      <div className="bg-white p-1 rounded border">
                        <div className="text-xs text-slate-400">BP</div>
                        <div className="font-bold text-sm">{chart.vitals.bp}</div>
                      </div>
                      <div className="bg-white p-1 rounded border">
                        <div className="text-xs text-slate-400">Pulse</div>
                        <div className="font-bold text-sm">{chart.vitals.pulse}</div>
                      </div>
                      <div className="bg-white p-1 rounded border">
                        <div className="text-xs text-slate-400">Temp</div>
                        <div className="font-bold text-sm">{chart.vitals.temp}</div>
                      </div>
                      <div className="bg-white p-1 rounded border">
                        <div className="text-xs text-slate-400">SpO2</div>
                        <div className="font-bold text-sm">{chart.vitals.spo2}%</div>
                      </div>
                    </div>
                    <div className="text-sm">
                      <span className="font-semibold text-slate-700">Meds: </span>
                      {chart.medicationsGiven.join(', ')}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-slate-500 py-4">No treatment records yet.</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Nursing Notes */}
        <Card className="h-full">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-slate-500" /> Nursing Notes
            </CardTitle>
            <Button size="sm" variant="outline" onClick={() => setIsNoteModalOpen(true)}>
              <Plus className="h-4 w-4 mr-2" /> Add Note
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {admission.nursingNotes.length > 0 ? (
                admission.nursingNotes.map((note) => (
                  <div key={note.id} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="w-2 h-2 rounded-full bg-blue-400 mt-2"></div>
                      <div className="w-0.5 h-full bg-slate-200 my-1"></div>
                    </div>
                    <div className="flex-1 pb-4">
                      <p className="text-sm text-slate-800">{note.note}</p>
                      <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
                        <Clock className="h-3 w-3" /> {note.date} {note.time} • {note.nurseName}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-slate-500 py-4">No nursing notes recorded.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Modals placeholders - In a real app, these would be separate form components */}
      <Dialog open={isNoteModalOpen} onOpenChange={setIsNoteModalOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Add Nursing Note</DialogTitle></DialogHeader>
          <div className="space-y-4 py-4">
             <div className="space-y-2">
               <Label>Nurse Name</Label>
               <Input defaultValue="Emma Thompson" />
             </div>
             <div className="space-y-2">
               <Label>Note</Label>
               <textarea className="flex min-h-[100px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm" placeholder="Patient condition..." />
             </div>
          </div>
          <DialogFooter>
            <Button onClick={() => setIsNoteModalOpen(false)}>Save Note</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      <Dialog open={isTreatmentModalOpen} onOpenChange={setIsTreatmentModalOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Record Vitals & Treatment</DialogTitle></DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
             <div className="space-y-2"><Label>BP</Label><Input placeholder="120/80" /></div>
             <div className="space-y-2"><Label>Pulse</Label><Input placeholder="72" /></div>
             <div className="space-y-2"><Label>Temp</Label><Input placeholder="98.6" /></div>
             <div className="space-y-2"><Label>SpO2</Label><Input placeholder="98" /></div>
             <div className="col-span-2 space-y-2"><Label>Medications Given</Label><Input placeholder="e.g. Paracetamol" /></div>
          </div>
          <DialogFooter>
            <Button onClick={() => setIsTreatmentModalOpen(false)}>Save Record</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
