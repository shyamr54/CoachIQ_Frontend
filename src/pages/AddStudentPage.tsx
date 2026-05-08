import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, UserPlus, Save, AlertCircle, CheckCircle2 } from 'lucide-react';
import { apiClient } from '../api/client';
import { Batch } from '../types';

export const AddStudentPage: React.FC = () => {
  const navigate = useNavigate();
  const [batches, setBatches] = useState<Batch[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    parentName: '',
    parentPhone: '',
    rollNumber: '',
    batchId: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchBatches();
  }, []);

  const fetchBatches = async () => {
    try {
      const response = await apiClient.get<Batch[]>('/batches?isActive=true');
      if (response.success) {
        setBatches(response.data);
      }
    } catch (err) {
      setError('Failed to load batches');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!formData.name || !formData.parentPhone) {
      setError('Name and Parent Phone are required');
      return;
    }

    setLoading(true);
    try {
      // Use the bulk import endpoint as required by the backend contract
      const response = await apiClient.post<any>('/students/bulk', [formData]);
      if (response.success) {
        setSuccess(true);
        setFormData({
          name: '',
          parentName: '',
          parentPhone: '',
          rollNumber: '',
          batchId: formData.batchId, // Keep batch selected for convenience
        });
        setTimeout(() => setSuccess(false), 3000);
      } else {
        setError(response.error || 'Failed to add student');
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
          <h1 className="text-xl font-black text-gray-900">Add New Student</h1>
        </div>
      </header>

      <main className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 space-y-5">
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Student Full Name</label>
              <input
                type="text"
                placeholder="e.g. Rahul Sharma"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-gray-50 h-14 px-6 rounded-2xl border-2 border-transparent focus:border-blue-500 transition-all outline-none font-bold"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Parent Name</label>
              <input
                type="text"
                placeholder="e.g. Suresh Sharma"
                value={formData.parentName}
                onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                className="w-full bg-gray-50 h-14 px-6 rounded-2xl border-2 border-transparent focus:border-blue-500 transition-all outline-none font-bold"
              />
            </div>

            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Parent Phone (10 Digits)</label>
              <input
                type="tel"
                placeholder="9999999999"
                maxLength={10}
                value={formData.parentPhone}
                onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value.replace(/\D/g, '') })}
                className="w-full bg-gray-50 h-14 px-6 rounded-2xl border-2 border-transparent focus:border-blue-500 transition-all outline-none font-bold"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Roll Number</label>
                <input
                  type="text"
                  placeholder="e.g. A-101"
                  value={formData.rollNumber}
                  onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                  className="w-full bg-gray-50 h-14 px-6 rounded-2xl border-2 border-transparent focus:border-blue-500 transition-all outline-none font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">Assign Batch</label>
                <select
                  value={formData.batchId}
                  onChange={(e) => setFormData({ ...formData, batchId: e.target.value })}
                  className="w-full bg-gray-50 h-14 px-6 rounded-2xl border-2 border-transparent focus:border-blue-500 transition-all outline-none font-bold appearance-none"
                >
                  <option value="">Select Batch</option>
                  {batches.map((batch) => (
                    <option key={batch.id} value={batch.id}>{batch.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3 text-red-700 font-bold text-sm animate-shake">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {success && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-2xl flex items-center gap-3 text-green-700 font-bold text-sm">
              <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
              <p>Student added successfully!</p>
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
              <UserPlus className="w-6 h-6" />
            )}
            {loading ? 'ADDING...' : 'ADD STUDENT'}
          </button>
        </form>
      </main>
    </div>
  );
};
