import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { assignmentService, submissionService } from '../services/storageService';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { SubmissionCard } from '../components/SubmissionCard';
import { ArrowLeft, Calendar, Award, Users, FileCheck } from 'lucide-react';
import { format } from 'date-fns';

export const AssignmentDetailPage: React.FC = () => {
  const { assignmentId } = useParams();
  const navigate = useNavigate();
  const [assignment, setAssignment] = useState<any>(null);
  const [submissions, setSubmissions] = useState<any[]>([]);

  useEffect(() => {
    if (assignmentId) {
      const assignmentData = assignmentService.getById(assignmentId);
      const submissionData = submissionService.getByAssignmentId(assignmentId);
      
      setAssignment(assignmentData);
      setSubmissions(submissionData);
    }
  }, [assignmentId]);

  const handleGradeSubmission = (submissionId: string) => {
    navigate(`/admin/grade/${submissionId}`);
  };

  if (!assignment) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const gradedCount = submissions.filter(s => s.status === 'graded').length;
  const pendingCount = submissions.filter(s => s.status === 'submitted').length;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          onClick={() => navigate('/admin/dashboard')}
          className="mb-6 gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Button>

        {/* Assignment Details */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">{assignment.title}</CardTitle>
            <CardDescription className="text-base mt-2">
              {assignment.description}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Due: {format(new Date(assignment.dueDate), 'MMM dd, yyyy')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4" />
                <span>Max Marks: {assignment.maxMarks}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Submissions</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{submissions.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Grading</CardTitle>
              <FileCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{pendingCount}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Graded</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{gradedCount}</div>
            </CardContent>
          </Card>
        </div>

        {/* Submissions List */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Submissions</h2>
            <div className="flex gap-2">
              <Badge variant="secondary">
                Total: {submissions.length}
              </Badge>
              <Badge variant="outline" className="bg-orange-50 text-orange-700">
                Pending: {pendingCount}
              </Badge>
              <Badge variant="outline" className="bg-green-50 text-green-700">
                Graded: {gradedCount}
              </Badge>
            </div>
          </div>

          {submissions.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {submissions.map((submission) => (
                <SubmissionCard
                  key={submission.id}
                  submission={submission}
                  maxMarks={assignment.maxMarks}
                  onGrade={() => handleGradeSubmission(submission.id)}
                  showGradeButton={true}
                />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="text-center py-12">
                <FileCheck className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No submissions yet</p>
                <p className="text-sm text-gray-400 mt-2">
                  Students haven't submitted their work for this assignment
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
