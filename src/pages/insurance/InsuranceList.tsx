import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Plus, Search, ShieldCheck, FileText, CheckCircle, XCircle } from 'lucide-react';
import { mockClaims } from '../../data/mockInsurance';

export const InsuranceList = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredClaims = mockClaims.filter(claim => 
    claim.patientName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    claim.providerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    claim.policyNumber.includes(searchTerm)
  );

  return (
    <div className="space-y-6 container mx-auto p-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Insurance & TPA</h1>
          <p className="text-slate-500">Manage insurance claims and approvals.</p>
        </div>
        <Button onClick={() => navigate('/insurance/new-claim')} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="h-4 w-4 mr-2" /> New Claim
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-blue-50 border-blue-100">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-full text-blue-600">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-blue-600">Total Claims</p>
              <p className="text-2xl font-bold text-blue-700">{mockClaims.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-yellow-50 border-yellow-100">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-yellow-100 rounded-full text-yellow-600">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-yellow-600">Pending</p>
              <p className="text-2xl font-bold text-yellow-700">
                {mockClaims.filter(c => c.status === 'Pending').length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-green-50 border-green-100">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-green-100 rounded-full text-green-600">
              <CheckCircle className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-green-600">Approved</p>
              <p className="text-2xl font-bold text-green-700">
                {mockClaims.filter(c => c.status === 'Approved').length}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Claims Registry</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <Input 
                placeholder="Search patient, provider or policy..." 
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="rounded-md border border-slate-200 overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-700 uppercase text-xs font-semibold">
                <tr>
                  <th className="px-6 py-3">Claim ID</th>
                  <th className="px-6 py-3">Patient</th>
                  <th className="px-6 py-3">Provider / Policy</th>
                  <th className="px-6 py-3">Diagnosis</th>
                  <th className="px-6 py-3">Claim Amount</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {filteredClaims.map((claim) => (
                  <tr key={claim.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-mono text-xs text-slate-500">{claim.id}</td>
                    <td className="px-6 py-4 font-medium">{claim.patientName}</td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900">{claim.providerName}</div>
                      <div className="text-xs text-slate-500">{claim.policyNumber}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{claim.diagnosis}</td>
                    <td className="px-6 py-4 font-bold">${claim.claimAmount}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                        claim.status === 'Approved' ? 'bg-green-100 text-green-800' : 
                        claim.status === 'Rejected' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {claim.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="sm" onClick={() => navigate(`/insurance/view/${claim.id}`)}>
                        View Details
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
