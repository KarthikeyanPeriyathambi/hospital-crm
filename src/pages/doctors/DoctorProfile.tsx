import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { ArrowLeft, Mail, Phone, MapPin, Calendar, Droplet, FileText, Clock, Edit } from 'lucide-react';
import { mockDoctors } from '../../data/mockDoctors';

export const DoctorProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const doctor = mockDoctors.find(d => d.id === id);

  if (!doctor) {
    return <div className="p-8 text-center">Doctor not found</div>;
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={() => navigate('/doctors/list')} className="gap-2">
          <ArrowLeft className="h-4 w-4" /> Back to List
        </Button>
        <Button onClick={() => navigate(`/doctors/edit/${id}`)} className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Edit className="h-4 w-4" /> Edit Profile
        </Button>
      </div>

      {/* Profile Header Card */}
      <Card className="overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-blue-600 to-blue-400"></div>
        <CardContent className="relative pt-0">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="-mt-12 h-32 w-32 rounded-full bg-white p-1 shadow-lg overflow-hidden flex-shrink-0">
              {doctor.photoUrl ? (
                <img 
                  src={doctor.photoUrl} 
                  alt={doctor.fullName} 
                  className="h-full w-full object-cover rounded-full"
                />
              ) : (
                <div className="h-full w-full rounded-full bg-slate-100 flex items-center justify-center">
                   {/* Default Vector Avatar */}
                   <svg className="w-20 h-20 text-slate-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                </div>
              )}
            </div>
            <div className="mt-4 flex-1 space-y-1">
              <h1 className="text-2xl font-bold text-slate-900">{doctor.fullName}</h1>
              <p className="text-slate-500 font-medium">{doctor.specialization} • {doctor.department}</p>
              <div className="flex flex-wrap gap-4 pt-2 text-sm text-slate-600">
                <div className="flex items-center gap-1">
                  <Mail className="h-4 w-4" /> {doctor.email}
                </div>
                <div className="flex items-center gap-1">
                  <Phone className="h-4 w-4" /> {doctor.phone}
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" /> {doctor.address}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column - Personal Info */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Personal Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-slate-500">Age</p>
                  <p className="font-medium">{doctor.age} Years</p>
                </div>
                <div>
                  <p className="text-slate-500">Gender</p>
                  <p className="font-medium">{doctor.gender}</p>
                </div>
                <div>
                  <p className="text-slate-500">Blood Group</p>
                  <div className="flex items-center gap-1 font-medium text-red-600">
                    <Droplet className="h-3 w-3 fill-current" /> {doctor.bloodGroup}
                  </div>
                </div>
                <div>
                  <p className="text-slate-500">Joining Date</p>
                  <p className="font-medium">{doctor.joiningDate}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-slate-500">Aadhar ID</p>
                  <p className="font-medium font-mono">{doctor.aadharId}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Qualifications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {doctor.qualifications.map((qual) => (
                <div key={qual.id} className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
                  <div className="mt-1 bg-blue-100 p-1.5 rounded text-blue-600">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{qual.degree}</p>
                    <p className="text-sm text-slate-500">{qual.institution}</p>
                    <p className="text-xs text-slate-400">Year: {qual.year}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Schedule & Stats */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Clock className="h-5 w-5 text-slate-500" /> Weekly Schedule
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-hidden rounded-lg border border-slate-200">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-4 py-3 text-left font-medium text-slate-500">Day</th>
                      <th className="px-4 py-3 text-left font-medium text-slate-500">Shift</th>
                      <th className="px-4 py-3 text-left font-medium text-slate-500">Break</th>
                      <th className="px-4 py-3 text-left font-medium text-slate-500">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {doctor.schedule.length > 0 ? (
                      doctor.schedule.map((sch, idx) => (
                        <tr key={idx} className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-medium">{sch.day}</td>
                          <td className="px-4 py-3">{sch.startTime} - {sch.endTime}</td>
                          <td className="px-4 py-3 text-slate-500">{sch.breakStart ? `${sch.breakStart} - ${sch.breakEnd}` : '-'}</td>
                          <td className="px-4 py-3">
                            {sch.isAvailable ? (
                              <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700">Available</span>
                            ) : (
                              <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">Off</span>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="p-4 text-center text-slate-500">No schedule set</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
