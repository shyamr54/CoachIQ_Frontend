import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Phone,
  BarChart3,
  Calendar,
  Award,
} from 'lucide-react';
import { apiClient } from '../api/client';
import { Student, StudentReport } from '../types';

export const StudentDetailPage: React.FC = () => {
  const { studentId } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState<Student | null>(null);
  const [report, setReport] = useState<StudentReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, [studentId]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');

      const now = new Date();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const year = now.getFullYear();

      const [studentRes, reportRes] = await Promise.all([
        apiClient.get<Student>(`/students/${studentId}`),
        apiClient.get<StudentReport>(
          `/reports/student/${studentId}?month=${month}&year=${year}`,
        ),
      ]);

      if (studentRes.success) {
        setStudent(studentRes.data);
      }

      if (reportRes.success) {
        setReport(reportRes.data);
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
          <p className="text-gray-600">Loading student data...</p>
        </div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 py-8">
          <button
            onClick={() => navigate(-1)}
            className="mb-4 flex items-center gap-2 text-blue-600 hover:text-blue-700"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <div className="bg-white rounded-lg p-8 text-center">
            <p className="text-gray-500">{error || 'Student not found'}</p>
          </div>
        </div>
      </div>
    );
  }

  const averageMarks =
    report && report.marksHistory.length > 0
      ? (
          report.marksHistory.reduce(
            (sum, m) => sum + (m.marks / m.maxMarks) * 100,
            0,
          ) / report.marksHistory.length
        ).toFixed(1)
      : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white shadow-sm sticky top-0 z-40">
          <div className="px-4 py-4 flex items-center gap-4 border-b border-gray-200">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex-1">
              <h1 className="font-bold text-gray-900">Student Profile</h1>
            </div>
          </div>
        </div>

        <div className="p-4 space-y-4">
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl font-bold text-white">
                  {student.name.charAt(0)}
                </span>
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900">
                  {student.name}
                </h2>
                <p className="text-gray-600 mt-1">
                  Roll No: {student.rollNumber || '-'}
                </p>
              </div>
            </div>

            <div className="space-y-3 border-t border-gray-200 pt-4">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-gray-600" />
                <div>
                  <p className="text-xs text-gray-600">Parent Name</p>
                  <p className="font-medium text-gray-900">
                    {student.parentName}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-600" />
                <div>
                  <p className="text-xs text-gray-600">Parent Contact</p>
                  <p className="font-medium text-gray-900">
                    {student.parentPhone}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-gray-600" />
                <div>
                  <p className="text-xs text-gray-600">Status</p>
                  <p className="font-medium text-green-600">Active</p>
                </div>
              </div>
            </div>
          </div>

          {report && (
            <>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-blue-50 rounded-lg p-4 text-center border border-blue-200">
                  <p className="text-2xl font-bold text-blue-600">
                    {averageMarks}%
                  </p>
                  <p className="text-xs text-gray-600 mt-2">Avg Marks</p>
                </div>
                <div className="bg-green-50 rounded-lg p-4 text-center border border-green-200">
                  <p className="text-2xl font-bold text-green-600">92%</p>
                  <p className="text-xs text-gray-600 mt-2">Attendance</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-4 text-center border border-purple-200">
                  <p className="text-2xl font-bold text-purple-600">
                    {report.marksHistory.length}
                  </p>
                  <p className="text-xs text-gray-600 mt-2">Tests</p>
                </div>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    Recent Test Scores
                  </h3>
                </div>
                <div className="divide-y">
                  {report.marksHistory.slice(0, 5).map((mark, idx) => {
                    const percentage = (mark.marks / mark.maxMarks) * 100;
                    return (
                      <div key={idx} className="px-6 py-4">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <p className="font-medium text-gray-900">
                              {mark.subject}
                            </p>
                            <p className="text-xs text-gray-600">
                              {mark.marks} / {mark.maxMarks}
                            </p>
                          </div>
                          <span className="text-lg font-bold text-gray-900">
                            {percentage.toFixed(0)}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              percentage >= 80
                                ? 'bg-green-600'
                                : percentage >= 60
                                  ? 'bg-yellow-600'
                                  : 'bg-red-600'
                            }`}
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          <button
            onClick={() => navigate(`/student/${studentId}/report`)}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium py-3 px-4 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition flex items-center justify-center gap-2"
          >
            <Award className="w-5 h-5" />
            View Full Report
          </button>
        </div>
      </div>
    </div>
  );
};

function User(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  );
}
