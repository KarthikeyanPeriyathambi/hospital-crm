import React from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { LabRequest } from '../../types/lab';

interface LabResultFormProps {
  isOpen: boolean;
  onClose: () => void;
  request: LabRequest | null;
}

export const LabResultForm: React.FC<LabResultFormProps> = ({ isOpen, onClose, request }) => {
  const { register, handleSubmit } = useForm();

  if (!request) return null;

  const onSubmit = (data: any) => {
    console.log("Result Data:", data);
    alert("Result Entered & Report Generated!");
    onClose();
  };

  const textareaClass = "flex min-h-[100px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Enter Test Results</DialogTitle>
        </DialogHeader>
        
        <div className="bg-slate-50 p-3 rounded-md mb-4 text-sm">
          <p><span className="font-semibold">Test:</span> {request.testName}</p>
          <p><span className="font-semibold">Patient:</span> {request.patientName}</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label>Technician Name</Label>
            <Input {...register("technicianName")} placeholder="Enter your name" required />
          </div>

          <div className="space-y-2">
            <Label>Result / Findings</Label>
            <textarea className={textareaClass} {...register("result")} placeholder="Enter detailed results..." required />
          </div>

          <div className="space-y-2">
            <Label>Upload Report (PDF/Image)</Label>
            <Input type="file" {...register("reportFile")} />
          </div>

          <div className="space-y-2">
            <Label>Completion Date</Label>
            <Input type="date" {...register("completionDate")} defaultValue={new Date().toISOString().split('T')[0]} />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit" className="bg-green-600 hover:bg-green-700">Save & Complete</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
