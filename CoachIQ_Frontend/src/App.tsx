import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LoginPage } from './pages/LoginPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { AttendancePage } from './pages/AttendancePage';
import { MarksPage } from './pages/MarksPage';
import { ReportPage } from './pages/ReportPage';
import { StudentsPage } from './pages/StudentsPage';
import { BatchDetailPage } from './pages/BatchDetailPage';
import { StudentDetailPage } from './pages/StudentDetailPage';
import { StaffPage } from './pages/StaffPage';
import { ImportStudentsPage } from './pages/ImportStudentsPage';
import { TestsPage } from './pages/TestsPage';
import { CreateTestPage } from './pages/CreateTestPage';
import { ProfilePage } from './pages/ProfilePage';
import { AddStudentPage } from './pages/AddStudentPage';
import { AddBatchPage } from './pages/AddBatchPage';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/batch/:batchId"
            element={
              <ProtectedRoute>
                <BatchDetailPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/:studentId"
            element={
              <ProtectedRoute>
                <StudentDetailPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/attendance/:batchId"
            element={
              <ProtectedRoute>
                <AttendancePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/marks/:testId"
            element={
              <ProtectedRoute>
                <MarksPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student/:studentId/report"
            element={
              <ProtectedRoute>
                <ReportPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/students"
            element={
              <ProtectedRoute>
                <StudentsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/students/import"
            element={
              <ProtectedRoute>
                <ImportStudentsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/students/add"
            element={
              <ProtectedRoute>
                <AddStudentPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/staff"
            element={
              <ProtectedRoute>
                <StaffPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tests"
            element={
              <ProtectedRoute>
                <TestsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tests/create"
            element={
              <ProtectedRoute>
                <CreateTestPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
