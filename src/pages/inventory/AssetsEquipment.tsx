import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { mockEquipment } from '../../data/mockInventory';
import { Plus, Wrench, AlertTriangle } from 'lucide-react';

export const AssetsEquipment = () => {
  return (
    <div className="space-y-6 container mx-auto p-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Assets & Equipment</h1>
          <p className="text-slate-500">Track medical devices and maintenance schedules.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="h-4 w-4 mr-2" /> Add Equipment
        </Button>
      </div>

      <div className="rounded-md border border-slate-200 overflow-hidden bg-white">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-700 uppercase text-xs font-semibold">
            <tr>
              <th className="px-6 py-3">Name/Model</th>
              <th className="px-6 py-3">Serial No</th>
              <th className="px-6 py-3">Department</th>
              <th className="px-6 py-3">Warranty Expiry</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {mockEquipment.map((eq) => (
              <tr key={eq.id} className="hover:bg-slate-50">
                <td className="px-6 py-4">
                  <div className="font-medium text-slate-900">{eq.name}</div>
                  <div className="text-xs text-slate-500">{eq.model} • {eq.manufacturer}</div>
                </td>
                <td className="px-6 py-4 font-mono text-xs">{eq.serialNumber}</td>
                <td className="px-6 py-4">{eq.department}</td>
                <td className="px-6 py-4">{eq.warrantyExpiry}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                    eq.status === 'Operational' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {eq.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <Button variant="outline" size="sm" className="text-orange-600 border-orange-200 hover:bg-orange-50">
                    <Wrench className="h-4 w-4 mr-2" /> Schedule Service
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
