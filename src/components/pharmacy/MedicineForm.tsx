import React from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Save, ArrowLeft, Upload } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Medicine } from '../../types/pharmacy';

interface MedicineFormProps {
  initialData?: Medicine;
  isEditMode?: boolean;
}

export const MedicineForm: React.FC<MedicineFormProps> = ({ initialData, isEditMode = false }) => {
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm<Medicine>({
    defaultValues: initialData || {
      stockQuantity: 0,
      price: 0,
      reorderLevel: 10
    }
  });

  const onSubmit = (data: Medicine) => {
    console.log("Medicine Data:", data);
    alert(`Medicine ${isEditMode ? 'updated' : 'added'} successfully!`);
    navigate('/pharmacy/inventory');
  };

  const inputClass = "flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button type="button" variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-bold text-slate-900">{isEditMode ? 'Edit Medicine' : 'Add New Medicine'}</h1>
        </div>
        <div className="flex gap-2">
           {!isEditMode && (
             <Button type="button" variant="outline" className="gap-2">
               <Upload className="h-4 w-4" /> Bulk Upload
             </Button>
           )}
           <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
            <Save className="h-4 w-4 mr-2" />
            {isEditMode ? 'Update Stock' : 'Save Medicine'}
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Medicine Details</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label>Medicine Name <span className="text-red-500">*</span></Label>
            <Input {...register("name", { required: true })} placeholder="e.g. Paracetamol 500mg" />
          </div>
          <div className="space-y-2">
            <Label>Generic Name</Label>
            <Input {...register("genericName")} placeholder="e.g. Acetaminophen" />
          </div>
          <div className="space-y-2">
            <Label>Category</Label>
            <select className={inputClass} {...register("category")}>
              <option value="">Select Category</option>
              <option value="Antibiotic">Antibiotic</option>
              <option value="Analgesic">Analgesic</option>
              <option value="Antipyretic">Antipyretic</option>
              <option value="Antiseptic">Antiseptic</option>
              <option value="Supplement">Supplement</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label>Manufacturer</Label>
            <Input {...register("manufacturer")} placeholder="Pharma Company Name" />
          </div>
          <div className="space-y-2">
            <Label>Batch Number <span className="text-red-500">*</span></Label>
            <Input {...register("batchNo", { required: true })} placeholder="BATCH-001" />
          </div>
          <div className="space-y-2">
            <Label>Expiry Date <span className="text-red-500">*</span></Label>
            <Input type="date" {...register("expiryDate", { required: true })} />
          </div>
          <div className="space-y-2">
            <Label>Price (per unit) <span className="text-red-500">*</span></Label>
            <Input type="number" step="0.01" {...register("price", { required: true })} placeholder="0.00" />
          </div>
          <div className="space-y-2">
            <Label>Initial Stock Quantity</Label>
            <Input type="number" {...register("stockQuantity")} placeholder="0" />
          </div>
          <div className="space-y-2">
            <Label>Reorder Level (Low Stock Alert)</Label>
            <Input type="number" {...register("reorderLevel")} placeholder="10" />
          </div>
          <div className="space-y-2">
            <Label>Storage Location</Label>
            <Input {...register("location")} placeholder="e.g. Shelf A-1" />
          </div>
        </CardContent>
      </Card>
    </form>
  );
};
