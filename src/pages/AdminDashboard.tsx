import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { AdminHome } from './AdminHome';
import { TeacherHome } from './TeacherHome';
import { ParentHome } from './ParentHome';
import { GateHome } from './GateHome';
import { BottomNav } from '../components/BottomNav';

export const AdminDashboard: React.FC = () => {
  const { user } = useAuth();

  const renderHome = () => {
    switch (user?.role) {
      case 'ADMIN':
        return <AdminHome />;
      case 'TEACHER':
        return <TeacherHome />;
      case 'PARENT':
        return <ParentHome />;
      case 'GATE':
        return <GateHome />;
      default:
        return <AdminHome />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderHome()}
      <BottomNav />
    </div>
  );
};
