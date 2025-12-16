import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { ArrowLeft, Printer, Download, Mail } from 'lucide-react';
import { mockInvoices } from '../../data/mockBilling';

export const InvoiceDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const invoice = mockInvoices.find(inv => inv.id === id);

  if (!invoice) return <div>Invoice not found</div>;

  return (
    <div className="container mx-auto p-4 max-w-4xl space-y-6">
      <div className="flex items-center justify-between print:hidden">
        <Button variant="ghost" onClick={() => navigate('/billing')}>
          <ArrowLeft className="h-4 w-4 mr-2" /> Back
        </Button>
        <div className="flex gap-2">
          <Button variant="outline">
            <Mail className="h-4 w-4 mr-2" /> Email
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" /> PDF
          </Button>
          <Button onClick={() => window.print()}>
            <Printer className="h-4 w-4 mr-2" /> Print
          </Button>
        </div>
      </div>

      <Card className="print:shadow-none print:border-none">
        <CardContent className="p-8 space-y-8">
          {/* Header */}
          <div className="flex justify-between items-start border-b pb-8">
            <div>
              <div className="h-10 w-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl mb-2">
                H
              </div>
              <h2 className="text-2xl font-bold text-slate-900">MediCare Hospital</h2>
              <p className="text-slate-500 text-sm">123 Health Avenue, Medical District</p>
              <p className="text-slate-500 text-sm">New York, NY 10001</p>
              <p className="text-slate-500 text-sm">Phone: (555) 123-4567</p>
            </div>
            <div className="text-right">
              <h1 className="text-3xl font-bold text-slate-900 mb-2">INVOICE</h1>
              <p className="text-slate-500">#{invoice.id}</p>
              <div className="mt-4 inline-block px-4 py-1 rounded-full bg-green-100 text-green-800 font-bold text-sm uppercase">
                {invoice.status}
              </div>
            </div>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">Bill To</h3>
              <p className="font-medium text-slate-900">{invoice.patientName}</p>
              <p className="text-slate-500 text-sm">Patient ID: {invoice.patientId}</p>
            </div>
            <div className="text-right">
              <div className="space-y-1">
                <div className="flex justify-end gap-4">
                  <span className="text-slate-500 text-sm">Invoice Date:</span>
                  <span className="font-medium text-sm">{invoice.date}</span>
                </div>
                <div className="flex justify-end gap-4">
                  <span className="text-slate-500 text-sm">Due Date:</span>
                  <span className="font-medium text-sm">{invoice.dueDate}</span>
                </div>
                {invoice.doctorName && (
                  <div className="flex justify-end gap-4">
                    <span className="text-slate-500 text-sm">Doctor:</span>
                    <span className="font-medium text-sm">{invoice.doctorName}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Items Table */}
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-700 uppercase text-xs font-semibold">
                <tr>
                  <th className="px-6 py-3">Description</th>
                  <th className="px-6 py-3">Category</th>
                  <th className="px-6 py-3 text-right">Qty</th>
                  <th className="px-6 py-3 text-right">Price</th>
                  <th className="px-6 py-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {invoice.items.map((item) => (
                  <tr key={item.id}>
                    <td className="px-6 py-4 font-medium">{item.description}</td>
                    <td className="px-6 py-4 text-slate-500">{item.category}</td>
                    <td className="px-6 py-4 text-right">{item.quantity}</td>
                    <td className="px-6 py-4 text-right">${item.unitPrice.toFixed(2)}</td>
                    <td className="px-6 py-4 text-right font-medium">${item.total.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="flex justify-end">
            <div className="w-64 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Sub Total:</span>
                <span className="font-medium">${invoice.subTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Tax:</span>
                <span className="font-medium">${invoice.taxAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Discount:</span>
                <span className="font-medium text-red-600">-${invoice.discountAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t pt-2 mt-2">
                <span>Total:</span>
                <span className="text-blue-600">${invoice.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t pt-8 text-center text-slate-500 text-sm">
            <p>Thank you for choosing MediCare Hospital.</p>
            <p>For any queries, please contact billing@medicare.com</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
