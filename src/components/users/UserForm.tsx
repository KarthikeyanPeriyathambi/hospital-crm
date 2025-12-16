import React from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Save, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { UserAccount } from '../../types/userManagement';
import { mockRoles } from '../../data/mockUserManagement';

interface UserFormProps {
  initialData?: UserAccount;
  isEditMode?: boolean;
}

export const UserForm: React.FC<UserFormProps> = ({ initialData, isEditMode = false }) => {
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm<UserAccount>({
    defaultValues: initialData || {
      status: 'Active'
    }
  });

  const onSubmit = (data: UserAccount) => {
    console.log("User Data:", data);
    alert(`User ${isEditMode ? 'updated' : 'created'} successfully!`);
    navigate('/users/list');
  };

  const inputClass = "flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button type="button" variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-2xl font-bold text-slate-900">{isEditMode ? 'Edit User' : 'Create New User'}</h1>
        </div>
        <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
          <Save className="h-4 w-4 mr-2" />
          {isEditMode ? 'Update User' : 'Create Account'}
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Account Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Username</Label>
            <Input {...register("username", { required: true })} placeholder="jdoe" />
          </div>
          <div className="space-y-2">
            <Label>Email Address</Label>
            <Input type="email" {...register("email", { required: true })} placeholder="jdoe@hospital.com" />
          </div>
          <div className="space-y-2">
            <Label>Assign Role</Label>
            <select className={inputClass} {...register("role", { required: true })}>
              <option value="">Select Role</option>
              {mockRoles.map(role => (
                <option key={role.id} value={role.name}>{role.name}</option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <Label>Status</Label>
            <select className={inputClass} {...register("status")}>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
          {!isEditMode && (
            <div className="space-y-2">
              <Label>Default Password</Label>
              <Input type="password" value="Hospital@123" readOnly className="bg-slate-50 text-slate-500" />
              <p className="text-xs text-slate-400">User will be prompted to change this on first login.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </form>
  );
};
