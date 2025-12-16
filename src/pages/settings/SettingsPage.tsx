import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Building2, Clock, Layers, Bell, Save, Plus, Trash2 } from 'lucide-react';
import { cn } from '../../lib/utils';

type Tab = 'general' | 'departments' | 'timings' | 'notifications';

export const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState<Tab>('general');
  const [departments, setDepartments] = useState([
    'Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'General Medicine', 'Dermatology', 'Gynecology'
  ]);
  const [newDept, setNewDept] = useState('');

  const handleAddDept = () => {
    if (newDept.trim()) {
      setDepartments([...departments, newDept.trim()]);
      setNewDept('');
    }
  };

  const handleDeleteDept = (index: number) => {
    const newDepts = [...departments];
    newDepts.splice(index, 1);
    setDepartments(newDepts);
  };

  return (
    <div className="space-y-6 container mx-auto p-4 max-w-5xl">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500">Manage hospital configuration and preferences.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar Navigation */}
        <Card className="md:w-64 h-fit">
          <CardContent className="p-2">
            <nav className="space-y-1">
              {[
                { id: 'general', label: 'Hospital Profile', icon: Building2 },
                { id: 'departments', label: 'Departments', icon: Layers },
                { id: 'timings', label: 'Working Hours', icon: Clock },
                { id: 'notifications', label: 'SMS & Email', icon: Bell },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as Tab)}
                  className={cn(
                    "flex items-center gap-3 w-full px-4 py-3 text-sm font-medium rounded-md transition-colors",
                    activeTab === item.id 
                      ? "bg-blue-50 text-blue-700" 
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </button>
              ))}
            </nav>
          </CardContent>
        </Card>

        {/* Content Area */}
        <div className="flex-1">
          {activeTab === 'general' && (
            <Card>
              <CardHeader>
                <CardTitle>Hospital Profile</CardTitle>
                <CardDescription>Update your hospital's basic information.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Hospital Name</Label>
                    <Input defaultValue="MediCare Hospital" />
                  </div>
                  <div className="space-y-2">
                    <Label>Registration Number</Label>
                    <Input defaultValue="REG-2023-9988" />
                  </div>
                  <div className="space-y-2">
                    <Label>Email Address</Label>
                    <Input defaultValue="contact@medicare.com" />
                  </div>
                  <div className="space-y-2">
                    <Label>Phone Number</Label>
                    <Input defaultValue="+1 (555) 123-4567" />
                  </div>
                  <div className="col-span-full space-y-2">
                    <Label>Address</Label>
                    <Input defaultValue="123 Health Avenue, Medical District, NY" />
                  </div>
                  <div className="space-y-2">
                    <Label>Website</Label>
                    <Input defaultValue="www.medicare-hospital.com" />
                  </div>
                  <div className="space-y-2">
                    <Label>Logo URL</Label>
                    <Input placeholder="https://..." />
                  </div>
                </div>
                <div className="flex justify-end pt-4">
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <Save className="h-4 w-4 mr-2" /> Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'departments' && (
            <Card>
              <CardHeader>
                <CardTitle>Department Setup</CardTitle>
                <CardDescription>Manage medical departments available in the system.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex gap-2">
                  <Input 
                    placeholder="Enter new department name..." 
                    value={newDept}
                    onChange={(e) => setNewDept(e.target.value)}
                  />
                  <Button onClick={handleAddDept}>
                    <Plus className="h-4 w-4 mr-2" /> Add
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {departments.map((dept, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
                      <span className="font-medium text-slate-700">{dept}</span>
                      <Button variant="ghost" size="icon" className="text-red-500 hover:bg-red-50" onClick={() => handleDeleteDept(index)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'timings' && (
            <Card>
              <CardHeader>
                <CardTitle>Working Hours</CardTitle>
                <CardDescription>Configure hospital operational timings.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>OPD Start Time</Label>
                    <Input type="time" defaultValue="09:00" />
                  </div>
                  <div className="space-y-2">
                    <Label>OPD End Time</Label>
                    <Input type="time" defaultValue="17:00" />
                  </div>
                  <div className="space-y-2">
                    <Label>Visiting Hours Start</Label>
                    <Input type="time" defaultValue="16:00" />
                  </div>
                  <div className="space-y-2">
                    <Label>Visiting Hours End</Label>
                    <Input type="time" defaultValue="19:00" />
                  </div>
                </div>
                
                <div className="space-y-2 pt-2">
                  <Label>Operational Days</Label>
                  <div className="flex flex-wrap gap-2">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                      <div key={day} className="flex items-center gap-2 border p-2 rounded bg-slate-50">
                        <input type="checkbox" defaultChecked={day !== 'Sun'} className="h-4 w-4 rounded border-slate-300" />
                        <span className="text-sm">{day}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <Save className="h-4 w-4 mr-2" /> Save Timings
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'notifications' && (
            <Card>
              <CardHeader>
                <CardTitle>SMS & Email Settings</CardTitle>
                <CardDescription>Configure gateways for automated notifications.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="font-medium text-slate-900 border-b pb-2">SMS Gateway</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>API Key</Label>
                      <Input type="password" placeholder="****************" />
                    </div>
                    <div className="space-y-2">
                      <Label>Sender ID</Label>
                      <Input placeholder="MEDCARE" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-medium text-slate-900 border-b pb-2">Email Server (SMTP)</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Host</Label>
                      <Input placeholder="smtp.example.com" />
                    </div>
                    <div className="space-y-2">
                      <Label>Port</Label>
                      <Input placeholder="587" />
                    </div>
                    <div className="space-y-2">
                      <Label>Username</Label>
                      <Input placeholder="notifications@medicare.com" />
                    </div>
                    <div className="space-y-2">
                      <Label>Password</Label>
                      <Input type="password" placeholder="****************" />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <Save className="h-4 w-4 mr-2" /> Save Configuration
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
