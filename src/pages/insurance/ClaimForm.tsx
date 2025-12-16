import React from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Save, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { mockPatients } from '../../data/mockPatients';
import { InsuranceClaim } from '../../types/insurance';

export const ClaimForm = () => {
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm<InsuranceClaim>({
    defaultValues: {
      status: 'Pending',
      submissionDate: new Date().toISOString().split('T')[0]
    }
  });

  const onSubmit = (data: InsuranceClaim) => {
    console.log("Claim Data:", data);
    alert("Claim Submitted Successfully!");
    navigate('/insurance/claims');
  };

  const inputClass = "flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="container mx-auto p-4 max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Button type="button" variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-bold text-slate-900">New Insurance Claim</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Card>
          <CardHeader>
            <CardTitle>Claim & TPA Details</CardTitle>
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
                <Label>Insurance Provider (TPA) <span className="text-red-500">*</span></Label>
                <Input {...register("providerName", { required: true })} placeholder="e.g. BlueCross" />
              </div>

              <div className="space-y-2">
                <Label>Policy Number <span className="text-red-500">*</span></Label>
                <Input {...register("policyNumber", { required: true })} placeholder="Policy #" />
              </div>

              <div className="space-y-2">
                <Label>Diagnosis / Ailment</Label>
                <Input {...register("diagnosis", { required: true })} placeholder="Reason for hospitalization" />
              </div>

              <div className="space-y-2">
                <Label>Admission Date</Label>
                <Input type="date" {...register("admissionDate")} />
              </div>

              <div className="space-y-2">
                <Label>Discharge Date</Label>
                <Input type="date" {...register("dischargeDate")} />
              </div>

              <div className="space-y-2">
                <Label>Estimated Claim Amount ($) <span className="text-red-500">*</span></Label>
                <Input type="number" {...register("claimAmount", { required: true })} placeholder="0.00" />
              </div>

              <div className="space-y-2">
                <Label>Submission Date</Label>
                <Input type="date" {...register("submissionDate")} />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Upload Documents (Bills, Reports)</Label>
              <Input type="file" multiple />
            </div>

            <div className="flex justify-end gap-4 pt-4">
              <Button type="button" variant="outline" onClick={() => navigate(-1)}>Cancel</Button>
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                <Save className="h-4 w-4 mr-2" /> Submit Claim
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
};
