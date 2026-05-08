import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, X, Loader, Search, Users, UserCheck, UserX } from 'lucide-react';
import { apiClient } from '../api/client';
import { Student } from '../types';

export const AttendancePage: React.FC = () => {
  const { batchId } = useParams();
  const navigate = useNavigate();
  const [students, setStudents] = useState<Student[]>([]);
  const [attendance, setAttendance] = useState<{ [key: string]: 'IN' | 'OUT' | null }>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchData();
  }, [batchId]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');

      const studentsRes = await apiClient.get<Student[]>(
        `/students?batchId=${batchId}`,
      );

      if (studentsRes.success) {
        setStudents(studentsRes.data);
        const initialAttendance: { [key: string]: null } = {};
        studentsRes.data.forEach((s) => {
          initialAttendance[s.id] = null;
        });
        setAttendance(initialAttendance);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load students');
    } finally {
      setLoading(false);
    }
  };

  const toggleAttendance = (studentId: string, type: 'IN' | 'OUT') => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]:
        prev[studentId] === type ? null : type,
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      setError('');

      for (const [studentId, type] of Object.entries(attendance)) {
        if (type) {
          const endpoint =
            type === 'IN' ? '/attendance/in' : '/attendance/out';
          await apiClient.post(endpoint, { studentId });
        }
      }

      navigate(-1);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save attendance');
    } finally {
      setSaving(false);
    }
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.rollNumber?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-green-600 border-t-transparent animate-spin rounded-full"></div>
      </div>
    );
  }

  const presentCount = Object.values(attendance).filter((a) => a === 'IN').length;
  const absentCount = Object.values(attendance).filter((a) => a === 'OUT').length;

  return (
    <div className="min-h-screen bg-gray-50 pb-32">
      <header className="bg-white px-6 pt-6 pb-4 sticky top-0 z-40 shadow-sm">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate(-1)} className="p-2 bg-gray-100 rounded-full">
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <div>
            <h1 className="text-xl font-black text-gray-900">Mark Attendance</h1>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Class 10 - Maths • Today</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-green-50 p-3 rounded-2xl border border-green-100 text-center">
            <p className="text-xl font-black text-green-600">{presentCount}</p>
            <p className="text-[10px] font-bold text-green-700 uppercase tracking-widest">Present</p>
          </div>
          <div className="bg-red-50 p-3 rounded-2xl border border-red-100 text-center">
            <p className="text-xl font-black text-red-600">{absentCount}</p>
            <p className="text-[10px] font-bold text-red-700 uppercase tracking-widest">Absent</p>
          </div>
          <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100 text-center">
            <p className="text-xl font-black text-gray-600">{students.length}</p>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Total</p>
          </div>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search students..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-100 h-12 pl-12 pr-4 rounded-2xl border-none focus:ring-2 focus:ring-green-500 transition-all outline-none"
          />
        </div>
      </header>

      <main className="p-4 space-y-3">
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-sm font-bold mb-4">
            {error}
          </div>
        )}

        {filteredStudents.map((student) => (
          <div
            key={student.id}
            className="bg-white rounded-3xl border border-gray-100 p-4 flex items-center justify-between shadow-sm"
          >
            <div className="flex items-center gap-4 flex-1">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                <span className="text-blue-600 font-black">{student.name.charAt(0)}</span>
              </div>
              <div className="min-w-0">
                <p className="font-black text-gray-900 truncate">{student.name}</p>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">
                  Roll: {student.rollNumber || 'N/A'}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => toggleAttendance(student.id, 'IN')}
                className={`w-14 h-14 rounded-2xl transition-all flex items-center justify-center shadow-md active:scale-90 ${
                  attendance[student.id] === 'IN'
                    ? 'bg-green-500 text-white shadow-green-200'
                    : 'bg-gray-100 text-gray-400'
                }`}
              >
                <UserCheck className="w-6 h-6" />
              </button>
              <button
                onClick={() => toggleAttendance(student.id, 'OUT')}
                className={`w-14 h-14 rounded-2xl transition-all flex items-center justify-center shadow-md active:scale-90 ${
                  attendance[student.id] === 'OUT'
                    ? 'bg-red-500 text-white shadow-red-200'
                    : 'bg-gray-100 text-gray-400'
                }`}
              >
                <UserX className="w-6 h-6" />
              </button>
            </div>
          </div>
        ))}
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-gray-100 p-6 z-50">
        <button
          onClick={handleSave}
          disabled={saving || Object.values(attendance).every((a) => a === null)}
          className="w-full h-16 bg-green-500 hover:bg-green-600 text-white font-black text-xl rounded-2xl shadow-xl shadow-green-100 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3"
        >
          {saving ? <Loader className="w-6 h-6 animate-spin" /> : <Check className="w-6 h-6" />}
          SAVE ATTENDANCE
        </button>
      </div>
    </div>
  );
};
