import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Calendar, BarChart3, ChevronRight, Bell, Award, MessageCircle, ArrowUpRight } from 'lucide-react';
import { apiClient } from '../api/client';
import { useAuth } from '../contexts/AuthContext';

export const ParentHome: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    try {
      // For parents, we'd typically have a studentId linked to their account
      // For now, using a mock studentId if not found
      const studentId = 'demo-student-id'; 
      const now = new Date();
      const response = await apiClient.get<any>(`/reports/student/${studentId}?month=${now.getMonth() + 1}&year=${now.getFullYear()}`);
      if (response.success) {
        setReport(response.data);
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
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <div className="flex items-center gap-1">
              <h1 className="text-lg font-black text-gray-900">My Child</h1>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
            <p className="text-xs text-gray-500 font-bold">Class 10</p>
          </div>
        </div>
        <button className="relative p-2 bg-gray-100 rounded-full">
          <Bell className="w-6 h-6 text-gray-700" />
        </button>
      </header>

      <main className="px-6 py-6 space-y-6">
        {/* Child Profile Card */}
        <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center mb-4 shadow-lg border-4 border-white">
            <span className="text-3xl font-black text-white">{report?.studentName?.charAt(0) || 'S'}</span>
          </div>
          <h2 className="text-2xl font-black text-gray-900">{report?.studentName || 'Student Name'}</h2>
          <p className="text-gray-500 font-bold text-sm">Mathematics • Batch A</p>
          
          <div className="mt-6 w-full grid grid-cols-2 gap-4">
            <div className="bg-green-50 p-4 rounded-3xl border border-green-100">
              <div className="flex items-center justify-center gap-2 mb-1">
                <Calendar className="w-4 h-4 text-green-600" />
                <p className="text-[10px] font-black text-green-700 uppercase tracking-widest">Attendance</p>
              </div>
              <p className="text-2xl font-black text-green-600">92%</p>
              <p className="text-[10px] text-green-600/70 font-bold">This Month</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-3xl border border-blue-100">
              <div className="flex items-center justify-center gap-2 mb-1">
                <Award className="w-4 h-4 text-blue-600" />
                <p className="text-[10px] font-black text-blue-700 uppercase tracking-widest">Avg Marks</p>
              </div>
              <p className="text-2xl font-black text-blue-600">{report?.academicPerformance || 0}%</p>
              <p className="text-[10px] text-blue-600/70 font-bold">This Month</p>
            </div>
          </div>
        </div>

        {/* Status Logic (AI) */}
        <div className="bg-green-500 rounded-[2rem] p-5 text-white shadow-xl shadow-green-100 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
              <ArrowUpRight className="w-6 h-6" />
            </div>
            <div>
              <p className="font-black text-lg">Doing Well</p>
              <p className="text-xs font-bold text-green-100">Keep it up!</p>
            </div>
          </div>
          <ChevronRight className="w-6 h-6 opacity-50" />
        </div>

        {/* Quick Remarks Card */}
        <div className="bg-orange-50 p-5 rounded-[2rem] border border-orange-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
              <MessageCircle className="w-4 h-4 text-orange-600" />
            </div>
            <p className="text-xs font-black text-orange-700 uppercase tracking-widest">Teacher Remark</p>
          </div>
          <p className="text-gray-800 font-medium italic">"Consistent performance and active participation in class. Great progress!"</p>
        </div>

        <button 
          onClick={() => navigate('/reports')}
          className="w-full h-16 bg-blue-600 hover:bg-blue-700 rounded-2xl text-white font-black shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-3"
        >
          <BarChart3 className="w-5 h-5" />
          VIEW FULL REPORT
        </button>
      </main>
    </div>
  );
};
