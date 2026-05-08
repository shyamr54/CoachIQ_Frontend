export interface AuthResponse {
  success: boolean;
  data: {
    token?: string;
    phone?: string;
    debugOtp?: string;
    user?: User;
  };
}

export interface User {
  id: string;
  name: string;
  phone: string;
  role: 'ADMIN' | 'TEACHER' | 'PARENT';
  coachingId: string;
}

export interface CoachingProfile {
  id: string;
  name: string;
  ownerName: string;
  phone: string;
  email?: string;
  address?: string;
  logoUrl?: string;
  timezone: string;
}

export interface Batch {
  id: string;
  name: string;
  subject?: string;
  isActive: boolean;
  teacherId: string;
  studentCount?: number;
}

export interface Student {
  id: string;
  name: string;
  parentName: string;
  parentPhone: string;
  rollNumber?: string;
  photoUrl?: string;
  isActive: boolean;
  batchId?: string;
}

export interface Test {
  id: string;
  subject: string;
  testDate: string;
  maxMarks: number;
  batchId: string;
}

export interface Mark {
  id: string;
  studentId: string;
  testId: string;
  marksObtained: number;
  remarks?: string;
}

export interface AttendanceLog {
  id: string;
  studentId: string;
  type: 'IN' | 'OUT';
  timestamp: string;
}

export interface StudentReport {
  studentName: string;
  studentId: string;
  marksHistory: Array<{
    testId: string;
    subject: string;
    marks: number;
    maxMarks: number;
  }>;
  attendanceStatus: 'complete' | 'partial' | 'no-records';
  totalAttendance?: number;
  averageMarks?: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}
