import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { assignmentService, submissionService } from '../services/storageService';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, FileText, Calendar, MessageSquare, CheckCircle, AlertCircle, User } from 'lucide-react';
import { format } from 'date-fns';

export const GradingPage: React.FC = () => {
  const { submissionId } = useParams();
  const navigate = useNavigate();
  const [assignment, setAssignment] = useState<any>(null);
  const [submission, setSubmission] = useState<any>(null);
  const [marks, setMarks] = useState('');
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (submissionId) {
      const submissions = submissionService.getAll();
      const submissionData = submissions.find((s: any) => s.id === submissionId);
      
      if (submissionData) {
        setSubmission(submissionData);
        const assignmentData = assignmentService.getById(submissionData.assignmentId);
        setAssignment(assignmentData);

        // Pre-fill if already graded
        if (submissionData.status === 'graded') {
          setMarks(submissionData.marks?.toString() || '');
          setFeedback(submissionData.feedback || '');
        }
      }
    }
  }, [submissionId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!marks || !feedback) {
      setError('Please provide both marks and feedback');
      return;
    }

    const marksNum = parseInt(marks);
    if (isNaN(marksNum) || marksNum < 0 || marksNum > assignment.maxMarks) {
      setError(`Marks must be between 0 and ${assignment.maxMarks}`);
      return;
    }

    try {
      submissionService.grade(submissionId!, marksNum, feedback);
      setSuccess(true);
      setTimeout(() => {
        navigate('/admin/dashboard');
      }, 2000);
    } catch (err) {
      setError('Failed to save grading. Please try again.');
    }
  };

  if (!assignment || !submission) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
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
        <Card className="mb-6">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="mb-2">{assignment.title}</CardTitle>
                <CardDescription>{assignment.description}</CardDescription>
              </div>
              <Badge variant={submission.status === 'graded' ? 'default' : 'secondary'}>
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
              <div className="text-sm">Max Marks: {assignment.maxMarks}</div>
            </div>
          </CardContent>
        </Card>

        {/* Submission Details */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Submission Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2 text-sm">
              <User className="w-4 h-4 text-gray-500" />
              <span className="font-medium">Student:</span>
              <span className="text-gray-600">{submission.studentName}</span>
            </div>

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
                  <span className="font-medium">Student's Comments:</span>
                  <p className="text-gray-600 mt-1">{submission.comments}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Grading Form */}
        <Card>
          <CardHeader>
            <CardTitle>
              {submission.status === 'graded' ? 'Update Grading' : 'Grade Submission'}
            </CardTitle>
            <CardDescription>
              Provide marks and feedback for the student
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {success && (
                <Alert className="border-green-200 bg-green-50">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    Grading saved successfully! Redirecting...
                  </AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="marks">Marks Obtained *</Label>
                <Input
                  id="marks"
                  type="number"
                  min="0"
                  max={assignment.maxMarks}
                  placeholder={`Out of ${assignment.maxMarks}`}
                  value={marks}
                  onChange={(e) => setMarks(e.target.value)}
                  required
                />
                <p className="text-xs text-gray-500">
                  Enter a value between 0 and {assignment.maxMarks}
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="feedback">Feedback *</Label>
                <Textarea
                  id="feedback"
                  placeholder="Provide constructive feedback for the student..."
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  rows={6}
                  required
                />
                <p className="text-xs text-gray-500">
                  Include strengths, areas for improvement, and specific comments
                </p>
              </div>

              <div className="flex gap-4 pt-4">
                <Button type="submit" className="flex-1" disabled={success}>
                  {success ? 'Saving...' : submission.status === 'graded' ? 'Update Grading' : 'Submit Grading'}
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => navigate('/admin/dashboard')}
                  disabled={success}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Grading Tips */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-lg">Grading Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Be fair and consistent in your evaluation</li>
              <li>• Provide specific, actionable feedback</li>
              <li>• Highlight both strengths and areas for improvement</li>
              <li>• Use constructive language to encourage learning</li>
              <li>• Reference the assignment rubric or criteria</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
