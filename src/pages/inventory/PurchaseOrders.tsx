import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { mockPurchaseOrders } from '../../data/mockInventory';
import { Plus, ShoppingCart } from 'lucide-react';

export const PurchaseOrders = () => {
  return (
    <div className="space-y-6 container mx-auto p-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Purchase Orders</h1>
          <p className="text-slate-500">Manage stock replenishment and supplier orders.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="h-4 w-4 mr-2" /> Create PO
        </Button>
      </div>

      <div className="grid gap-6">
        {mockPurchaseOrders.map((po) => (
          <Card key={po.id}>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
                <div>
                  <h3 className="font-bold text-lg text-slate-900">PO #{po.id}</h3>
                  <p className="text-sm text-slate-500">Supplier: {po.supplierName}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">Order Date: {po.orderDate}</p>
                  <p className="text-sm text-slate-500">Expected: {po.expectedDelivery}</p>
                </div>
              </div>

              <div className="bg-slate-50 rounded-lg p-4 mb-4">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs text-slate-500 uppercase">
                      <th className="pb-2">Item</th>
                      <th className="pb-2 text-right">Qty</th>
                      <th className="pb-2 text-right">Unit Price</th>
                      <th className="pb-2 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {po.items.map((item, idx) => (
                      <tr key={idx}>
                        <td className="py-2">{item.itemName}</td>
                        <td className="py-2 text-right">{item.quantity}</td>
                        <td className="py-2 text-right">${item.unitPrice}</td>
                        <td className="py-2 text-right font-medium">${item.quantity * item.unitPrice}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-between items-center border-t pt-4">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium">
                    {po.status}
                  </span>
                </div>
                <div className="text-xl font-bold text-slate-900">
                  Total: ${po.totalAmount}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
