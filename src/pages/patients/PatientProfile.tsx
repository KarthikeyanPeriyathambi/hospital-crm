import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { ArrowLeft, Phone, Mail, MapPin, FileText, Plus, Users, Stethoscope, Receipt, Shield, FlaskConical, MessageSquare, BedDouble, ChevronDown } from 'lucide-react';
import { mockPatients } from '../../data/mockPatients';
import { mockDoctors } from '../../data/mockDoctors';
import { mockInvoices } from '../../data/mockBilling';
import { mockClaims } from '../../data/mockInsurance';
import { mockLabRequests } from '../../data/mockLab';
import { PatientVisitForm } from '../../components/patients/PatientVisitForm';
import { cn } from '../../lib/utils';

type Tab = 'medical' | 'financials' | 'lab' | 'documents';

export const PatientProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('medical');
  const [isVisitModalOpen, setIsVisitModalOpen] = useState(false);
  const [isActionsOpen, setIsActionsOpen] = useState(false);
  
  const patient = mockPatients.find(p => p.id === id);
  const primaryDoctor = patient?.primaryDoctorId ? mockDoctors.find(d => d.id === patient.primaryDoctorId) : null;

  // Filter related data
  const patientInvoices = mockInvoices.filter(inv => inv.patientId === id);
  const patientClaims = mockClaims.filter(c => c.patientId === id);
  const patientLabRequests = mockLabRequests.filter(req => req.patientId === id);

  if (!patient) {
    return <div className="p-8 text-center">Patient not found</div>;
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10">
      {/* Header & Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Button variant="ghost" onClick={() => navigate('/patients/list')} className="gap-2">
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
          <h1 className="text-2xl font-bold text-slate-900">Patient Profile</h1>
        </div>
        
        <div className="flex gap-2 relative">
          <Button variant="outline" onClick={() => navigate(`/patients/edit/${id}`)}>Edit Profile</Button>
          
          <div className="relative">
            <Button className="bg-blue-600 hover:bg-blue-700 gap-2" onClick={() => setIsActionsOpen(!isActionsOpen)}>
              Actions <ChevronDown className="h-4 w-4" />
            </Button>
            
            {isActionsOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-slate-200 z-10 py-1 animate-in fade-in zoom-in-95">
                <button 
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  onClick={() => { setIsActionsOpen(false); setIsVisitModalOpen(true); }}
                >
                  <Stethoscope className="h-4 w-4 text-blue-500" /> New Visit / OPD
                </button>
                <button 
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  onClick={() => navigate(`/opd-ipd/admission?patientId=${patient.id}&doctorId=${patient.primaryDoctorId || ''}`)}
                >
                  <BedDouble className="h-4 w-4 text-purple-500" /> Admit to IPD
                </button>
                <button 
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  onClick={() => navigate(`/billing/create?patientId=${patient.id}&doctorId=${patient.primaryDoctorId || ''}`)}
                >
                  <Receipt className="h-4 w-4 text-green-500" /> Create Invoice
                </button>
                <button 
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  onClick={() => navigate(`/laboratory/add-request?patientId=${patient.id}&doctorId=${patient.primaryDoctorId || ''}`)}
                >
                  <FlaskConical className="h-4 w-4 text-yellow-500" /> Order Lab Test
                </button>
                <div className="border-t border-slate-100 my-1"></div>
                <button 
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  onClick={() => navigate(`/crm/communication?recipient=${patient.fullName}`)}
                >
                  <MessageSquare className="h-4 w-4 text-slate-500" /> Send Message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Overview Card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="h-24 w-24 rounded-full bg-slate-200 flex items-center justify-center text-2xl font-bold text-slate-500 overflow-hidden shrink-0">
              {patient.photoUrl ? (
                <img src={patient.photoUrl} alt={patient.fullName} className="h-full w-full object-cover" />
              ) : (
                patient.fullName.charAt(0)
              )}
            </div>
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">{patient.fullName}</h1>
                  <p className="text-slate-500">Patient ID: {patient.id}</p>
                </div>
                <div className="flex gap-4 text-sm">
                  <div className="text-center px-4 py-2 bg-slate-50 rounded-lg">
                    <p className="text-slate-500">Age</p>
                    <p className="font-semibold">{patient.age}</p>
                  </div>
                  <div className="text-center px-4 py-2 bg-slate-50 rounded-lg">
                    <p className="text-slate-500">Gender</p>
                    <p className="font-semibold">{patient.gender}</p>
                  </div>
                  <div className="text-center px-4 py-2 bg-red-50 rounded-lg text-red-700">
                    <p className="text-red-500/80">Blood</p>
                    <p className="font-semibold">{patient.bloodGroup || 'N/A'}</p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-slate-400" /> {patient.phone}
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-slate-400" /> {patient.email}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-slate-400" /> {patient.address}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <div className="border-b border-slate-200">
        <nav className="flex gap-6 overflow-x-auto">
          {[
            { id: 'medical', label: 'Medical History' },
            { id: 'financials', label: 'Invoices & Insurance' },
            { id: 'lab', label: 'Lab Reports' },
            { id: 'documents', label: 'Documents' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={cn(
                "pb-4 text-sm font-medium transition-colors border-b-2 whitespace-nowrap",
                activeTab === tab.id
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
              )}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* TAB: MEDICAL HISTORY */}
        {activeTab === 'medical' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Medical Snapshot</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {primaryDoctor && (
                    <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-100 mb-4">
                      <div className="p-2 bg-blue-100 rounded-full text-blue-600">
                        <Stethoscope className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs text-blue-600 font-medium">Primary Doctor</p>
                        <p className="text-sm font-semibold text-slate-900">{primaryDoctor.fullName}</p>
                      </div>
                    </div>
                  )}
                  
                  <div>
                    <p className="text-sm font-medium text-slate-500 mb-2">Allergies</p>
                    <div className="flex flex-wrap gap-2">
                      {patient.allergies.length > 0 ? (
                        patient.allergies.map(a => (
                          <span key={a} className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">{a}</span>
                        ))
                      ) : <span className="text-sm text-slate-400">None recorded</span>}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500 mb-2">Chronic Diseases</p>
                    <div className="flex flex-wrap gap-2">
                      {patient.chronicDiseases.length > 0 ? (
                        patient.chronicDiseases.map(d => (
                          <span key={d} className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">{d}</span>
                        ))
                      ) : <span className="text-sm text-slate-400">None recorded</span>}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Users className="h-5 w-5 text-slate-500" /> Family Members
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {patient.familyMembers && patient.familyMembers.length > 0 ? (
                      patient.familyMembers.map(member => (
                        <div key={member.id} className="flex items-center justify-between p-2 bg-slate-50 rounded border border-slate-100">
                          <div>
                            <p className="font-medium text-sm text-slate-900">{member.name}</p>
                            <p className="text-xs text-slate-500">{member.relation} • {member.age ? `${member.age} yrs` : ''}</p>
                          </div>
                          <div className="text-xs text-slate-500">{member.phone}</div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-slate-500">No family members listed.</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">Recent Visits</CardTitle>
                  <Button variant="ghost" size="sm" className="text-blue-600" onClick={() => navigate('/patients/visits')}>View All</Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {patient.visits.length > 0 ? (
                      patient.visits.map(visit => (
                        <div key={visit.id} className="border rounded-lg p-4 hover:bg-slate-50 transition-colors">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <p className="font-semibold text-slate-900">{visit.visitReason}</p>
                              <p className="text-sm text-slate-500">{visit.date} • {visit.doctorName}</p>
                            </div>
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">{visit.type}</span>
                          </div>
                          <p className="text-sm text-slate-600 mt-3"><span className="font-medium">Diagnosis:</span> {visit.diagnosis}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-center text-slate-500 py-4">No visit history found.</p>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Medical History & Surgeries</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-3">Past Diagnosis</h4>
                    {patient.medicalHistory && patient.medicalHistory.length > 0 ? (
                      <div className="space-y-2">
                        {patient.medicalHistory.map(h => (
                          <div key={h.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                            <div>
                              <p className="font-medium text-slate-900">{h.condition}</p>
                              <p className="text-xs text-slate-500">Diagnosed: {h.diagnosisDate}</p>
                            </div>
                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                              h.status === 'Active' ? 'bg-red-100 text-red-700' : 
                              h.status === 'Cured' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                            }`}>
                              {h.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : <p className="text-sm text-slate-500">No past diagnosis recorded.</p>}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* TAB: FINANCIALS */}
        {activeTab === 'financials' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Receipt className="h-5 w-5 text-slate-500" /> Invoices
                </CardTitle>
                <Button size="sm" variant="outline" onClick={() => navigate(`/billing/create?patientId=${patient.id}`)}>
                  <Plus className="h-4 w-4 mr-2" /> New Invoice
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {patientInvoices.length > 0 ? (
                    patientInvoices.map(inv => (
                      <div key={inv.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-slate-50 cursor-pointer" onClick={() => navigate(`/billing/view/${inv.id}`)}>
                        <div>
                          <p className="font-medium text-slate-900">#{inv.id}</p>
                          <p className="text-xs text-slate-500">{inv.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-slate-900">${inv.totalAmount}</p>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${inv.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                            {inv.status}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : <p className="text-slate-500 text-sm text-center py-4">No invoices found.</p>}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="h-5 w-5 text-slate-500" /> Insurance Claims
                </CardTitle>
                <Button size="sm" variant="outline" onClick={() => navigate('/insurance/new-claim')}>
                  <Plus className="h-4 w-4 mr-2" /> New Claim
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {patientClaims.length > 0 ? (
                    patientClaims.map(claim => (
                      <div key={claim.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-slate-50 cursor-pointer" onClick={() => navigate(`/insurance/view/${claim.id}`)}>
                        <div>
                          <p className="font-medium text-slate-900">{claim.providerName}</p>
                          <p className="text-xs text-slate-500">Policy: {claim.policyNumber}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-slate-900">${claim.claimAmount}</p>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${claim.status === 'Approved' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                            {claim.status}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : <p className="text-slate-500 text-sm text-center py-4">No claims found.</p>}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* TAB: LAB REPORTS */}
        {activeTab === 'lab' && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <FlaskConical className="h-5 w-5 text-slate-500" /> Lab Requests & Reports
              </CardTitle>
              <Button size="sm" variant="outline" onClick={() => navigate(`/laboratory/add-request?patientId=${patient.id}`)}>
                <Plus className="h-4 w-4 mr-2" /> Order Test
              </Button>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border border-slate-200 overflow-hidden">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-700 uppercase text-xs font-semibold">
                    <tr>
                      <th className="px-4 py-3">Date</th>
                      <th className="px-4 py-3">Test Name</th>
                      <th className="px-4 py-3">Doctor</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {patientLabRequests.length > 0 ? (
                      patientLabRequests.map(req => (
                        <tr key={req.id} className="hover:bg-slate-50">
                          <td className="px-4 py-3">{req.requestDate}</td>
                          <td className="px-4 py-3 font-medium">{req.testName}</td>
                          <td className="px-4 py-3 text-slate-500">{req.doctorName}</td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              req.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {req.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right">
                            {req.status === 'Completed' && (
                              <Button size="sm" variant="ghost" className="h-8 text-blue-600">View Report</Button>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="p-4 text-center text-slate-500">No lab records found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* TAB: DOCUMENTS */}
        {activeTab === 'documents' && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Documents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {patient.documents && patient.documents.length > 0 ? (
                  patient.documents.map(doc => (
                    <div key={doc.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                      <div className="flex items-center gap-3 overflow-hidden">
                        <div className="p-2 bg-blue-100 text-blue-600 rounded">
                          <FileText className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{doc.name}</p>
                          <p className="text-xs text-slate-500">{doc.date} • {doc.type}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">Download</Button>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-500 text-center py-4">No documents uploaded.</p>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <PatientVisitForm 
        isOpen={isVisitModalOpen} 
        onClose={() => setIsVisitModalOpen(false)} 
        patientId={patient.id}
        patientName={patient.fullName}
      />
    </div>
  );
};
