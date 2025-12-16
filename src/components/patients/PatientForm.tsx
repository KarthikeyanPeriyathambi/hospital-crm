import React, { useState } from 'react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Save, ArrowLeft, Upload, Plus, Trash2, FileText, User, Activity, Users, File } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Patient } from '../../types/patient';
import { ProfilePhotoUploader } from '../common/ProfilePhotoUploader';
import { mockDoctors } from '../../data/mockDoctors';
import { cn } from '../../lib/utils';

interface PatientFormProps {
  initialData?: Patient;
  isEditMode?: boolean;
}

type Tab = 'personal' | 'medical' | 'family' | 'documents';

export const PatientForm: React.FC<PatientFormProps> = ({ initialData, isEditMode = false }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('personal');
  
  const { register, control, handleSubmit, watch, formState: { errors } } = useForm<Patient>({
    defaultValues: initialData || {
      paymentMode: 'Self-Pay',
      gender: 'Male',
      bloodGroup: '',
      allergies: [],
      chronicDiseases: [],
      documents: [],
      familyMembers: [],
      medicalHistory: [],
      surgeries: [],
      currentMedications: []
    }
  });

  // Field Arrays for Dynamic Lists
  const { fields: docFields, append: appendDoc, remove: removeDoc } = useFieldArray({ control, name: "documents" });
  const { fields: familyFields, append: appendFamily, remove: removeFamily } = useFieldArray({ control, name: "familyMembers" });
  const { fields: historyFields, append: appendHistory, remove: removeHistory } = useFieldArray({ control, name: "medicalHistory" });
  const { fields: surgeryFields, append: appendSurgery, remove: removeSurgery } = useFieldArray({ control, name: "surgeries" });
  const { fields: medFields, append: appendMed, remove: removeMed } = useFieldArray({ control, name: "currentMedications" });

  const paymentMode = watch('paymentMode');

  const onSubmit = (data: Patient) => {
    console.log("Patient Data:", data);
    alert(`Patient ${isEditMode ? 'updated' : 'registered'} successfully!`);
    navigate('/patients/list');
  };

  const inputClass = "flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-6xl mx-auto pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button type="button" variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-bold text-slate-900">{isEditMode ? 'Edit Patient' : 'Register New Patient'}</h1>
        </div>
        <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
          <Save className="h-4 w-4 mr-2" />
          {isEditMode ? 'Update Patient' : 'Register Patient'}
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 rounded-lg bg-slate-100 p-1">
        {[
          { id: 'personal', label: 'Personal Details', icon: User },
          { id: 'medical', label: 'Medical History', icon: Activity },
          { id: 'family', label: 'Family & Insurance', icon: Users },
          { id: 'documents', label: 'Documents', icon: File },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as Tab)}
            className={cn(
              "flex items-center gap-2 w-full rounded-md py-2.5 text-sm font-medium leading-5 ring-white ring-opacity-60 ring-offset-2 ring-offset-blue-400 focus:outline-none focus:ring-2",
              activeTab === tab.id
                ? "bg-white text-blue-700 shadow"
                : "text-slate-600 hover:bg-white/[0.12] hover:text-slate-800"
            )}
          >
            <div className="mx-auto flex items-center gap-2">
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </div>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="mt-4">
        {/* TAB 1: PERSONAL DETAILS */}
        {activeTab === 'personal' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Patient Photo</CardTitle>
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
            </div>
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Demographics</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Full Name <span className="text-red-500">*</span></Label>
                    <Input {...register("fullName", { required: true })} placeholder="John Doe" />
                    {errors.fullName && <span className="text-xs text-red-500">Required</span>}
                  </div>
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input type="email" {...register("email")} placeholder="patient@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label>Date of Birth <span className="text-red-500">*</span></Label>
                    <Input type="date" {...register("dob", { required: true })} />
                  </div>
                  <div className="space-y-2">
                    <Label>Age</Label>
                    <Input type="number" {...register("age")} placeholder="Age" />
                  </div>
                  <div className="space-y-2">
                    <Label>Gender</Label>
                    <select className={inputClass} {...register("gender")}>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label>Phone Number <span className="text-red-500">*</span></Label>
                    <Input {...register("phone", { required: true })} placeholder="+1 234 567 890" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label>Address</Label>
                    <Input {...register("address")} placeholder="Full residential address" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* TAB 2: MEDICAL HISTORY */}
        {activeTab === 'medical' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>General Medical Info</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Blood Group</Label>
                  <select className={inputClass} {...register("bloodGroup")}>
                    <option value="">Unknown</option>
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
                  <Label>Primary Doctor</Label>
                  <select className={inputClass} {...register("primaryDoctorId")}>
                    <option value="">Select Doctor</option>
                    {mockDoctors.map(doc => (
                      <option key={doc.id} value={doc.id}>{doc.fullName} ({doc.department})</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Known Allergies (Comma separated)</Label>
                  <Input placeholder="e.g. Peanuts, Penicillin" {...register("allergies")} />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Chronic Diseases (Comma separated)</Label>
                  <Input placeholder="e.g. Diabetes, Hypertension" {...register("chronicDiseases")} />
                </div>
              </CardContent>
            </Card>

            {/* Past Diagnosis */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Past Diagnosis / Medical History</CardTitle>
                <Button type="button" variant="outline" size="sm" onClick={() => appendHistory({ id: Date.now().toString(), condition: '', diagnosisDate: '', status: 'Active' })}>
                  <Plus className="h-4 w-4 mr-2" /> Add Condition
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {historyFields.map((field, index) => (
                  <div key={field.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end border p-4 rounded-lg bg-slate-50">
                    <div className="md:col-span-4 space-y-2">
                      <Label>Condition</Label>
                      <Input {...register(`medicalHistory.${index}.condition` as const)} placeholder="e.g. Migraine" />
                    </div>
                    <div className="md:col-span-3 space-y-2">
                      <Label>Date</Label>
                      <Input type="date" {...register(`medicalHistory.${index}.diagnosisDate` as const)} />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <Label>Status</Label>
                      <select className={inputClass} {...register(`medicalHistory.${index}.status` as const)}>
                        <option value="Active">Active</option>
                        <option value="Managed">Managed</option>
                        <option value="Cured">Cured</option>
                      </select>
                    </div>
                     <div className="md:col-span-2 space-y-2">
                      <Label>Notes</Label>
                      <Input {...register(`medicalHistory.${index}.notes` as const)} placeholder="Optional" />
                    </div>
                    <div className="md:col-span-1">
                      <Button type="button" variant="destructive" size="icon" onClick={() => removeHistory(index)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Surgeries */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Surgeries</CardTitle>
                <Button type="button" variant="outline" size="sm" onClick={() => appendSurgery({ id: Date.now().toString(), procedureName: '', date: '' })}>
                  <Plus className="h-4 w-4 mr-2" /> Add Surgery
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {surgeryFields.map((field, index) => (
                  <div key={field.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end border p-4 rounded-lg bg-slate-50">
                    <div className="md:col-span-4 space-y-2">
                      <Label>Procedure</Label>
                      <Input {...register(`surgeries.${index}.procedureName` as const)} placeholder="e.g. Appendectomy" />
                    </div>
                    <div className="md:col-span-3 space-y-2">
                      <Label>Date</Label>
                      <Input type="date" {...register(`surgeries.${index}.date` as const)} />
                    </div>
                    <div className="md:col-span-4 space-y-2">
                      <Label>Surgeon / Hospital</Label>
                      <Input {...register(`surgeries.${index}.surgeon` as const)} placeholder="Dr. Name or Hospital" />
                    </div>
                    <div className="md:col-span-1">
                      <Button type="button" variant="destructive" size="icon" onClick={() => removeSurgery(index)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Medications */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Ongoing Medications</CardTitle>
                <Button type="button" variant="outline" size="sm" onClick={() => appendMed({ id: Date.now().toString(), name: '', dosage: '', frequency: '', startDate: '' })}>
                  <Plus className="h-4 w-4 mr-2" /> Add Medication
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {medFields.map((field, index) => (
                  <div key={field.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end border p-4 rounded-lg bg-slate-50">
                    <div className="md:col-span-3 space-y-2">
                      <Label>Medicine Name</Label>
                      <Input {...register(`currentMedications.${index}.name` as const)} placeholder="e.g. Paracetamol" />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <Label>Dosage</Label>
                      <Input {...register(`currentMedications.${index}.dosage` as const)} placeholder="500mg" />
                    </div>
                    <div className="md:col-span-3 space-y-2">
                      <Label>Frequency</Label>
                      <Input {...register(`currentMedications.${index}.frequency` as const)} placeholder="Twice Daily" />
                    </div>
                    <div className="md:col-span-3 space-y-2">
                      <Label>Start Date</Label>
                      <Input type="date" {...register(`currentMedications.${index}.startDate` as const)} />
                    </div>
                    <div className="md:col-span-1">
                      <Button type="button" variant="destructive" size="icon" onClick={() => removeMed(index)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {/* TAB 3: FAMILY & INSURANCE */}
        {activeTab === 'family' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Emergency Contact</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label>Contact Name</Label>
                  <Input {...register("emergencyContactName", { required: true })} placeholder="Relative Name" />
                </div>
                <div className="space-y-2">
                  <Label>Relation</Label>
                  <Input {...register("emergencyContactRelation", { required: true })} placeholder="e.g. Spouse, Parent" />
                </div>
                <div className="space-y-2">
                  <Label>Phone Number</Label>
                  <Input {...register("emergencyContactPhone", { required: true })} placeholder="+1 234 567 890" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Family Members</CardTitle>
                <Button type="button" variant="outline" size="sm" onClick={() => appendFamily({ id: Date.now().toString(), name: '', relation: '', phone: '' })}>
                  <Plus className="h-4 w-4 mr-2" /> Add Family Member
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {familyFields.map((field, index) => (
                  <div key={field.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end border p-4 rounded-lg bg-slate-50">
                    <div className="md:col-span-4 space-y-2">
                      <Label>Name</Label>
                      <Input {...register(`familyMembers.${index}.name` as const)} placeholder="Name" />
                    </div>
                    <div className="md:col-span-3 space-y-2">
                      <Label>Relation</Label>
                      <Input {...register(`familyMembers.${index}.relation` as const)} placeholder="e.g. Son" />
                    </div>
                    <div className="md:col-span-3 space-y-2">
                      <Label>Phone</Label>
                      <Input {...register(`familyMembers.${index}.phone` as const)} placeholder="Optional" />
                    </div>
                    <div className="md:col-span-1 space-y-2">
                      <Label>Age</Label>
                      <Input type="number" {...register(`familyMembers.${index}.age` as const)} placeholder="Age" />
                    </div>
                    <div className="md:col-span-1">
                      <Button type="button" variant="destructive" size="icon" onClick={() => removeFamily(index)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                {familyFields.length === 0 && <p className="text-sm text-slate-500">No family members added.</p>}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Insurance Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Payment Mode</Label>
                  <select className={inputClass} {...register("paymentMode")}>
                    <option value="Self-Pay">Self-Pay</option>
                    <option value="Insurance">Insurance</option>
                  </select>
                </div>

                {paymentMode === 'Insurance' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Insurance Provider</Label>
                      <Input {...register("insuranceProvider")} placeholder="Provider Name" />
                    </div>
                    <div className="space-y-2">
                      <Label>Insurance ID / Policy No</Label>
                      <Input {...register("insuranceId")} placeholder="Policy Number" />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* TAB 4: DOCUMENTS */}
        {activeTab === 'documents' && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Documents</CardTitle>
              <Button 
                type="button" 
                variant="outline" 
                size="sm" 
                onClick={() => appendDoc({ id: Date.now().toString(), name: '', type: 'PDF', date: new Date().toISOString().split('T')[0] })}
              >
                <Plus className="h-4 w-4 mr-2" /> Add Document
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {docFields.map((field, index) => (
                <div key={field.id} className="flex flex-col md:flex-row gap-4 items-end border p-4 rounded-lg bg-slate-50">
                  <div className="flex-1 space-y-2 w-full">
                    <Label>Document Name</Label>
                    <Input {...register(`documents.${index}.name` as const, { required: true })} placeholder="e.g. Lab Report" />
                  </div>
                  <div className="w-full md:w-32 space-y-2">
                    <Label>Type</Label>
                    <select className={inputClass} {...register(`documents.${index}.type` as const)}>
                      <option value="PDF">PDF</option>
                      <option value="JPG">JPG</option>
                      <option value="PNG">PNG</option>
                      <option value="DOC">DOC</option>
                    </select>
                  </div>
                  <div className="w-full md:w-48 space-y-2">
                     <Label>File</Label>
                     <Input type="file" className="text-xs" />
                  </div>
                  <Button type="button" variant="destructive" size="icon" onClick={() => removeDoc(index)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              
              {docFields.length === 0 && (
                <div className="text-center py-8 border-2 border-dashed border-slate-200 rounded-lg">
                  <FileText className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-sm text-slate-500">No documents added yet.</p>
                  <p className="text-xs text-slate-400">Click "Add Document" to upload files.</p>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 shadow-lg md:pl-64 z-10">
        <div className="max-w-6xl mx-auto flex items-center justify-end gap-4">
          <Button type="button" variant="outline" onClick={() => navigate(-1)}>Cancel</Button>
          <Button type="submit" className="bg-blue-600 hover:bg-blue-700 min-w-[150px]">
            <Save className="h-4 w-4 mr-2" />
            {isEditMode ? 'Update Patient' : 'Register Patient'}
          </Button>
        </div>
      </div>
    </form>
  );
};
