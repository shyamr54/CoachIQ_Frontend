import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Loader, Search, Save, BookOpen, Award } from 'lucide-react';
import { apiClient } from '../api/client';
import { Test, Student } from '../types';

export const MarksPage: React.FC = () => {
  const { testId } = useParams();
  const navigate = useNavigate();
  const [test, setTest] = useState<Test | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [marks, setMarks] = useState<{
    [studentId: string]: { marksObtained: number; remarks: string };
  }>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchData();
  }, [testId]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');

      const testRes = await apiClient.get<Test>(`/tests/${testId}`);
      const studentsRes = await apiClient.get<Student[]>(
        `/students?batchId=${testRes.data.batchId}`,
      );

      if (testRes.success) {
        setTest(testRes.data);
      }

      if (studentsRes.success) {
        setStudents(studentsRes.data);
        const initialMarks: {
          [studentId: string]: { marksObtained: number; remarks: string };
        } = {};
        studentsRes.data.forEach((s) => {
          initialMarks[s.id] = { marksObtained: 0, remarks: '' };
        });
        setMarks(initialMarks);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const updateMarks = (
    studentId: string,
    field: 'marksObtained' | 'remarks',
    value: string | number,
  ) => {
    setMarks((prev) => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [field]: value,
      },
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      setError('');

      const marksArray = Object.entries(marks)
        .filter(([_, mark]) => mark.marksObtained > 0)
        .map(([studentId, mark]) => ({
          studentId,
          ...mark,
        }));

      if (marksArray.length === 0) {
        setError('Please enter marks for at least one student');
        setSaving(false);
        return;
      }

      await apiClient.post(`/tests/${testId}/marks`, marksArray);
      navigate(-1);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save marks');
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
        <div className="w-12 h-12 border-4 border-purple-600 border-t-transparent animate-spin rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-32">
      <header className="bg-white px-6 pt-6 pb-4 sticky top-0 z-40 shadow-sm">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate(-1)} className="p-2 bg-gray-100 rounded-full">
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <div>
            <h1 className="text-xl font-black text-gray-900">Enter Marks</h1>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">{test?.subject} • Max: {test?.maxMarks}</p>
          </div>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search students..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-100 h-12 pl-12 pr-4 rounded-2xl border-none focus:ring-2 focus:ring-purple-500 transition-all outline-none"
          />
        </div>
      </header>

      <main className="p-4 space-y-4">
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-sm font-bold">
            {error}
          </div>
        )}

        {filteredStudents.map((student) => (
          <div
            key={student.id}
            className="bg-white rounded-[2rem] border border-gray-100 p-6 shadow-sm space-y-4"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                <span className="text-purple-600 text-xl font-black">{student.name.charAt(0)}</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-black text-gray-900 truncate text-lg">{student.name}</p>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">
                  Roll: {student.rollNumber || 'N/A'}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Marks</p>
                <input
                  type="number"
                  value={marks[student.id]?.marksObtained || ''}
                  onChange={(e) =>
                    updateMarks(
                      student.id,
                      'marksObtained',
                      Math.min(
                        Number(e.target.value),
                        test?.maxMarks || 100,
                      ),
                    )
                  }
                  className="w-16 h-12 bg-gray-50 border-2 border-gray-100 rounded-xl text-center font-black text-xl text-purple-600 focus:border-purple-500 focus:bg-white outline-none transition-all"
                  placeholder="0"
                />
              </div>
            </div>

            <div className="relative">
              <input
                type="text"
                placeholder="Add teacher's remark..."
                value={marks[student.id]?.remarks || ''}
                onChange={(e) => updateMarks(student.id, 'remarks', e.target.value)}
                className="w-full bg-gray-50 h-10 px-4 rounded-xl border-none text-sm text-gray-600 focus:ring-1 focus:ring-purple-200 outline-none transition-all"
              />
            </div>
          </div>
        ))}
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-gray-100 p-6 z-50">
        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full h-16 bg-purple-600 hover:bg-purple-700 text-white font-black text-xl rounded-2xl shadow-xl shadow-purple-100 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3"
        >
          {saving ? <Loader className="w-6 h-6 animate-spin" /> : <Save className="w-6 h-6" />}
          SAVE MARKS
        </button>
      </div>
    </div>
  );
};
