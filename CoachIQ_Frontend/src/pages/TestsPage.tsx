import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Calendar, BookOpen, ChevronRight } from 'lucide-react';
import { apiClient } from '../api/client';
import { Test, Batch } from '../types';

export const TestsPage: React.FC = () => {
  const navigate = useNavigate();
  const [tests, setTests] = useState<Test[]>([]);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [selectedBatchId, setSelectedBatchId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    if (selectedBatchId) {
      fetchTests(selectedBatchId);
    }
  }, [selectedBatchId]);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      const batchesRes = await apiClient.get<Batch[]>('/batches?isActive=true');
      if (batchesRes.success) {
        setBatches(batchesRes.data);
        if (batchesRes.data.length > 0) {
          setSelectedBatchId(batchesRes.data[0].id);
        }
      }
    } catch (err) {
      setError('Failed to load initial data');
    } finally {
      setLoading(false);
    }
  };

  const fetchTests = async (batchId: string) => {
    try {
      setLoading(true);
      const testsRes = await apiClient.get<Test[]>(`/tests?batchId=${batchId}`);
      if (testsRes.success) {
        setTests(testsRes.data);
      }
    } catch (err) {
      setError('Failed to load tests');
    } finally {
      setLoading(false);
    }
  };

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
              <h1 className="font-bold text-gray-900">Test Management</h1>
            </div>
            {/* Future improvement: Add test creation modal */}
            <div className="p-2 opacity-20">
              <Plus className="w-5 h-5" />
            </div>
          </div>

          <div className="px-4 py-4 border-b border-gray-200">
            <select
              value={selectedBatchId}
              onChange={(e) => setSelectedBatchId(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 transition"
            >
              <option value="">Select a Batch</option>
              {batches.map((batch) => (
                <option key={batch.id} value={batch.id}>
                  {batch.name} - {batch.subject}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <div className="m-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full border-4 border-blue-600 border-t-transparent animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600">Loading tests...</p>
            </div>
          </div>
        ) : (
          <div className="p-4 space-y-3">
            {tests.length > 0 ? (
              tests.map((test) => (
                <div
                  key={test.id}
                  className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition cursor-pointer"
                  onClick={() => navigate(`/marks/${test.id}`)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        <BookOpen className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{test.subject}</p>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{new Date(test.testDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">Max Marks</p>
                        <p className="text-lg font-bold text-blue-600">{test.maxMarks}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-300" />
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500">
                  {selectedBatchId ? 'No tests found for this batch' : 'Select a batch to view tests'}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
