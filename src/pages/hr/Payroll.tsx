import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { mockPayroll } from '../../data/mockHR';
import { Download, DollarSign } from 'lucide-react';

export const Payroll = () => {
  return (
    <div className="space-y-6 container mx-auto p-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Payroll</h1>
          <p className="text-slate-500">Manage salaries and payslips.</p>
        </div>
        <Button className="bg-green-600 hover:bg-green-700">
          <DollarSign className="h-4 w-4 mr-2" /> Process Payroll
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Salary Records</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border border-slate-200 overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-700 uppercase text-xs font-semibold">
                <tr>
                  <th className="px-6 py-3">Employee</th>
                  <th className="px-6 py-3">Month</th>
                  <th className="px-6 py-3">Basic</th>
                  <th className="px-6 py-3">Allowances</th>
                  <th className="px-6 py-3">Deductions</th>
                  <th className="px-6 py-3">Net Salary</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {mockPayroll.map((pay) => (
                  <tr key={pay.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium">{pay.employeeName}</td>
                    <td className="px-6 py-4">{pay.month}</td>
                    <td className="px-6 py-4">${pay.basicSalary}</td>
                    <td className="px-6 py-4 text-green-600">+${pay.allowances}</td>
                    <td className="px-6 py-4 text-red-600">-${pay.deductions}</td>
                    <td className="px-6 py-4 font-bold">${pay.netSalary}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-800">
                        {pay.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4 mr-2" /> Slip
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
