import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, BookOpen, BarChart3, ChevronRight, Bell, LayoutGrid, UserCheck } from 'lucide-react';
import { apiClient } from '../api/client';
import { useAuth } from '../contexts/AuthContext';
import { Batch } from '../types';

export const AdminHome: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [batchesRes, studentsRes] = await Promise.all([
        apiClient.get<Batch[]>('/batches?isActive=true'),
        apiClient.get<any[]>('/students')
      ]);
      
      if (batchesRes.success) setBatches(batchesRes.data);
      if (studentsRes.success) {
        setStats({
          totalStudents: studentsRes.data.length,
          totalClasses: batchesRes.data.length,
          studentsDoingWell: Math.floor(studentsRes.data.length * 0.71), // Estimated
          doingWellPercentage: 71
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent animate-spin rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <header className="bg-white px-6 pt-6 pb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Good Morning, {user?.name.split(' ')[0]} 👋</h1>
          <p className="text-gray-500 font-bold text-xs uppercase tracking-wider mt-1">Coaching Administrator</p>
        </div>
        <button className="relative p-2 bg-gray-100 rounded-full">
          <Bell className="w-6 h-6 text-gray-700" />
        </button>
      </header>

      <main className="px-6 py-6 space-y-6">
        {/* Main Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-5 rounded-[2rem] shadow-sm border border-gray-100">
            <p className="text-gray-500 font-bold text-[10px] uppercase tracking-widest mb-1">Total Students</p>
            <p className="text-3xl font-black text-gray-900">{stats?.totalStudents || 0}</p>
            <button 
              onClick={() => navigate('/students/add')}
              className="mt-3 w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center hover:bg-blue-100 transition-colors"
            >
              <Users className="w-4 h-4 text-blue-600" />
            </button>
          </div>
          <div className="bg-white p-5 rounded-[2rem] shadow-sm border border-gray-100">
            <p className="text-gray-500 font-bold text-[10px] uppercase tracking-widest mb-1">Total Classes</p>
            <p className="text-3xl font-black text-gray-900">{stats?.totalClasses || 0}</p>
            <div className="mt-3 w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center">
              <LayoutGrid className="w-4 h-4 text-purple-600" />
            </div>
          </div>
        </div>

        {/* Highlight Card */}
        <div className="bg-green-500 rounded-[2.5rem] p-6 text-white shadow-xl shadow-green-100 relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <UserCheck className="w-5 h-5 text-green-100" />
              <p className="font-bold text-green-100 text-sm">Students Doing Well</p>
            </div>
            <div className="flex items-end gap-3">
              <p className="text-5xl font-black">{stats?.studentsDoingWell || 0}</p>
              <p className="text-xl font-bold mb-1 opacity-80">{stats?.doingWellPercentage || 0}%</p>
            </div>
          </div>
          <div className="absolute right-[-20px] bottom-[-20px] opacity-10">
            <Users className="w-40 h-40" />
          </div>
        </div>

        {/* Classes List */}
        <div>
          <div className="flex items-center justify-between mb-4 px-1">
            <h3 className="text-gray-500 font-bold uppercase text-xs tracking-widest">Active Classes</h3>
            <button onClick={() => navigate('/batches')} className="text-blue-600 text-xs font-black uppercase">View All</button>
          </div>
          <div className="space-y-3">
            {batches.slice(0, 5).map((batch) => (
              <button
                key={batch.id}
                onClick={() => navigate(`/batch/${batch.id}`)}
                className="w-full bg-white p-5 rounded-3xl flex items-center justify-between shadow-sm border border-gray-100 active:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center font-black text-blue-600">
                    {batch.name.split(' ')[1] || batch.name.charAt(0)}
                  </div>
                  <div className="text-left">
                    <p className="font-black text-gray-900">{batch.name}</p>
                    <p className="text-xs text-gray-500 font-bold">{batch.studentCount || 0} Students</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-300" />
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
