import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Users, BarChart3, User, Shield } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { label: 'Home', icon: Home, path: '/dashboard' },
    { label: 'Students', icon: Users, path: '/students' },
    { label: 'Reports', icon: BarChart3, path: '/reports' },
    { label: 'Profile', icon: User, path: '/profile' },
  ];

  // For Gate Operator, show simple nav
  if (user?.role === 'GATE') {
    return (
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-2 flex justify-around items-center md:hidden z-50">
        <button
          onClick={() => navigate('/dashboard')}
          className={`flex flex-col items-center gap-1 ${isActive('/dashboard') ? 'text-blue-600' : 'text-gray-400'}`}
        >
          <Home className="w-6 h-6" />
          <span className="text-[10px] font-medium">Home</span>
        </button>
        <button
          onClick={() => navigate('/logs')}
          className={`flex flex-col items-center gap-1 ${isActive('/logs') ? 'text-blue-600' : 'text-gray-400'}`}
        >
          <BarChart3 className="w-6 h-6" />
          <span className="text-[10px] font-medium">Logs</span>
        </button>
      </nav>
    );
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-2 flex justify-around items-center md:hidden z-50 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
      {navItems.map((item) => (
        <button
          key={item.path}
          onClick={() => navigate(item.path)}
          className={`flex flex-col items-center gap-1 transition-colors ${
            isActive(item.path) ? 'text-blue-600' : 'text-gray-400'
          }`}
        >
          <item.icon className={`w-6 h-6 ${isActive(item.path) ? 'fill-blue-50' : ''}`} />
          <span className="text-[10px] font-bold">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};
