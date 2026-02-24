import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { assignmentService, submissionService } from '../services/storageService';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';
import { SubmissionCard } from '../components/SubmissionCard';
import { 
  BookOpen, 
  FileCheck, 
  Clock, 
  Users, 
  Plus,
  Edit,
  Trash2
} from 'lucide-react';
import { format } from 'date-fns';

export const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [assignments, setAssignments] = useState<any[]>([]);
  const [submissions, setSubmissions] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const allAssignments = assignmentService.getAll();
    const allSubmissions = submissionService.getAll();
    
    setAssignments(allAssignments);
    setSubmissions(allSubmissions);
  };

  const handleDeleteAssignment = (id: string) => {
    if (window.confirm('Are you sure you want to delete this assignment?')) {
      assignmentService.delete(id);
      loadData();
    }
  };

  const handleGradeSubmission = (submissionId: string) => {
    navigate(`/admin/grade/${submissionId}`);
  };

  // Statistics
  const totalAssignments = assignments.length;
  const totalSubmissions = submissions.length;
  const pendingGrading = submissions.filter(s => s.status === 'submitted').length;
  const gradedCount = submissions.filter(s => s.status === 'graded').length;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Admin Dashboard
            </h1>
            <p className="text-gray-600">Manage assignments and grade submissions</p>
          </div>
          <Button onClick={() => navigate('/admin/upload')} className="gap-2">
            <Plus className="w-4 h-4" />
            Create Assignment
          </Button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Assignments</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalAssignments}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Submissions</CardTitle>
              <FileCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalSubmissions}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Grading</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{pendingGrading}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Graded</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{gradedCount}</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="assignments" className="space-y-6">
          <TabsList>
            <TabsTrigger value="assignments">
              Assignments
              <Badge variant="secondary" className="ml-2">{totalAssignments}</Badge>
            </TabsTrigger>
            <TabsTrigger value="submissions">
              All Submissions
              <Badge variant="secondary" className="ml-2">{totalSubmissions}</Badge>
            </TabsTrigger>
            <TabsTrigger value="pending">
              Pending Grading
              <Badge variant="secondary" className="ml-2">{pendingGrading}</Badge>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="assignments" className="space-y-4">
            {assignments.map((assignment) => {
              const assignmentSubmissions = submissions.filter(s => s.assignmentId === assignment.id);
              const submittedCount = assignmentSubmissions.length;
              const gradedCountForAssignment = assignmentSubmissions.filter(s => s.status === 'graded').length;

              return (
                <Card key={assignment.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <CardTitle className="mb-2">{assignment.title}</CardTitle>
                        <p className="text-sm text-gray-600 mb-3">{assignment.description}</p>
                        <div className="flex gap-4 text-sm text-gray-600">
                          <span>Due: {format(new Date(assignment.dueDate), 'MMM dd, yyyy')}</span>
                          <span>Max Marks: {assignment.maxMarks}</span>
                          <span>Submissions: {submittedCount}</span>
                          <span>Graded: {gradedCountForAssignment}/{submittedCount}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => navigate(`/admin/assignment/${assignment.id}`)}
                          className="gap-2"
                        >
                          <Edit className="w-4 h-4" />
                          View
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleDeleteAssignment(assignment.id)}
                          className="gap-2 text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              );
            })}
            {assignments.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                No assignments yet. Create your first assignment!
              </div>
            )}
          </TabsContent>

          <TabsContent value="submissions" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {submissions.map((submission) => {
                const assignment = assignments.find(a => a.id === submission.assignmentId);
                return (
                  <SubmissionCard
                    key={submission.id}
                    submission={submission}
                    assignmentTitle={assignment?.title}
                    maxMarks={assignment?.maxMarks}
                    onGrade={() => handleGradeSubmission(submission.id)}
                    showGradeButton={submission.status !== 'graded'}
                  />
                );
              })}
            </div>
            {submissions.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                No submissions yet
              </div>
            )}
          </TabsContent>

          <TabsContent value="pending" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {submissions
                .filter(s => s.status === 'submitted')
                .map((submission) => {
                  const assignment = assignments.find(a => a.id === submission.assignmentId);
                  return (
                    <SubmissionCard
                      key={submission.id}
                      submission={submission}
                      assignmentTitle={assignment?.title}
                      maxMarks={assignment?.maxMarks}
                      onGrade={() => handleGradeSubmission(submission.id)}
                      showGradeButton={true}
                    />
                  );
                })}
            </div>
            {submissions.filter(s => s.status === 'submitted').length === 0 && (
              <div className="text-center py-12 text-gray-500">
                No submissions pending grading
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};
