import React from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Save, ArrowLeft, Calendar, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Appointment } from '../../types/appointment';
import { mockDoctors } from '../../data/mockDoctors';
import { mockPatients } from '../../data/mockPatients';

interface AppointmentFormProps {
  initialData?: Appointment;
  isEditMode?: boolean;
}

export const AppointmentForm: React.FC<AppointmentFormProps> = ({ initialData, isEditMode = false }) => {
  const navigate = useNavigate();
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<Appointment>({
    defaultValues: initialData || {
      status: 'Pending',
      paymentStatus: 'Pending',
      type: 'OPD',
      paymentMode: 'Cash',
      date: new Date().toISOString().split('T')[0]
    }
  });

  // Watch doctor to set fee automatically (optional enhancement)
  const selectedDoctorId = watch('doctorId');
  
  React.useEffect(() => {
    if (selectedDoctorId && !isEditMode) {
      const doc = mockDoctors.find(d => d.id === selectedDoctorId);
      if (doc) {
        setValue('amount', doc.consultancyFee);
      }
    }
  }, [selectedDoctorId, isEditMode, setValue]);

  const onSubmit = (data: Appointment) => {
    // Enrich data with names since we only get IDs from selects
    const patient = mockPatients.find(p => p.id === data.patientId);
    const doctor = mockDoctors.find(d => d.id === data.doctorId);
    
    const finalData = {
      ...data,
      patientName: patient?.fullName || 'Unknown',
      doctorName: doctor?.fullName || 'Unknown'
    };

    console.log("Appointment Data:", finalData);
    alert(`Appointment ${isEditMode ? 'updated' : 'scheduled'} successfully!`);
    navigate('/appointments/list');
  };

  const inputClass = "flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-4xl mx-auto pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button type="button" variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-bold text-slate-900">{isEditMode ? 'Edit Appointment' : 'New Appointment'}</h1>
        </div>
        <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
          <Save className="h-4 w-4 mr-2" />
          {isEditMode ? 'Update Appointment' : 'Book Appointment'}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Patient & Doctor Details */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Who & When</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Patient <span className="text-red-500">*</span></Label>
              <select className={inputClass} {...register("patientId", { required: true })}>
                <option value="">Select Patient</option>
                {mockPatients.map(p => (
                  <option key={p.id} value={p.id}>{p.fullName} (ID: {p.id})</option>
                ))}
              </select>
              {errors.patientId && <span className="text-xs text-red-500">Required</span>}
            </div>

            <div className="space-y-2">
              <Label>Doctor <span className="text-red-500">*</span></Label>
              <select className={inputClass} {...register("doctorId", { required: true })}>
                <option value="">Select Doctor</option>
                {mockDoctors.map(d => (
                  <option key={d.id} value={d.id}>{d.fullName} - {d.department}</option>
                ))}
              </select>
              {errors.doctorId && <span className="text-xs text-red-500">Required</span>}
            </div>

            <div className="space-y-2">
              <Label>Date <span className="text-red-500">*</span></Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <Input type="date" className="pl-9" {...register("date", { required: true })} />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Time Slot <span className="text-red-500">*</span></Label>
              <div className="relative">
                <Clock className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <Input type="time" className="pl-9" {...register("timeSlot", { required: true })} />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Visit Details */}
        <Card>
          <CardHeader>
            <CardTitle>Visit Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Visit Type</Label>
              <select className={inputClass} {...register("type")}>
                <option value="OPD">OPD</option>
                <option value="Follow-up">Follow-up</option>
                <option value="Consultation">Consultation</option>
                <option value="Emergency">Emergency</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <Label>Notes / Reason</Label>
              <textarea 
                className="flex min-h-[80px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                {...register("notes")} 
                placeholder="Brief reason for visit..."
              />
            </div>

            <div className="space-y-2">
              <Label>Status</Label>
              <select className={inputClass} {...register("status")}>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Payment Details */}
        <Card>
          <CardHeader>
            <CardTitle>Payment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Consultancy Fees</Label>
              <Input type="number" {...register("amount")} placeholder="0.00" />
            </div>

            <div className="space-y-2">
              <Label>Payment Mode</Label>
              <select className={inputClass} {...register("paymentMode")}>
                <option value="Cash">Cash</option>
                <option value="Card">Card</option>
                <option value="Insurance">Insurance</option>
                <option value="Online">Online</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label>Payment Status</Label>
              <select className={inputClass} {...register("paymentStatus")}>
                <option value="Pending">Pending</option>
                <option value="Paid">Paid</option>
              </select>
            </div>
          </CardContent>
        </Card>
      </div>
    </form>
  );
};
