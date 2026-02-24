import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { assignmentService, submissionService } from '../services/storageService';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, Upload, CheckCircle, AlertCircle, Calendar, Award } from 'lucide-react';
import { format } from 'date-fns';

export const SubmitAssignmentPage: React.FC = () => {
  const { assignmentId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [assignment, setAssignment] = useState<any>(null);
  const [fileName, setFileName] = useState('');
  const [comments, setComments] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (assignmentId) {
      const assignmentData = assignmentService.getById(assignmentId);
      setAssignment(assignmentData);

      // Check if already submitted
      const existingSubmission = submissionService.getByStudentAndAssignment(
        user?.id || '',
        assignmentId
      );
      if (existingSubmission) {
        navigate(`/student/submission/${assignmentId}`);
      }
    }
  }, [assignmentId, user, navigate]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!fileName) {
      setError('Please select a file to upload');
      return;
    }

    try {
      submissionService.create({
        assignmentId: assignmentId,
        studentId: user?.id,
        studentName: user?.name,
        fileName,
        comments,
      });

      setSuccess(true);
      setTimeout(() => {
        navigate('/student/dashboard');
      }, 2000);
    } catch (err) {
      setError('Failed to submit assignment. Please try again.');
    }
  };

  if (!assignment) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Loading assignment...</p>
        </div>
      </div>
    );
  }

  const isOverdue = new Date(assignment.dueDate) < new Date();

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
              {isOverdue && (
                <Badge variant="destructive">Overdue</Badge>
              )}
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

        {/* Submission Form */}
        <Card>
          <CardHeader>
            <CardTitle>Submit Your Work</CardTitle>
            <CardDescription>
              Upload your assignment file and add any additional comments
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
                    Assignment submitted successfully! Redirecting...
                  </AlertDescription>
                </Alert>
              )}

              {isOverdue && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    This assignment is overdue. Late submissions may receive reduced marks.
                  </AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="file">Upload File *</Label>
                <div className="flex items-center gap-4">
                  <Input
                    id="file"
                    type="file"
                    onChange={handleFileChange}
                    required
                    className="flex-1"
                    accept=".pdf,.doc,.docx,.zip,.rar,.jpg,.jpeg,.png"
                  />
                  <Upload className="w-5 h-5 text-gray-400" />
                </div>
                {fileName && (
                  <p className="text-sm text-green-600 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    Selected: {fileName}
                  </p>
                )}
                <p className="text-xs text-gray-500">
                  Accepted formats: PDF, DOC, DOCX, ZIP, RAR, JPG, PNG (Max 10MB)
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="comments">Comments (Optional)</Label>
                <Textarea
                  id="comments"
                  placeholder="Add any comments or notes about your submission..."
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  rows={4}
                />
              </div>

              <div className="flex gap-4 pt-4">
                <Button type="submit" className="flex-1 gap-2" disabled={success}>
                  <Upload className="w-4 h-4" />
                  {success ? 'Submitting...' : 'Submit Assignment'}
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => navigate('/student/dashboard')}
                  disabled={success}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Guidelines */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-lg">Submission Guidelines</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Ensure your file is properly named and formatted</li>
              <li>• Double-check that you're submitting the correct file</li>
              <li>• Once submitted, you cannot modify your submission</li>
              <li>• Your teacher will review and grade your submission</li>
              <li>• You'll receive feedback and marks once grading is complete</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
