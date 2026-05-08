import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Users, BookOpen, ChevronRight, Bell, ClipboardList, PenTool, LayoutGrid } from 'lucide-react';
import { apiClient } from '../api/client';
import { useAuth } from '../contexts/AuthContext';
import { Batch } from '../types';

export const TeacherHome: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [batchesRes, studentsRes] = await Promise.all([
        apiClient.get<Batch[]>('/batches?isActive=true'),
        apiClient.get<any[]>('/students')
      ]);

      if (batchesRes.success && studentsRes.success) {
        setStats({
          batchesCount: batchesRes.data.length,
          totalStudents: studentsRes.data.length,
          upcomingClasses: batchesRes.data.slice(0, 3)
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
          <div className="flex items-center gap-2 mt-1 text-gray-500 font-bold text-xs uppercase tracking-wider">
            <Calendar className="w-3.5 h-3.5" />
            <span>Today, {new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long' })}</span>
          </div>
        </div>
        <button className="relative p-2 bg-gray-100 rounded-full">
          <Bell className="w-6 h-6 text-gray-700" />
          <span className="absolute top-1 right-1 w-3 h-3 bg-red-500 border-2 border-white rounded-full"></span>
        </button>
      </header>

      <main className="px-6 py-6 space-y-8">
        {/* Quick Action Cards */}
        <div className="grid grid-cols-1 gap-4">
          <button
            onClick={() => navigate('/students/add')}
            className="bg-white p-6 rounded-3xl flex items-center justify-between shadow-sm border border-gray-100 active:scale-95 transition-transform"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <div className="text-left">
                <p className="text-lg font-black text-gray-900">Add Student</p>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">New Enrollment</p>
              </div>
            </div>
            <ChevronRight className="w-6 h-6 text-gray-300" />
          </button>

          <button
            onClick={() => navigate('/students')}
            className="bg-white p-6 rounded-3xl flex items-center justify-between shadow-sm border border-gray-100 active:scale-95 transition-transform"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center">
                <ClipboardList className="w-8 h-8 text-green-600" />
              </div>
              <div className="text-left">
                <p className="text-lg font-black text-gray-900">Mark Attendance</p>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Today's Presence</p>
              </div>
            </div>
            <ChevronRight className="w-6 h-6 text-gray-300" />
          </button>

          <button
            onClick={() => navigate('/tests/create')}
            className="bg-white p-6 rounded-3xl flex items-center justify-between shadow-sm border border-gray-100 active:scale-95 transition-transform"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center">
                <PenTool className="w-8 h-8 text-blue-600" />
              </div>
              <div className="text-left">
                <p className="text-lg font-black text-gray-900">Enter Marks</p>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Post Test Results</p>
              </div>
            </div>
            <ChevronRight className="w-6 h-6 text-gray-300" />
          </button>

          <button
            onClick={() => navigate('/batches')}
            className="bg-white p-6 rounded-3xl flex items-center justify-between shadow-sm border border-gray-100 active:scale-95 transition-transform"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center">
                <LayoutGrid className="w-8 h-8 text-orange-600" />
              </div>
              <div className="text-left">
                <p className="text-lg font-black text-gray-900">View My Classes</p>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">{stats?.batchesCount || 0} Active Batches</p>
              </div>
            </div>
            <ChevronRight className="w-6 h-6 text-gray-300" />
          </button>
        </div>

        {/* Activity Summary */}
        <div>
          <h3 className="text-gray-500 font-bold uppercase text-xs tracking-widest mb-4 px-1">Teacher Activity</h3>
          <div className="bg-indigo-600 rounded-[2rem] p-6 text-white shadow-xl shadow-indigo-200">
            <div className="flex items-center justify-between mb-4">
              <p className="font-bold text-indigo-100">Marks Updated Today</p>
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-black">MAY 2024</span>
            </div>
            <div className="flex items-end gap-3">
              <p className="text-6xl font-black">8</p>
              <div className="mb-2">
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Classes / Recent Classes */}
        <div>
          <div className="flex items-center justify-between mb-4 px-1">
            <h3 className="text-gray-500 font-bold uppercase text-xs tracking-widest">My Batches</h3>
            <button onClick={() => navigate('/batches')} className="text-blue-600 text-xs font-black uppercase">View All</button>
          </div>
          <div className="space-y-3">
            {stats?.upcomingClasses?.map((batch: Batch) => (
              <div key={batch.id} className="bg-white p-5 rounded-3xl flex items-center justify-between shadow-sm border border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center font-black text-gray-600">
                    {batch.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-black text-gray-900">{batch.name}</p>
                    <p className="text-xs text-gray-500 font-bold">{batch.subject} • {batch.studentCount || 0} Students</p>
                  </div>
                </div>
                <button 
                  onClick={() => navigate(`/batch/${batch.id}`)}
                  className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center"
                >
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
