import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Plus, Search, Download, AlertTriangle, Edit, Trash2, Filter } from 'lucide-react';
import { mockMedicines } from '../../data/mockPharmacy';

export const MedicineList = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All'); // All, Low Stock, Expired

  const filteredMedicines = mockMedicines.filter(med => {
    const matchesSearch = med.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          med.genericName.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterType === 'Low Stock') return matchesSearch && med.stockQuantity <= med.reorderLevel;
    if (filterType === 'Expired') return matchesSearch && new Date(med.expiryDate) < new Date();
    
    return matchesSearch;
  });

  const handleExport = () => {
    const headers = ["ID", "Name", "Batch", "Expiry", "Stock", "Price"];
    const csvContent = "data:text/csv;charset=utf-8," + 
      [
        headers.join(','),
        ...filteredMedicines.map(m => [m.id, m.name, m.batchNo, m.expiryDate, m.stockQuantity, m.price].join(','))
      ].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "medicine_inventory.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Pharmacy Inventory</h1>
          <p className="text-slate-500">Manage medicine stock, expiry, and pricing.</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => navigate('/pharmacy/billing')} variant="outline" className="border-blue-200 text-blue-700 hover:bg-blue-50">
            Go to Billing
          </Button>
          <Button onClick={() => navigate('/pharmacy/add')} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" /> Add Medicine
          </Button>
        </div>
      </div>

      {/* Alert Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-red-50 border-red-100">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-red-100 rounded-full text-red-600">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-red-600">Expired Medicines</p>
              <p className="text-2xl font-bold text-red-700">
                {mockMedicines.filter(m => new Date(m.expiryDate) < new Date()).length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-yellow-50 border-yellow-100">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-yellow-100 rounded-full text-yellow-600">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-yellow-600">Low Stock Alerts</p>
              <p className="text-2xl font-bold text-yellow-700">
                {mockMedicines.filter(m => m.stockQuantity <= m.reorderLevel).length}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Medicine List</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <Input 
                placeholder="Search medicine name or generic..." 
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="w-full md:w-48">
              <select 
                className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="All">All Items</option>
                <option value="Low Stock">Low Stock</option>
                <option value="Expired">Expired</option>
              </select>
            </div>
            <Button variant="outline" onClick={handleExport}>
              <Download className="h-4 w-4 mr-2" /> Export
            </Button>
          </div>

          <div className="rounded-md border border-slate-200 overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-700 uppercase text-xs font-semibold">
                <tr>
                  <th className="px-6 py-3">Medicine Name</th>
                  <th className="px-6 py-3">Batch / Expiry</th>
                  <th className="px-6 py-3">Stock</th>
                  <th className="px-6 py-3">Price</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {filteredMedicines.map((med) => {
                  const isExpired = new Date(med.expiryDate) < new Date();
                  const isLowStock = med.stockQuantity <= med.reorderLevel;
                  
                  return (
                    <tr key={med.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4">
                        <div className="font-medium text-slate-900">{med.name}</div>
                        <div className="text-xs text-slate-500">{med.genericName}</div>
                        <div className="text-xs text-slate-400">{med.manufacturer}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-slate-600">{med.batchNo}</div>
                        <div className={`text-xs font-medium ${isExpired ? 'text-red-600' : 'text-slate-500'}`}>
                          Exp: {med.expiryDate} {isExpired && '(Expired)'}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          isLowStock ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                        }`}>
                          {med.stockQuantity} Units
                        </span>
                        {isLowStock && <div className="text-xs text-red-500 mt-1">Reorder Level: {med.reorderLevel}</div>}
                      </td>
                      <td className="px-6 py-4 font-medium">
                        ${med.price.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4 text-blue-500" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
