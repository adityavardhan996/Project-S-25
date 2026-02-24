import React from 'react';
import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { GraduationCap, BookOpen, FileCheck, BarChart3, ArrowRight } from 'lucide-react';

export const HomePage: React.FC = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <GraduationCap className="w-20 h-20 text-blue-600" />
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Online Assignment Submission
              <br />
              & Grading System
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              A comprehensive platform for students to submit assignments and for teachers
              to manage, grade, and provide feedback efficiently.
            </p>
            <div className="flex gap-4 justify-center">
              {isAuthenticated ? (
                <Link to={user?.role === 'admin' ? '/admin/dashboard' : '/student/dashboard'}>
                  <Button size="lg" className="gap-2">
                    Go to Dashboard
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              ) : (
                <>
                  <Link to="/register">
                    <Button size="lg" className="gap-2">
                      Get Started
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  </Link>
                  <Link to="/login">
                    <Button size="lg" variant="outline">
                      Login
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Features & Benefits
            </h2>
            <p className="text-lg text-gray-600">
              Everything you need for modern assignment management
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* For Students */}
            <div className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                For Students
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Submit assignments online</li>
                <li>• Track submission deadlines</li>
                <li>• View grades and feedback</li>
                <li>• Monitor submission status</li>
              </ul>
            </div>

            {/* For Teachers */}
            <div className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <FileCheck className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                For Teachers
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Create and upload assignments</li>
                <li>• Review student submissions</li>
                <li>• Grade and provide feedback</li>
                <li>• Track student progress</li>
              </ul>
            </div>

            {/* Analytics */}
            <div className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Analytics & Tracking
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Real-time status updates</li>
                <li>• Submission history</li>
                <li>• Performance tracking</li>
                <li>• Deadline reminders</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Credentials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 rounded-lg border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Demo Credentials
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-3">Student Account</h3>
                <p className="text-sm text-blue-800 mb-1">
                  <span className="font-medium">Email:</span> student@test.com
                </p>
                <p className="text-sm text-blue-800">
                  <span className="font-medium">Password:</span> student123
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h3 className="font-semibold text-green-900 mb-3">Admin Account</h3>
                <p className="text-sm text-green-800 mb-1">
                  <span className="font-medium">Email:</span> admin@test.com
                </p>
                <p className="text-sm text-green-800">
                  <span className="font-medium">Password:</span> admin123
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
