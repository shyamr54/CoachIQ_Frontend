import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, LogOut, Shield, Phone, Building, ChevronRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { BottomNav } from '../components/BottomNav';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <header className="bg-white px-6 py-8 flex flex-col items-center border-b border-gray-100 shadow-sm">
        <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mb-4 shadow-xl">
          <span className="text-4xl font-black text-white">{user?.name.charAt(0)}</span>
        </div>
        <h1 className="text-2xl font-black text-gray-900">{user?.name}</h1>
        <div className="mt-1 flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full">
          <Shield className="w-3.5 h-3.5 text-blue-600" />
          <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{user?.role}</span>
        </div>
      </header>

      <main className="p-6 space-y-6">
        <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <Phone className="w-5 h-5 text-gray-500" />
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Phone Number</p>
                <p className="font-bold text-gray-900">{user?.phone}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <Building className="w-5 h-5 text-gray-500" />
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Coaching ID</p>
                <p className="font-bold text-gray-900">{user?.coachingId}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <button className="w-full bg-white p-5 rounded-2xl flex items-center justify-between shadow-sm border border-gray-100 active:bg-gray-50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
                <User className="w-5 h-5 text-gray-500" />
              </div>
              <span className="font-bold text-gray-700">Edit Profile</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-300" />
          </button>

          <button
            onClick={handleLogout}
            className="w-full bg-red-50 p-5 rounded-2xl flex items-center justify-between border border-red-100 active:bg-red-100 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                <LogOut className="w-5 h-5 text-red-600" />
              </div>
              <span className="font-bold text-red-600">Logout</span>
            </div>
            <ChevronRight className="w-5 h-5 text-red-200" />
          </button>
        </div>
      </main>
      <BottomNav />
    </div>
  );
};
