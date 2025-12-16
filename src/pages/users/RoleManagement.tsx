import React from 'react';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Check, Shield } from 'lucide-react';
import { mockRoles } from '../../data/mockUserManagement';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const RoleManagement = () => {
  const navigate = useNavigate();
  return (
    <div className="space-y-6 container mx-auto p-4">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={() => navigate('/users/list')}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Roles & Permissions</h1>
          <p className="text-slate-500">Define access levels for different user types.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockRoles.map((role) => (
          <Card key={role.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-bold">{role.name}</CardTitle>
              <Shield className="h-5 w-5 text-blue-500" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-500 mb-4 h-10">{role.description}</p>
              <div className="space-y-2 mb-4">
                <p className="text-xs font-semibold text-slate-900 uppercase tracking-wider">Accessible Modules</p>
                <div className="flex flex-wrap gap-2">
                  {role.permissions.map(perm => (
                    <span key={perm} className="px-2 py-1 bg-slate-100 rounded text-xs text-slate-700 border border-slate-200">
                      {perm}
                    </span>
                  ))}
                </div>
              </div>
              <Button variant="outline" className="w-full">Edit Permissions</Button>
            </CardContent>
          </Card>
        ))}
        
        {/* Add New Role Card */}
        <button className="border-2 border-dashed border-slate-300 rounded-lg p-6 flex flex-col items-center justify-center text-slate-400 hover:border-blue-500 hover:text-blue-500 transition-colors min-h-[200px]">
          <Shield className="h-8 w-8 mb-2" />
          <span className="font-medium">Create New Role</span>
        </button>
      </div>
    </div>
  );
};
