import React from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Save, ArrowLeft } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { mockPatients } from '../../data/mockPatients';
import { mockDoctors } from '../../data/mockDoctors';
import { mockLabTests } from '../../data/mockLab';

export const AddLabRequest = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const prefillPatientId = searchParams.get('patientId') || '';
  const prefillDoctorId = searchParams.get('doctorId') || '';

  const { register, handleSubmit, watch } = useForm({
    defaultValues: {
      patientId: prefillPatientId,
      doctorId: prefillDoctorId,
      requestDate: new Date().toISOString().split('T')[0],
      priority: 'Normal'
    }
  });
  
  const selectedTestId = watch('testId');
  const selectedTest = mockLabTests.find(t => t.id === selectedTestId);

  const onSubmit = (data: any) => {
    console.log("Lab Request Data:", data);
    alert("Test Request Created Successfully!");
    navigate('/laboratory');
  };

  const inputClass = "flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="container mx-auto p-4 max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Button type="button" variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-bold text-slate-900">New Lab Request</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Card>
          <CardHeader>
            <CardTitle>Request Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Patient <span className="text-red-500">*</span></Label>
                <select className={inputClass} {...register("patientId", { required: true })}>
                  <option value="">Select Patient</option>
                  {mockPatients.map(p => (
                    <option key={p.id} value={p.id}>{p.fullName}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label>Prescribing Doctor <span className="text-red-500">*</span></Label>
                <select className={inputClass} {...register("doctorId", { required: true })}>
                  <option value="">Select Doctor</option>
                  {mockDoctors.map(d => (
                    <option key={d.id} value={d.id}>{d.fullName}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label>Select Test <span className="text-red-500">*</span></Label>
                <select className={inputClass} {...register("testId", { required: true })}>
                  <option value="">Select Lab Test</option>
                  {mockLabTests.map(t => (
                    <option key={t.id} value={t.id}>{t.name} ({t.code})</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label>Priority</Label>
                <select className={inputClass} {...register("priority")}>
                  <option value="Normal">Normal</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <Label>Request Date</Label>
                <Input type="date" {...register("requestDate")} />
              </div>
            </div>
            
            {selectedTest && (
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 mt-4">
                <h4 className="font-semibold text-slate-700 mb-2">Test Info: {selectedTest.name}</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><span className="text-slate-500">Category:</span> {selectedTest.category}</div>
                  <div><span className="text-slate-500">Price:</span> ${selectedTest.price}</div>
                  <div><span className="text-slate-500">TAT:</span> {selectedTest.turnaroundTime}</div>
                  <div><span className="text-slate-500">Normal Range:</span> {selectedTest.normalRange || 'N/A'}</div>
                </div>
              </div>
            )}

            <div className="flex justify-end gap-4 pt-4">
              <Button type="button" variant="outline" onClick={() => navigate(-1)}>Cancel</Button>
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                <Save className="h-4 w-4 mr-2" /> Create Request
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
};
