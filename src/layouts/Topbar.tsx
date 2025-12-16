import React from 'react';
import { Bell, Search, MessageSquare, User, Settings, LogOut } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import { RootState } from '../store/store';
import { useNavigate } from 'react-router-dom';

export const Topbar = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.auth.user);
  const [isProfileOpen, setIsProfileOpen] = React.useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="h-16 bg-primary border-b border-primary/50 flex items-center justify-between px-4 md:px-6 sticky top-0 z-20 shadow-sm">
      <div className="flex items-center gap-4">
        <button onClick={toggleSidebar} className="md:hidden p-2 hover:bg-white/10 rounded-md text-white">
           <span className="sr-only">Menu</span>
           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
        <div className="relative hidden md:block w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Search patients, doctors, appointments..." 
            className="pl-10 bg-white/10 border-transparent text-white placeholder:text-slate-400 focus-visible:ring-white/20 focus-visible:bg-white/20" 
          />
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-4">
        <Button variant="ghost" size="icon" className="relative text-slate-300 hover:text-white hover:bg-white/10">
          <MessageSquare className="h-5 w-5" />
          <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full ring-2 ring-primary" />
        </Button>
        <Button variant="ghost" size="icon" className="relative text-slate-300 hover:text-white hover:bg-white/10">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full ring-2 ring-primary" />
        </Button>
        
        <div className="relative">
          <button 
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-3 hover:bg-white/10 p-2 rounded-lg transition-colors"
          >
            <div className="h-8 w-8 bg-white text-primary rounded-full flex items-center justify-center font-semibold border border-white/20">
              {user?.name?.[0] || 'A'}
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-white">{user?.name || 'Admin User'}</p>
              <p className="text-xs text-slate-300">{user?.role || 'Administrator'}</p>
            </div>
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-slate-100 py-1 animate-in fade-in zoom-in-95 duration-200 z-50">
              <div className="px-4 py-2 border-b border-slate-100 md:hidden">
                <p className="text-sm font-medium text-darkGray">{user?.name || 'Admin User'}</p>
                <p className="text-xs text-slate-500">{user?.role || 'Administrator'}</p>
              </div>
              <button className="w-full text-left px-4 py-2 text-sm text-slate-600 hover:bg-lightBlue hover:text-primary flex items-center gap-2">
                <User className="h-4 w-4" /> My Profile
              </button>
              <button className="w-full text-left px-4 py-2 text-sm text-slate-600 hover:bg-lightBlue hover:text-primary flex items-center gap-2">
                <Settings className="h-4 w-4" /> Settings
              </button>
              <div className="border-t border-slate-100 my-1" />
              <button 
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
              >
                <LogOut className="h-4 w-4" /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
