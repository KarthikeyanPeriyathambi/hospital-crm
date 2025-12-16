import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { ArrowLeft, CheckCircle, XCircle, FileText } from 'lucide-react';
import { mockClaims } from '../../data/mockInsurance';

export const ClaimDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const claim = mockClaims.find(c => c.id === id);

  if (!claim) return <div>Claim not found</div>;

  const handleStatusUpdate = (status: 'Approved' | 'Rejected') => {
    alert(`Claim marked as ${status}`);
    navigate('/insurance/claims');
  };

  return (
    <div className="container mx-auto p-4 max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => navigate('/insurance/claims')}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-bold text-slate-900">Claim Details: {claim.id}</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-red-200 text-red-700 hover:bg-red-50" onClick={() => handleStatusUpdate('Rejected')}>
            <XCircle className="h-4 w-4 mr-2" /> Reject
          </Button>
          <Button className="bg-green-600 hover:bg-green-700" onClick={() => handleStatusUpdate('Approved')}>
            <CheckCircle className="h-4 w-4 mr-2" /> Approve
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Patient & Policy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-slate-500">Patient Name</p>
              <p className="font-medium">{claim.patientName}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Insurance Provider</p>
              <p className="font-medium">{claim.providerName}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Policy Number</p>
              <p className="font-medium">{claim.policyNumber}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Diagnosis</p>
              <p className="font-medium">{claim.diagnosis}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Claim Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-slate-500">Current Status</p>
              <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium mt-1 ${
                claim.status === 'Approved' ? 'bg-green-100 text-green-800' : 
                claim.status === 'Rejected' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
              }`}>
                {claim.status}
              </span>
            </div>
            <div>
              <p className="text-sm text-slate-500">Claim Amount</p>
              <p className="text-xl font-bold">${claim.claimAmount.toFixed(2)}</p>
            </div>
            {claim.approvedAmount && (
              <div>
                <p className="text-sm text-slate-500">Approved Amount</p>
                <p className="text-xl font-bold text-green-600">${claim.approvedAmount.toFixed(2)}</p>
              </div>
            )}
            <div>
              <p className="text-sm text-slate-500">Submitted On</p>
              <p className="font-medium">{claim.submissionDate}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Documents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {claim.documents.map((doc, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <FileText className="h-5 w-5 text-blue-500" />
                  <span className="font-medium text-slate-700">{doc}</span>
                  <Button variant="link" size="sm" className="ml-auto">View</Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
