import React from 'react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Plus, Trash2, Save, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Nurse } from '../../types/nurse';
import { ProfilePhotoUploader } from '../common/ProfilePhotoUploader';

interface NurseFormProps {
  initialData?: Nurse;
  isEditMode?: boolean;
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const NurseForm: React.FC<NurseFormProps> = ({ initialData, isEditMode = false }) => {
  const navigate = useNavigate();
  const { register, control, handleSubmit, formState: { errors } } = useForm<Nurse>({
    defaultValues: initialData || {
      status: 'Active',
      shift: 'Morning',
      schedule: DAYS.map(day => ({
        day,
        isAvailable: false,
        startTime: '07:00',
        endTime: '15:00',
        breakStart: '11:00',
        breakEnd: '11:30'
      }))
    }
  });

  const { fields: qualFields, append: appendQual, remove: removeQual } = useFieldArray({
    control,
    name: "qualifications"
  });

  const { fields: scheduleFields } = useFieldArray({
    control,
    name: "schedule"
  });

  const onSubmit = (data: Nurse) => {
    console.log("Nurse Form Data:", data);
    alert(`Nurse ${isEditMode ? 'updated' : 'added'} successfully!`);
    navigate('/nurses/list');
  };

  const inputClass = "flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 max-w-5xl mx-auto pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button type="button" variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-bold text-slate-900">{isEditMode ? 'Edit Nurse' : 'Add New Nurse'}</h1>
        </div>
        <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
          <Save className="h-4 w-4 mr-2" />
          {isEditMode ? 'Update Nurse' : 'Save Nurse'}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Photo & Basic Info */}
        <div className="lg:col-span-1 space-y-6">
           <Card>
            <CardHeader>
              <CardTitle className="text-center">Profile Photo</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center pb-6">
              <Controller
                control={control}
                name="photoUrl"
                render={({ field }) => (
                  <ProfilePhotoUploader 
                    currentPhotoUrl={field.value}
                    onPhotoChange={(url) => field.onChange(url)}
                  />
                )}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input {...register("fullName", { required: true })} placeholder="Emma Thompson" />
                {errors.fullName && <span className="text-xs text-red-500">Required</span>}
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" {...register("email", { required: true })} placeholder="nurse@hospital.com" />
              </div>
              <div className="space-y-2">
                <Label>Phone Number</Label>
                <Input {...register("phone", { required: true })} placeholder="+1 234 567 890" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Age</Label>
                  <Input type="number" {...register("age")} placeholder="28" />
                </div>
                <div className="space-y-2">
                  <Label>Gender</Label>
                  <select className={inputClass} {...register("gender")}>
                    <option value="">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <select className={inputClass} {...register("status")}>
                  <option value="Active">Active</option>
                  <option value="On Leave">On Leave</option>
                  <option value="Resigned">Resigned</option>
                </select>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Detailed Info */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Professional & Assignment Details</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-2">
                <Label>Role / Designation</Label>
                <select className={inputClass} {...register("role", { required: true })}>
                  <option value="">Select Role</option>
                  <option value="Head Nurse">Head Nurse</option>
                  <option value="Senior Nurse">Senior Nurse</option>
                  <option value="Staff Nurse">Staff Nurse</option>
                  <option value="Assistant Nurse">Assistant Nurse</option>
                  <option value="Intern">Intern</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>Department</Label>
                <select className={inputClass} {...register("department", { required: true })}>
                  <option value="">Select Department</option>
                  <option value="ICU">ICU</option>
                  <option value="Emergency">Emergency</option>
                  <option value="Pediatrics">Pediatrics</option>
                  <option value="Surgery">Surgery</option>
                  <option value="General Ward">General Ward</option>
                  <option value="OPD">OPD</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>Shift Assignment</Label>
                <select className={inputClass} {...register("shift", { required: true })}>
                  <option value="Morning">Morning</option>
                  <option value="Evening">Evening</option>
                  <option value="Night">Night</option>
                  <option value="Rotating">Rotating</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>Blood Group</Label>
                <select className={inputClass} {...register("bloodGroup")}>
                  <option value="">Select Blood Group</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>Aadhar / National ID</Label>
                <Input {...register("aadharId")} placeholder="XXXX-XXXX-XXXX" />
              </div>
              <div className="space-y-2">
                <Label>Joining Date</Label>
                <Input type="date" {...register("joiningDate")} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Address</Label>
                <Input {...register("address")} placeholder="Full residential address" />
              </div>
            </CardContent>
          </Card>

          {/* Qualifications */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Qualifications</CardTitle>
              <Button type="button" variant="outline" size="sm" onClick={() => appendQual({ id: Date.now().toString(), degree: '', institution: '', year: '' })}>
                <Plus className="h-4 w-4 mr-2" /> Add
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {qualFields.map((field, index) => (
                <div key={field.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end border p-4 rounded-lg bg-slate-50">
                  <div className="md:col-span-3 space-y-2">
                    <Label>Degree/Cert</Label>
                    <Input {...register(`qualifications.${index}.degree` as const)} placeholder="e.g. B.Sc Nursing" />
                  </div>
                  <div className="md:col-span-4 space-y-2">
                    <Label>Institution</Label>
                    <Input {...register(`qualifications.${index}.institution` as const)} placeholder="Institute Name" />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <Label>Year</Label>
                    <Input {...register(`qualifications.${index}.year` as const)} placeholder="YYYY" />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <Label>Doc</Label>
                    <Input type="file" className="text-xs" />
                  </div>
                  <div className="md:col-span-1">
                    <Button type="button" variant="destructive" size="icon" onClick={() => removeQual(index)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
              {qualFields.length === 0 && (
                <p className="text-sm text-slate-500 text-center py-4">No qualifications added yet.</p>
              )}
            </CardContent>
          </Card>

          {/* Schedule */}
          <Card>
            <CardHeader>
              <CardTitle>Shift Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-700 uppercase bg-slate-50">
                    <tr>
                      <th className="px-4 py-3">Day</th>
                      <th className="px-4 py-3">Avail</th>
                      <th className="px-4 py-3">Shift Time</th>
                      <th className="px-4 py-3">Break</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scheduleFields.map((field, index) => (
                      <tr key={field.id} className="border-b">
                        <td className="px-4 py-3 font-medium">{field.day}</td>
                        <td className="px-4 py-3">
                          <input type="checkbox" className="h-4 w-4 rounded border-slate-300" {...register(`schedule.${index}.isAvailable` as const)} />
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1">
                            <Input type="time" {...register(`schedule.${index}.startTime` as const)} className="w-24 h-8 text-xs" />
                            <span>-</span>
                            <Input type="time" {...register(`schedule.${index}.endTime` as const)} className="w-24 h-8 text-xs" />
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1">
                            <Input type="time" {...register(`schedule.${index}.breakStart` as const)} className="w-24 h-8 text-xs" />
                            <span>-</span>
                            <Input type="time" {...register(`schedule.${index}.breakEnd` as const)} className="w-24 h-8 text-xs" />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 shadow-lg md:pl-64 z-10">
        <div className="max-w-5xl mx-auto flex items-center justify-end gap-4">
          <Button type="button" variant="outline" onClick={() => navigate(-1)}>Cancel</Button>
          <Button type="submit" className="bg-blue-600 hover:bg-blue-700 min-w-[150px]">
            <Save className="h-4 w-4 mr-2" />
            {isEditMode ? 'Update Nurse' : 'Save Nurse'}
          </Button>
        </div>
      </div>
    </form>
  );
};
