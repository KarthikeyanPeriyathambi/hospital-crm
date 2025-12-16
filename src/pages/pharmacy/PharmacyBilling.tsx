import React from 'react';
import { PharmacyBillingForm } from '../../components/pharmacy/PharmacyBillingForm';
import { Button } from '../../components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const PharmacyBilling = () => {
  const navigate = useNavigate();
  return (
    <div className="container mx-auto p-4 space-y-6">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={() => navigate('/pharmacy/inventory')}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
           <h1 className="text-2xl font-bold text-slate-900">Pharmacy Billing</h1>
           <p className="text-slate-500">Create invoices and dispense medicines.</p>
        </div>
      </div>
      <PharmacyBillingForm />
    </div>
  );
};
