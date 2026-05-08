import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, PlusCircle, Save, AlertCircle, CheckCircle2, User } from 'lucide-react';
import { apiClient } from '../api/client';
import { User as UserType } from '../types';

export const AddBatchPage: React.FC = () => {
  const navigate = useNavigate();
  const [teachers, setTeachers] = useState<UserType[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    teacherId: '',
    isActive: true,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = async () => {
    try {
      const response = await apiClient.get<UserType[]>('/users');
      if (response.success) {
        setTeachers(response.data.filter(u => u.role === 'TEACHER'));
      }
    } catch (err) {
      setError('Failed to load teachers');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!formData.name || !formData.subject || !formData.teacherId) {
      setError('All fields are required');
      return;
    }

    setLoading(true);
    try {
      const response = await apiClient.post<any>('/batches', formData);
      if (response.success) {
        setSuccess(true);
        setFormData({
          name: '',
          subject: '',
          teacherId: '',
          isActive: true,
        });
        setTimeout(() => {
          setSuccess(false);
          navigate('/dashboard');
        }, 2000);
      } else {
        setError(response.error || 'Failed to create batch');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <header className="bg-white px-6 pt-6 pb-4 sticky top-0 z-40 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 bg-gray-100 rounded-full">
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h1 className="text-xl font-black text-gray-900">Create New Batch</h1>
        </div>
      </header>

      <main className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 space-y-5">
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Batch Name</label>
              <input
                type="text"
                placeholder="e.g. Class 10 - Morning"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-gray-50 h-14 px-6 rounded-2xl border-2 border-transparent focus:border-blue-500 transition-all outline-none font-bold"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Subject</label>
              <input
                type="text"
                placeholder="e.g. Mathematics"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full bg-gray-50 h-14 px-6 rounded-2xl border-2 border-transparent focus:border-blue-500 transition-all outline-none font-bold"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Assign Teacher</label>
              <div className="relative">
                <select
                  value={formData.teacherId}
                  onChange={(e) => setFormData({ ...formData, teacherId: e.target.value })}
                  className="w-full bg-gray-50 h-14 px-6 rounded-2xl border-2 border-transparent focus:border-blue-500 transition-all outline-none font-bold appearance-none"
                  required
                >
                  <option value="">Select Teacher</option>
                  {teachers.map((t) => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                  <User className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
              <span className="font-bold text-gray-700">Set as Active</span>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, isActive: !formData.isActive })}
                className={`w-12 h-6 rounded-full transition-colors relative ${formData.isActive ? 'bg-green-500' : 'bg-gray-300'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${formData.isActive ? 'left-7' : 'left-1'}`} />
              </button>
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3 text-red-700 font-bold text-sm">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {success && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-2xl flex items-center gap-3 text-green-700 font-bold text-sm">
              <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
              <p>Batch created successfully!</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-16 bg-blue-600 hover:bg-blue-700 text-white font-black text-xl rounded-2xl shadow-xl shadow-blue-100 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3"
          >
            {loading ? (
              <div className="w-6 h-6 border-4 border-white border-t-transparent animate-spin rounded-full" />
            ) : (
              <PlusCircle className="w-6 h-6" />
            )}
            {loading ? 'CREATING...' : 'CREATE BATCH'}
          </button>
        </form>
      </main>
    </div>
  );
};
