import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, BarChart3, TrendingUp, AlertTriangle, CheckCircle2, MessageCircle } from 'lucide-react';
import { apiClient } from '../api/client';
import { StudentReport } from '../types';

export const ReportPage: React.FC = () => {
  const { studentId } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState<StudentReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReport();
  }, [studentId]);

  const fetchReport = async () => {
    try {
      setLoading(true);
      setError('');

      const now = new Date();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const year = now.getFullYear();

      const reportRes = await apiClient.get<StudentReport>(
        `/reports/student/${studentId}?month=${month}&year=${year}`,
      );

      if (reportRes.success) {
        setReport(reportRes.data);
      } else {
        throw new Error(reportRes.error || 'Failed to load report');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load report');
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

  if (!report) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <AlertTriangle className="w-16 h-16 text-gray-300 mb-4" />
        <p className="text-gray-500 font-bold">{error || 'No report available'}</p>
        <button onClick={() => navigate(-1)} className="mt-6 text-blue-600 font-black">GO BACK</button>
      </div>
    );
  }

  const averagePercentage =
    report.marksHistory.length > 0
      ? (
          report.marksHistory.reduce(
            (sum, m) => sum + (m.marks / m.maxMarks) * 100,
            0,
          ) / report.marksHistory.length
        )
      : 0;

  // AI/Rule-based Logic
  const getStatus = (avg: number) => {
    if (avg >= 85) return { label: 'DOING WELL', color: 'green', icon: CheckCircle2, msg: 'Doing great! Keep up the consistency.' };
    if (avg >= 60) return { label: 'NEEDS ATTENTION', color: 'orange', icon: AlertTriangle, msg: 'Showing potential. Needs more focus.' };
    return { label: 'AT RISK', color: 'red', icon: AlertTriangle, msg: 'Needs immediate attention and extra classes.' };
  };

  const status = getStatus(averagePercentage);

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <header className="bg-white px-6 pt-6 pb-4 sticky top-0 z-40 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2 bg-gray-100 rounded-full">
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <div>
              <h1 className="text-xl font-black text-gray-900">Monthly Report</h1>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">May 2024</p>
            </div>
          </div>
          <button className="p-2 bg-blue-50 rounded-full">
            <Download className="w-6 h-6 text-blue-600" />
          </button>
        </div>
      </header>

      <main className="p-6 space-y-6">
        {/* Student Summary Card */}
        <div className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-blue-100 rounded-3xl flex items-center justify-center">
              <span className="text-2xl font-black text-blue-600">{report.studentName.charAt(0)}</span>
            </div>
            <div>
              <h2 className="text-xl font-black text-gray-900">{report.studentName}</h2>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Class 10 • Batch A</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-blue-50 p-4 rounded-3xl text-center border border-blue-100">
              <p className="text-2xl font-black text-blue-600">{averagePercentage.toFixed(0)}%</p>
              <p className="text-[10px] font-bold text-blue-700 uppercase tracking-widest mt-1">Avg Marks</p>
            </div>
            <div className="bg-green-50 p-4 rounded-3xl text-center border border-green-100">
              <p className="text-2xl font-black text-green-600">92%</p>
              <p className="text-[10px] font-bold text-green-700 uppercase tracking-widest mt-1">Attendance</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-3xl text-center border border-purple-100">
              <p className="text-2xl font-black text-purple-600">{report.marksHistory.length}</p>
              <p className="text-[10px] font-bold text-purple-700 uppercase tracking-widest mt-1">Tests</p>
            </div>
          </div>
        </div>

        {/* AI Status Card */}
        <div className={`bg-${status.color}-500 rounded-[2rem] p-6 text-white shadow-xl shadow-${status.color}-100`}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
              <status.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Final Outcome</p>
              <p className="text-2xl font-black">{status.label}</p>
            </div>
          </div>
          <p className="font-bold text-sm text-white/90 leading-relaxed">{status.msg}</p>
        </div>

        {/* Subject Performance */}
        <div className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-gray-600" />
            </div>
            <h3 className="font-black text-gray-900">Subject Performance</h3>
          </div>
          <div className="space-y-6">
            {report.marksHistory.map((mark, idx) => {
              const percentage = (mark.marks / mark.maxMarks) * 100;
              return (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-bold text-gray-700 text-sm">{mark.subject}</p>
                    <p className="font-black text-gray-900">{mark.marks}/{mark.maxMarks}</p>
                  </div>
                  <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ${
                        percentage >= 80 ? 'bg-green-500' : percentage >= 60 ? 'bg-orange-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Teacher Remark */}
        <div className="bg-orange-50 p-6 rounded-[2rem] border border-orange-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-orange-600" />
            </div>
            <h3 className="font-black text-orange-900">Teacher Remarks</h3>
          </div>
          <p className="text-gray-800 font-medium italic leading-relaxed">
            "{report.studentName} is consistent and actively participating in class. Keep up the great work!"
          </p>
        </div>

        <div className="bg-blue-600 rounded-[2rem] p-6 text-white text-center shadow-xl shadow-blue-100">
          <TrendingUp className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p className="text-xl font-black">Keep it up!</p>
          <p className="text-xs font-bold text-blue-100 mt-1 uppercase tracking-widest">Progress is steady</p>
        </div>
      </main>
    </div>
  );
};
