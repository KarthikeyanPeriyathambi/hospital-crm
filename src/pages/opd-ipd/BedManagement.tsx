import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { mockWards, mockBeds, mockAdmissions } from '../../data/mockIpd';
import { BedDouble, User, Activity, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const BedManagement = () => {
  const navigate = useNavigate();
  const [activeWardId, setActiveWardId] = useState<string>(mockWards[0].id);

  const activeWard = mockWards.find(w => w.id === activeWardId);
  const wardBeds = mockBeds.filter(b => b.wardId === activeWardId);

  // Stats
  const totalBeds = mockBeds.length;
  const occupiedBeds = mockBeds.filter(b => b.status === 'Occupied').length;
  const availableBeds = totalBeds - occupiedBeds;

  const getPatientForBed = (bedId: string) => {
    return mockAdmissions.find(a => a.bedId === bedId && a.status === 'Admitted');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">IPD Bed Management</h1>
          <p className="text-slate-500">Real-time bed occupancy and ward status.</p>
        </div>
        <Button onClick={() => navigate('/opd-ipd/admission')} className="bg-blue-600 hover:bg-blue-700">
          <BedDouble className="h-4 w-4 mr-2" /> New Admission
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-blue-50 border-blue-100">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-full text-blue-600">
              <BedDouble className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-blue-600">Total Beds</p>
              <p className="text-2xl font-bold text-blue-700">{totalBeds}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-green-50 border-green-100">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-green-100 rounded-full text-green-600">
              <Activity className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-green-600">Available</p>
              <p className="text-2xl font-bold text-green-700">{availableBeds}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-red-50 border-red-100">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-red-100 rounded-full text-red-600">
              <User className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-red-600">Occupied</p>
              <p className="text-2xl font-bold text-red-700">{occupiedBeds}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Ward Tabs & Grid */}
      <div className="space-y-4">
        <div className="flex overflow-x-auto pb-2 gap-2">
          {mockWards.map(ward => (
            <button
              key={ward.id}
              onClick={() => setActiveWardId(ward.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                activeWardId === ward.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {ward.name}
            </button>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{activeWard?.name} <span className="text-sm font-normal text-slate-500 ml-2">({activeWard?.floor})</span></CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {wardBeds.length > 0 ? (
                wardBeds.map(bed => {
                  const patient = getPatientForBed(bed.id);
                  return (
                    <div 
                      key={bed.id} 
                      className={`relative p-4 rounded-lg border-2 transition-all ${
                        bed.status === 'Available' ? 'border-green-200 bg-green-50/50' :
                        bed.status === 'Occupied' ? 'border-red-200 bg-red-50/50' :
                        'border-slate-200 bg-slate-100'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-bold text-lg text-slate-800">{bed.number}</span>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                          bed.status === 'Available' ? 'bg-green-200 text-green-800' :
                          bed.status === 'Occupied' ? 'bg-red-200 text-red-800' :
                          'bg-slate-200 text-slate-800'
                        }`}>
                          {bed.status}
                        </span>
                      </div>
                      <div className="text-sm text-slate-600 mb-2">
                        {bed.type} • ${bed.pricePerDay}/day
                      </div>
                      
                      {patient ? (
                        <div className="mt-3 pt-3 border-t border-red-200/50">
                          <p className="font-semibold text-slate-900 text-sm truncate">{patient.patientName}</p>
                          <p className="text-xs text-slate-500 truncate">Dr. {patient.doctorName}</p>
                          <p className="text-xs text-slate-500 mt-1">Admitted: {patient.admissionDate}</p>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="w-full mt-2 h-7 text-xs bg-white hover:bg-red-50"
                            onClick={() => navigate(`/opd-ipd/patient/${patient.id}`)}
                          >
                            View Details
                          </Button>
                        </div>
                      ) : bed.status === 'Available' ? (
                        <div className="mt-3 pt-3 border-t border-green-200/50">
                          <p className="text-xs text-green-700 italic mb-2">Ready for allocation</p>
                          <Button 
                            size="sm" 
                            className="w-full h-7 text-xs bg-green-600 hover:bg-green-700"
                            onClick={() => navigate('/opd-ipd/admission')}
                          >
                            Allocate Bed
                          </Button>
                        </div>
                      ) : (
                        <div className="mt-3 pt-3 border-t border-slate-200">
                          <p className="text-xs text-slate-500 italic flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" /> Under Maintenance
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="col-span-full text-center py-8 text-slate-500">
                  No beds configured for this ward.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
