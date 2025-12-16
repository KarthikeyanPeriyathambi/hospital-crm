import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { mockLeaves } from '../../data/mockHR';
import { Check, X } from 'lucide-react';

export const LeaveManagement = () => {
  return (
    <div className="space-y-6 container mx-auto p-4">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Leave Management</h1>
        <p className="text-slate-500">Review and approve staff leave requests.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockLeaves.map((leave) => (
          <Card key={leave.id} className="border-l-4 border-l-blue-500">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg">{leave.employeeName}</h3>
                  <p className="text-sm text-slate-500">ID: {leave.employeeId}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  leave.status === 'Approved' ? 'bg-green-100 text-green-800' : 
                  leave.status === 'Rejected' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {leave.status}
                </span>
              </div>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Type:</span>
                  <span className="font-medium">{leave.type}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Duration:</span>
                  <span className="font-medium">{leave.startDate} to {leave.endDate}</span>
                </div>
                <div className="bg-slate-50 p-2 rounded text-sm text-slate-700 italic">
                  "{leave.reason}"
                </div>
              </div>

              {leave.status === 'Pending' && (
                <div className="flex gap-2 pt-2 border-t">
                  <Button className="flex-1 bg-green-600 hover:bg-green-700" size="sm">
                    <Check className="h-4 w-4 mr-2" /> Approve
                  </Button>
                  <Button className="flex-1" variant="destructive" size="sm">
                    <X className="h-4 w-4 mr-2" /> Reject
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
