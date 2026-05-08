import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload, AlertCircle, CheckCircle2, FileJson } from 'lucide-react';
import { apiClient } from '../api/client';
import { Batch } from '../types';

export const ImportStudentsPage: React.FC = () => {
  const navigate = useNavigate();
  const [batches, setBatches] = useState<Batch[]>([]);
  const [selectedBatchId, setSelectedBatchId] = useState('');
  const [jsonInput, setJsonInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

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

  const handleImport = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!selectedBatchId) {
      setError('Please select a batch');
      return;
    }

    if (!jsonInput.trim()) {
      setError('Please provide student data in JSON format');
      return;
    }

    let studentsData;
    try {
      studentsData = JSON.parse(jsonInput);
      if (!Array.isArray(studentsData)) {
        throw new Error('Data must be an array of students');
      }
    } catch (err) {
      setError('Invalid JSON format. Please provide a valid JSON array.');
      return;
    }

    try {
      setLoading(true);
      const response = await apiClient.post<any>('/students/bulk', {
        batchId: selectedBatchId,
        students: studentsData,
      });

      if (response.success) {
        setSuccess(`Successfully imported ${response.data.count || studentsData.length} students!`);
        setJsonInput('');
      } else {
        setError(response.error || 'Failed to import students');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const sampleJson = JSON.stringify(
    [
      {
        name: 'John Doe',
        rollNumber: 'A001',
        parentName: 'Jane Doe',
        parentPhone: '9876543210',
      },
      {
        name: 'Alice Smith',
        rollNumber: 'A002',
        parentName: 'Bob Smith',
        parentPhone: '9876543211',
      },
    ],
    null,
    2,
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow-sm sticky top-0 z-40">
          <div className="px-4 py-4 flex items-center gap-4 border-b border-gray-200">
            <button
              onClick={() => navigate('/students')}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex-1">
              <h1 className="font-bold text-gray-900">Bulk Import Students</h1>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-6 lg:p-8">
          <form onSubmit={handleImport} className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Select Batch
              </label>
              <select
                value={selectedBatchId}
                onChange={(e) => setSelectedBatchId(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              >
                <option value="">Choose a batch...</option>
                {batches.map((batch) => (
                  <option key={batch.id} value={batch.id}>
                    {batch.name} - {batch.subject}
                  </option>
                ))}
              </select>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <label className="block text-sm font-semibold text-gray-700">
                  Student Data (JSON Array)
                </label>
                <button
                  type="button"
                  onClick={() => setJsonInput(sampleJson)}
                  className="text-xs font-medium text-blue-600 hover:text-blue-700 underline"
                >
                  Load Sample
                </button>
              </div>
              <textarea
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                rows={10}
                placeholder="Paste your JSON array here..."
                className="w-full px-4 py-3 font-mono text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
              <p className="mt-2 text-xs text-gray-500 flex items-center gap-1.5">
                <FileJson className="w-3.5 h-3.5" />
                Format: name, parentName, parentPhone (10 digits), rollNumber (optional)
              </p>
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            {success && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-green-700">{success}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-white transition shadow-lg ${
                loading
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700'
              }`}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent animate-spin rounded-full" />
              ) : (
                <Upload className="w-5 h-5" />
              )}
              {loading ? 'Importing...' : 'Start Import'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
