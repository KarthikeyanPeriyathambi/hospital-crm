import React from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { PatientVisit } from '../../types/patient';
import { mockDoctors } from '../../data/mockDoctors';

interface PatientVisitFormProps {
  isOpen: boolean;
  onClose: () => void;
  patientId: string;
  patientName: string;
}

export const PatientVisitForm: React.FC<PatientVisitFormProps> = ({ isOpen, onClose, patientId, patientName }) => {
  const { register, handleSubmit } = useForm<PatientVisit>({
    defaultValues: {
      patientId,
      date: new Date().toISOString().split('T')[0],
      type: 'OPD'
    }
  });

  const onSubmit = (data: PatientVisit) => {
    console.log("Visit Data:", data);
    alert("Visit recorded successfully!");
    onClose();
  };

  const inputClass = "flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";
  const textareaClass = "flex min-h-[80px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>New Visit / Case Sheet - {patientName}</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 py-4">
          {/* Visit Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Visit Date</Label>
              <Input type="date" {...register("date")} />
            </div>
            <div className="space-y-2">
              <Label>Visit Type</Label>
              <select className={inputClass} {...register("type")}>
                <option value="OPD">OPD</option>
                <option value="IPD">IPD</option>
                <option value="Emergency">Emergency</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label>Assigned Doctor</Label>
              <select className={inputClass} {...register("doctorName", { required: true })}>
                <option value="">Select Doctor</option>
                {mockDoctors.map(doc => (
                  <option key={doc.id} value={doc.fullName}>
                    {doc.fullName} ({doc.department})
                  </option>
                ))}
              </select>
            </div>
            <div className="col-span-full space-y-2">
              <Label>Reason for Visit</Label>
              <Input {...register("visitReason")} placeholder="e.g. Fever, Checkup" />
            </div>
          </div>

          {/* Vitals */}
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-900 border-b pb-2">Vital Signs</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label>BP (mmHg)</Label>
                <Input {...register("vitals.bloodPressure")} placeholder="120/80" />
              </div>
              <div className="space-y-2">
                <Label>Heart Rate (bpm)</Label>
                <Input type="number" {...register("vitals.heartRate")} placeholder="72" />
              </div>
              <div className="space-y-2">
                <Label>Temp (°F)</Label>
                <Input type="number" step="0.1" {...register("vitals.temperature")} placeholder="98.6" />
              </div>
              <div className="space-y-2">
                <Label>SpO2 (%)</Label>
                <Input type="number" {...register("vitals.oxygenSaturation")} placeholder="98" />
              </div>
              <div className="space-y-2">
                <Label>Weight (kg)</Label>
                <Input type="number" step="0.1" {...register("vitals.weight")} />
              </div>
              <div className="space-y-2">
                <Label>Height (cm)</Label>
                <Input type="number" {...register("vitals.height")} />
              </div>
            </div>
          </div>

          {/* Diagnosis & Treatment */}
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-900 border-b pb-2">Clinical Notes</h3>
            <div className="space-y-2">
              <Label>Diagnosis</Label>
              <textarea className={textareaClass} {...register("diagnosis")} placeholder="Clinical diagnosis..." />
            </div>
            <div className="space-y-2">
              <Label>Doctor's Notes</Label>
              <textarea className={textareaClass} {...register("notes")} placeholder="Observations, history..." />
            </div>
            <div className="space-y-2">
              <Label>Prescription</Label>
              <textarea className={textareaClass} {...register("prescription")} placeholder="Medicines, dosage..." />
            </div>
            <div className="space-y-2">
              <Label>Lab Tests Recommended</Label>
              <Input {...register("labTests")} placeholder="e.g. CBC, X-Ray (comma separated)" />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700">Save Visit Record</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
