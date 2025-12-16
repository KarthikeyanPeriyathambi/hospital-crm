import React, { useState, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '../../components/ui/card';
import { Save, Plus, Trash2, ArrowLeft, Calculator } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { mockPatients } from '../../data/mockPatients';
import { mockDoctors } from '../../data/mockDoctors';
import { Invoice } from '../../types/billing';

export const CreateInvoice = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  // Get pre-fill data from URL
  const prefillPatientId = searchParams.get('patientId') || '';
  const prefillDoctorId = searchParams.get('doctorId') || '';

  const { register, control, handleSubmit, watch, setValue } = useForm<Invoice>({
    defaultValues: {
      patientId: prefillPatientId,
      doctorId: prefillDoctorId,
      date: new Date().toISOString().split('T')[0],
      dueDate: new Date().toISOString().split('T')[0],
      items: [{ id: Date.now().toString(), description: '', category: 'Consultation', quantity: 1, unitPrice: 0, total: 0 }],
      taxAmount: 0,
      discountAmount: 0,
      status: 'Pending'
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items"
  });

  const items = watch("items");
  const tax = watch("taxAmount");
  const discount = watch("discountAmount");

  const [subTotal, setSubTotal] = useState(0);
  const [grandTotal, setGrandTotal] = useState(0);

  useEffect(() => {
    const newSubTotal = items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
    setSubTotal(newSubTotal);
    
    const calculatedTax = (newSubTotal * (tax || 0)) / 100;
    const finalTotal = newSubTotal + calculatedTax - (discount || 0);
    setGrandTotal(finalTotal);
  }, [items, tax, discount]);

  const onSubmit = (data: Invoice) => {
    const patient = mockPatients.find(p => p.id === data.patientId);
    const finalData = {
      ...data,
      patientName: patient?.fullName || 'Unknown',
      subTotal,
      totalAmount: grandTotal,
    };
    console.log("Invoice Data:", finalData);
    alert("Invoice Created Successfully!");
    navigate('/billing');
  };

  const inputClass = "flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="container mx-auto p-4 max-w-5xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Button type="button" variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-bold text-slate-900">Create Invoice</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Patient & Invoice Info</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Patient <span className="text-red-500">*</span></Label>
                  <select className={inputClass} {...register("patientId", { required: true })}>
                    <option value="">Select Patient</option>
                    {mockPatients.map(p => (
                      <option key={p.id} value={p.id}>{p.fullName} (ID: {p.id})</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Referring Doctor</Label>
                  <select className={inputClass} {...register("doctorId")}>
                    <option value="">Select Doctor</option>
                    {mockDoctors.map(d => (
                      <option key={d.id} value={d.id}>{d.fullName}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Invoice Date</Label>
                  <Input type="date" {...register("date")} />
                </div>
                <div className="space-y-2">
                  <Label>Due Date</Label>
                  <Input type="date" {...register("dueDate")} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Line Items</CardTitle>
                <Button type="button" size="sm" onClick={() => append({ id: Date.now().toString(), description: '', category: 'Consultation', quantity: 1, unitPrice: 0, total: 0 })}>
                  <Plus className="h-4 w-4 mr-2" /> Add Item
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {fields.map((field, index) => (
                  <div key={field.id} className="grid grid-cols-12 gap-2 items-end border-b pb-4">
                    <div className="col-span-4 space-y-1">
                      <Label className="text-xs">Description</Label>
                      <Input {...register(`items.${index}.description` as const)} placeholder="Item name" />
                    </div>
                    <div className="col-span-3 space-y-1">
                      <Label className="text-xs">Category</Label>
                      <select className={inputClass} {...register(`items.${index}.category` as const)}>
                        <option value="Consultation">Consultation</option>
                        <option value="Lab Test">Lab Test</option>
                        <option value="Pharmacy">Pharmacy</option>
                        <option value="IPD">IPD</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div className="col-span-2 space-y-1">
                      <Label className="text-xs">Price</Label>
                      <Input type="number" {...register(`items.${index}.unitPrice` as const)} placeholder="0.00" />
                    </div>
                    <div className="col-span-1 space-y-1">
                      <Label className="text-xs">Qty</Label>
                      <Input type="number" {...register(`items.${index}.quantity` as const)} placeholder="1" />
                    </div>
                    <div className="col-span-1 space-y-1">
                      <Label className="text-xs">Total</Label>
                      <div className="flex h-10 items-center text-sm font-medium">
                        {(items[index]?.quantity || 0) * (items[index]?.unitPrice || 0)}
                      </div>
                    </div>
                    <div className="col-span-1">
                      <Button type="button" variant="ghost" size="icon" className="text-red-500" onClick={() => remove(index)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <Card className="bg-slate-50 border-slate-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-5 w-5" /> Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Sub Total:</span>
                  <span className="font-medium">${subTotal.toFixed(2)}</span>
                </div>
                <div className="space-y-2">
                  <Label>Tax (%)</Label>
                  <Input type="number" {...register("taxAmount")} placeholder="0" />
                </div>
                <div className="space-y-2">
                  <Label>Discount ($)</Label>
                  <Input type="number" {...register("discountAmount")} placeholder="0" />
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
                   <Label>Status</Label>
                   <select className={inputClass} {...register("status")}>
                     <option value="Pending">Pending</option>
                     <option value="Paid">Paid</option>
                     <option value="Overdue">Overdue</option>
                   </select>
                </div>
                <div className="border-t border-slate-200 pt-4 mt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-slate-800">Total:</span>
                    <span className="text-2xl font-bold text-blue-600">${grandTotal.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 h-12 text-lg">
                  Generate Invoice
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
};
