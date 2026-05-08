import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Users,
  BookOpen,
  BarChart3,
  Plus,
  LogOut,
} from 'lucide-react';
import { apiClient } from '../api/client';
import { Student, Test } from '../types';

export const BatchDetailPage: React.FC = () => {
  const { batchId } = useParams();
  const navigate = useNavigate();
  const [students, setStudents] = useState<Student[]>([]);
  const [tests, setTests] = useState<Test[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, [batchId]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');

      const [studentsRes, testsRes] = await Promise.all([
        apiClient.get<Student[]>(`/students?batchId=${batchId}`),
        apiClient.get<Test[]>(`/tests?batchId=${batchId}`),
      ]);

      if (studentsRes.success) {
        setStudents(studentsRes.data);
      }

      if (testsRes.success) {
        setTests(testsRes.data);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-blue-600 border-t-transparent animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading batch...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow-sm sticky top-0 z-40">
          <div className="px-4 py-4 flex items-center gap-4 border-b border-gray-200">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex-1">
              <h1 className="font-bold text-gray-900">Class 10 - Maths</h1>
              <p className="text-sm text-gray-600">May 2024</p>
            </div>
          </div>
        </div>

        {error && (
          <div className="m-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        <div className="p-4 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg shadow-sm p-6 border-t-4 border-blue-600">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Total Students</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">
                    {students.length}
                  </p>
                </div>
                <Users className="w-12 h-12 text-blue-100" />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 border-t-4 border-green-600">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Tests</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">
                    {tests.length}
                  </p>
                </div>
                <BookOpen className="w-12 h-12 text-green-100" />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 border-t-4 border-purple-600">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Attendance %</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">92%</p>
                </div>
                <BarChart3 className="w-12 h-12 text-purple-100" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="font-bold text-gray-900">Students</h2>
              <button
                onClick={() => navigate(`/attendance/${batchId}`)}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg text-sm transition"
              >
                <LogOut className="w-4 h-4" />
                Mark Attendance
              </button>
            </div>
            <div className="divide-y max-h-96 overflow-y-auto">
              {students.map((student) => (
                <div
                  key={student.id}
                  className="px-6 py-4 hover:bg-gray-50 cursor-pointer transition"
                  onClick={() => navigate(`/student/${student.id}`)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-blue-600 font-medium">
                        {student.name.charAt(0)}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900">
                        {student.name}
                      </p>
                      <p className="text-sm text-gray-600">
                        {student.rollNumber || 'No roll'}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="font-bold text-gray-900">Recent Tests</h2>
              <button
                onClick={() => navigate('/tests/create')}
                className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded-lg text-sm transition"
              >
                <Plus className="w-4 h-4" />
                New Test
              </button>
            </div>
            <div className="divide-y">
              {tests.slice(0, 5).map((test) => (
                <div
                  key={test.id}
                  className="px-6 py-4 hover:bg-gray-50 cursor-pointer transition flex items-center justify-between"
                  onClick={() => navigate(`/marks/${test.id}`)}
                >
                  <div>
                    <p className="font-medium text-gray-900">
                      {test.subject}
                    </p>
                    <p className="text-sm text-gray-600">
                      {new Date(test.testDate).toLocaleDateString()}
                    </p>
                  </div>
                  <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                    Max: {test.maxMarks}
                  </span>
                </div>
              ))}
              {tests.length === 0 && (
                <div className="px-6 py-8 text-center text-gray-500">
                  No tests yet
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
