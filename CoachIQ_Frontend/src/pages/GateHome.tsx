import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, LogOut, Search, Clock, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { apiClient } from '../api/client';
import { Student } from '../types';

export const GateHome: React.FC = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'home' | 'search' | 'confirm'>('home');
  const [entryType, setEntryType] = useState<'IN' | 'OUT'>('IN');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<Student[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.length < 2) return;
    
    setLoading(true);
    try {
      const response = await apiClient.get<Student[]>(`/students?search=${searchTerm}`);
      if (response.success) {
        setSearchResults(response.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectStudent = (student: Student) => {
    setSelectedStudent(student);
    setMode('confirm');
  };

  const handleConfirm = async () => {
    if (!selectedStudent) return;
    
    setLoading(true);
    try {
      const endpoint = entryType === 'IN' ? '/attendance/in' : '/attendance/out';
      const response = await apiClient.post(endpoint, { studentId: selectedStudent.id });
      if (response.success) {
        setSuccess(true);
        setTimeout(() => {
          setSuccess(false);
          setMode('home');
          setSelectedStudent(null);
          setSearchTerm('');
        }, 2000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-green-600 flex flex-col items-center justify-center p-6 text-white">
        <CheckCircle2 className="w-24 h-24 mb-6 animate-bounce" />
        <h2 className="text-3xl font-bold mb-2">Entry Recorded!</h2>
        <p className="text-green-100 text-lg">{selectedStudent?.name}</p>
        <p className="mt-8 text-2xl font-mono">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white px-6 py-4 flex items-center justify-between shadow-sm">
        <h1 className="text-xl font-bold text-gray-900">Gate Entry</h1>
        <div className="text-right">
          <p className="text-xs text-gray-500">{new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'short' })}</p>
          <p className="text-sm font-bold text-blue-600">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
        </div>
      </header>

      <main className="flex-1 p-6">
        {mode === 'home' && (
          <div className="grid grid-cols-1 gap-6">
            <button
              onClick={() => { setEntryType('IN'); setMode('search'); }}
              className="bg-green-500 hover:bg-green-600 h-48 rounded-3xl flex flex-col items-center justify-center text-white shadow-lg transition-transform active:scale-95"
            >
              <LogIn className="w-16 h-16 mb-4" />
              <span className="text-3xl font-black">MARK IN</span>
            </button>
            <button
              onClick={() => { setEntryType('OUT'); setMode('search'); }}
              className="bg-red-500 hover:bg-red-600 h-48 rounded-3xl flex flex-col items-center justify-center text-white shadow-lg transition-transform active:scale-95"
            >
              <LogOut className="w-16 h-16 mb-4" />
              <span className="text-3xl font-black">MARK OUT</span>
            </button>
            
            <div className="mt-8">
              <h3 className="text-gray-500 font-bold uppercase text-xs tracking-widest mb-4">Today's Recent Logs</h3>
              <div className="bg-white rounded-2xl shadow-sm divide-y">
                {/* Mock data for now */}
                {[1, 2, 3].map((i) => (
                  <div key={i} className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center font-bold text-gray-600">S</div>
                      <div>
                        <p className="font-bold text-gray-900 text-sm">Student Name</p>
                        <p className="text-xs text-gray-500">Class 10 - 08:45 AM</p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded-md text-[10px] font-black ${i % 2 === 0 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                      {i % 2 === 0 ? 'OUT' : 'IN'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {mode === 'search' && (
          <div className="flex flex-col h-full">
            <button onClick={() => setMode('home')} className="flex items-center gap-2 text-gray-500 mb-6">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-bold">Back</span>
            </button>
            
            <h2 className="text-2xl font-black mb-6">Search Student for {entryType}</h2>
            
            <form onSubmit={handleSearch} className="relative mb-6">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                autoFocus
                type="text"
                placeholder="Name or Roll Number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white h-14 pl-12 pr-4 rounded-2xl border-2 border-transparent focus:border-blue-500 shadow-sm outline-none transition-all"
              />
            </form>

            <div className="flex-1 overflow-y-auto space-y-3">
              {loading ? (
                <div className="flex justify-center py-10">
                  <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent animate-spin rounded-full"></div>
                </div>
              ) : searchResults.map((student) => (
                <button
                  key={student.id}
                  onClick={() => handleSelectStudent(student)}
                  className="w-full bg-white p-4 rounded-2xl flex items-center gap-4 shadow-sm active:bg-blue-50 transition-colors"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center font-bold text-blue-600">
                    {student.name.charAt(0)}
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-gray-900">{student.name}</p>
                    <p className="text-xs text-gray-500">Roll: {student.rollNumber || 'N/A'}</p>
                  </div>
                </button>
              ))}
              {!loading && searchTerm.length >= 2 && searchResults.length === 0 && (
                <p className="text-center text-gray-500 py-10">No students found</p>
              )}
            </div>
          </div>
        )}

        {mode === 'confirm' && selectedStudent && (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center mb-6">
              <span className="text-5xl font-black text-blue-600">{selectedStudent.name.charAt(0)}</span>
            </div>
            <h2 className="text-3xl font-black text-gray-900 mb-2">{selectedStudent.name}</h2>
            <p className="text-gray-500 mb-8 text-lg">Class: {selectedStudent.batchId || 'N/A'}</p>
            
            <div className={`w-full max-w-xs p-6 rounded-3xl mb-12 ${entryType === 'IN' ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'}`}>
              <p className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-2">Marking {entryType}</p>
              <p className="text-4xl font-black text-gray-900">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
            </div>

            <div className="w-full space-y-4">
              <button
                disabled={loading}
                onClick={handleConfirm}
                className={`w-full h-16 rounded-2xl font-black text-white text-xl shadow-lg transition-transform active:scale-95 flex items-center justify-center ${entryType === 'IN' ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'}`}
              >
                {loading ? <div className="w-6 h-6 border-4 border-white border-t-transparent animate-spin rounded-full" /> : `CONFIRM ${entryType}`}
              </button>
              <button
                disabled={loading}
                onClick={() => setMode('search')}
                className="w-full h-16 rounded-2xl font-bold text-gray-500 bg-gray-200 hover:bg-gray-300 transition-colors"
              >
                CANCEL
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
