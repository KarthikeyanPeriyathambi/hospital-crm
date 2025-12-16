import React, { useState, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '../ui/card';
import { Save, Trash2, Plus, Calculator, Printer } from 'lucide-react';
import { mockMedicines } from '../../data/mockPharmacy';
import { mockPatients } from '../../data/mockPatients';
import { PharmacyBill } from '../../types/pharmacy';

export const PharmacyBillingForm = () => {
  const { register, control, handleSubmit, watch, setValue } = useForm<PharmacyBill>({
    defaultValues: {
      items: [{ medicineId: '', quantity: 1, price: 0, total: 0 }],
      tax: 0,
      discount: 0,
      date: new Date().toISOString().split('T')[0],
      status: 'Paid'
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items"
  });

  // Watch values for calculation
  const items = watch("items");
  const tax = watch("tax");
  const discount = watch("discount");

  const [grandTotal, setGrandTotal] = useState(0);
  const [subTotal, setSubTotal] = useState(0);

  // Calculate totals whenever items change
  useEffect(() => {
    let newSubTotal = 0;
    items.forEach((item, index) => {
      const medicine = mockMedicines.find(m => m.id === item.medicineId);
      if (medicine) {
        const lineTotal = (medicine.price * item.quantity);
        newSubTotal += lineTotal;
        // Update price in form if not set manually (optional logic)
      }
    });
    setSubTotal(newSubTotal);
    
    const taxAmount = (newSubTotal * (tax || 0)) / 100;
    const discountAmount = discount || 0;
    setGrandTotal(newSubTotal + taxAmount - discountAmount);
  }, [items, tax, discount]);

  const handleMedicineChange = (index: number, medicineId: string) => {
    const medicine = mockMedicines.find(m => m.id === medicineId);
    if (medicine) {
      setValue(`items.${index}.price`, medicine.price);
      setValue(`items.${index}.medicineName`, medicine.name);
      setValue(`items.${index}.batchNo`, medicine.batchNo);
    }
  };

  const onSubmit = (data: PharmacyBill) => {
    const finalData = { ...data, subTotal, grandTotal };
    console.log("Bill Data:", finalData);
    alert("Bill generated successfully!");
  };

  const inputClass = "flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Billing Details */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Patient & Invoice Details</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Patient Name</Label>
                <select className={inputClass} {...register("patientId")}>
                  <option value="">Select Patient (Optional)</option>
                  {mockPatients.map(p => (
                    <option key={p.id} value={p.id}>{p.fullName}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label>Doctor Name</Label>
                <Input {...register("doctorName")} placeholder="Prescribing Doctor" />
              </div>
              <div className="space-y-2">
                <Label>Date</Label>
                <Input type="date" {...register("date")} />
              </div>
              <div className="space-y-2">
                <Label>Payment Mode</Label>
                <select className={inputClass} {...register("paymentMode")}>
                  <option value="Cash">Cash</option>
                  <option value="Card">Card</option>
                  <option value="UPI">UPI</option>
                  <option value="Insurance">Insurance</option>
                </select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Prescription Items</CardTitle>
              <Button type="button" size="sm" onClick={() => append({ medicineId: '', quantity: 1, price: 0, total: 0 })}>
                <Plus className="h-4 w-4 mr-2" /> Add Item
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {fields.map((field, index) => (
                <div key={field.id} className="grid grid-cols-12 gap-2 items-end border-b pb-4">
                  <div className="col-span-4 space-y-1">
                    <Label className="text-xs">Medicine</Label>
                    <select 
                      className={inputClass} 
                      {...register(`items.${index}.medicineId` as const)}
                      onChange={(e) => handleMedicineChange(index, e.target.value)}
                    >
                      <option value="">Select Medicine</option>
                      {mockMedicines.map(m => (
                        <option key={m.id} value={m.id}>{m.name} (Stock: {m.stockQuantity})</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-span-2 space-y-1">
                    <Label className="text-xs">Batch</Label>
                    <Input {...register(`items.${index}.batchNo` as const)} readOnly className="bg-slate-50" />
                  </div>
                  <div className="col-span-2 space-y-1">
                    <Label className="text-xs">Price</Label>
                    <Input type="number" {...register(`items.${index}.price` as const)} readOnly className="bg-slate-50" />
                  </div>
                  <div className="col-span-2 space-y-1">
                    <Label className="text-xs">Qty</Label>
                    <Input type="number" min="1" {...register(`items.${index}.quantity` as const)} />
                  </div>
                  <div className="col-span-1 space-y-1">
                    <Label className="text-xs">Total</Label>
                    <div className="flex h-10 items-center text-sm font-medium">
                      {(items[index]?.price || 0) * (items[index]?.quantity || 0)}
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

        {/* Right: Calculation Summary */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="bg-slate-50 border-slate-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" /> Billing Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Sub Total:</span>
                <span className="font-medium">${subTotal.toFixed(2)}</span>
              </div>
              <div className="space-y-2">
                <Label>Tax (%)</Label>
                <Input type="number" {...register("tax")} placeholder="0" />
              </div>
              <div className="space-y-2">
                <Label>Discount ($)</Label>
                <Input type="number" {...register("discount")} placeholder="0" />
              </div>
              <div className="border-t border-slate-200 pt-4 mt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-slate-800">Grand Total:</span>
                  <span className="text-2xl font-bold text-blue-600">${grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-3">
              <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 h-12 text-lg">
                Generate Bill
              </Button>
              <Button type="button" variant="outline" className="w-full">
                <Printer className="h-4 w-4 mr-2" /> Print Preview
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </form>
  );
};
