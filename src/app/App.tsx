import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { AuthProvider } from './context/AuthContext';
import { initializeSampleData } from './services/sampleData';
import { Navbar } from './components/Navbar';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Toaster } from './components/ui/sonner';

// Pages
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { StudentDashboard } from './pages/StudentDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { UploadAssignmentPage } from './pages/UploadAssignmentPage';
import { SubmitAssignmentPage } from './pages/SubmitAssignmentPage';
import { ViewSubmissionPage } from './pages/ViewSubmissionPage';
import { GradingPage } from './pages/GradingPage';
import { AssignmentDetailPage } from './pages/AssignmentDetailPage';

export default function App() {
  // Initialize sample data on app load
  useEffect(() => {
    initializeSampleData();
  }, []);

  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Student Routes - Protected */}
            <Route
              path="/student/dashboard"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <StudentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/submit/:assignmentId"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <SubmitAssignmentPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/submission/:assignmentId"
              element={
                <ProtectedRoute allowedRoles={['student']}>
                  <ViewSubmissionPage />
                </ProtectedRoute>
              }
            />

            {/* Admin Routes - Protected */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/upload"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <UploadAssignmentPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/assignment/:assignmentId"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AssignmentDetailPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/grade/:submissionId"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <GradingPage />
                </ProtectedRoute>
              }
            />

            {/* Catch all - redirect to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Toaster />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
