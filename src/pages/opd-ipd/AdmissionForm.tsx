import React from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Save, ArrowLeft } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { mockWards, mockBeds } from '../../data/mockIpd';
import { mockPatients } from '../../data/mockPatients';
import { mockDoctors } from '../../data/mockDoctors';

export const AdmissionForm = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const prefillPatientId = searchParams.get('patientId') || '';

  const { register, handleSubmit, watch } = useForm({
    defaultValues: {
      patientId: prefillPatientId,
      admissionDate: new Date().toISOString().split('T')[0]
    }
  });

  const selectedWardId = watch('wardId');
  const filteredBeds = mockBeds.filter(b => b.wardId === selectedWardId && b.status === 'Available');

  const onSubmit = (data: any) => {
    console.log("Admission Data:", data);
    alert("Patient Admitted Successfully!");
    navigate('/opd-ipd');
  };

  const inputClass = "flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Button type="button" variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-bold text-slate-900">IPD Admission</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Card>
          <CardHeader>
            <CardTitle>Admission Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Select Patient <span className="text-red-500">*</span></Label>
                <select className={inputClass} {...register("patientId", { required: true })}>
                  <option value="">Select Patient</option>
                  {mockPatients.map(p => (
                    <option key={p.id} value={p.id}>{p.fullName} (ID: {p.id})</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label>Attending Doctor <span className="text-red-500">*</span></Label>
                <select className={inputClass} {...register("doctorId", { required: true })}>
                  <option value="">Select Doctor</option>
                  {mockDoctors.map(d => (
                    <option key={d.id} value={d.id}>{d.fullName}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label>Admission Date <span className="text-red-500">*</span></Label>
                <Input type="date" {...register("admissionDate", { required: true })} />
              </div>

              <div className="space-y-2">
                <Label>Emergency Contact</Label>
                <Input {...register("emergencyContact")} placeholder="Phone Number" />
              </div>

              <div className="col-span-full space-y-2">
                <Label>Initial Diagnosis / Reason for Admission</Label>
                <textarea 
                  className="flex min-h-[80px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  {...register("diagnosis")} 
                  placeholder="e.g. Severe Dehydration, Post-op recovery..."
                />
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-medium mb-4">Bed Allocation</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Ward</Label>
                  <select className={inputClass} {...register("wardId", { required: true })}>
                    <option value="">Select Ward</option>
                    {mockWards.map(w => (
                      <option key={w.id} value={w.id}>{w.name} ({w.type})</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label>Available Bed</Label>
                  <select className={inputClass} {...register("bedId", { required: true })} disabled={!selectedWardId}>
                    <option value="">Select Bed</option>
                    {filteredBeds.map(b => (
                      <option key={b.id} value={b.id}>{b.number} - {b.type} (${b.pricePerDay})</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-4 pt-4">
              <Button type="button" variant="outline" onClick={() => navigate(-1)}>Cancel</Button>
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                <Save className="h-4 w-4 mr-2" /> Admit Patient
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
};
