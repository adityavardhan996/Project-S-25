import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { assignmentService, submissionService } from '../services/storageService';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, FileText, Calendar, MessageSquare, Award, CheckCircle, Clock } from 'lucide-react';
import { format } from 'date-fns';

export const ViewSubmissionPage: React.FC = () => {
  const { assignmentId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [assignment, setAssignment] = useState<any>(null);
  const [submission, setSubmission] = useState<any>(null);

  useEffect(() => {
    if (assignmentId && user) {
      const assignmentData = assignmentService.getById(assignmentId);
      const submissionData = submissionService.getByStudentAndAssignment(
        user.id,
        assignmentId
      );
      
      setAssignment(assignmentData);
      setSubmission(submissionData);

      if (!submissionData) {
        navigate(`/student/submit/${assignmentId}`);
      }
    }
  }, [assignmentId, user, navigate]);

  if (!assignment || !submission) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const isGraded = submission.status === 'graded';

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          onClick={() => navigate('/student/dashboard')}
          className="mb-6 gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Button>

        {/* Assignment Details */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="mb-2">{assignment.title}</CardTitle>
                <CardDescription>{assignment.description}</CardDescription>
              </div>
              <Badge variant={isGraded ? 'default' : 'secondary'}>
                {submission.status}
              </Badge>
            </div>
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

        {/* Submission Details */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Your Submission</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2 text-sm">
              <FileText className="w-4 h-4 text-gray-500" />
              <span className="font-medium">File:</span>
              <span className="text-gray-600">{submission.fileName}</span>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <Calendar className="w-4 h-4 text-gray-500" />
              <span className="font-medium">Submitted On:</span>
              <span className="text-gray-600">
                {format(new Date(submission.submittedAt), 'MMM dd, yyyy')}
              </span>
            </div>

            {submission.comments && (
              <div className="flex gap-2 text-sm">
                <MessageSquare className="w-4 h-4 text-gray-500 mt-0.5" />
                <div>
                  <span className="font-medium">Your Comments:</span>
                  <p className="text-gray-600 mt-1">{submission.comments}</p>
                </div>
              </div>
            )}

            <div className="pt-4 border-t">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-green-600 font-medium">
                  Submission recorded successfully
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Grading Results */}
        {isGraded ? (
          <Card className="border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="text-green-900">Grading Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Award className="w-6 h-6 text-green-600" />
                <div>
                  <p className="text-sm text-green-700 font-medium">Your Score</p>
                  <p className="text-3xl font-bold text-green-900">
                    {submission.marks} / {assignment.maxMarks}
                  </p>
                  <p className="text-sm text-green-700">
                    {((submission.marks / assignment.maxMarks) * 100).toFixed(1)}%
                  </p>
                </div>
              </div>

              {submission.feedback && (
                <div className="pt-4 border-t border-green-200">
                  <p className="font-medium text-green-900 mb-2">Teacher's Feedback:</p>
                  <p className="text-green-800">{submission.feedback}</p>
                </div>
              )}
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Awaiting Grading</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-blue-600" />
                </div>
                <p className="text-gray-600 mb-2">Your submission is under review</p>
                <p className="text-sm text-gray-500">
                  Your teacher will grade your submission and provide feedback soon.
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};