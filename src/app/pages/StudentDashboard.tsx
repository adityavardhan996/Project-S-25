import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { assignmentService, submissionService } from '../services/storageService';
import { AssignmentCard } from '../components/AssignmentCard';
import { SubmissionCard } from '../components/SubmissionCard';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';
import { BookOpen, FileCheck, Clock, Trophy } from 'lucide-react';

export const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [assignments, setAssignments] = useState<any[]>([]);
  const [submissions, setSubmissions] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = () => {
    const allAssignments = assignmentService.getAll();
    const mySubmissions = submissionService.getByStudentId(user?.id || '');
    
    setAssignments(allAssignments);
    setSubmissions(mySubmissions);
  };

  const getAssignmentStatus = (assignmentId: string) => {
    const submission = submissions.find(s => s.assignmentId === assignmentId);
    if (!submission) return 'pending';
    return submission.status;
  };

  const getAssignmentMarks = (assignmentId: string) => {
    const submission = submissions.find(s => s.assignmentId === assignmentId);
    return submission?.marks;
  };

  const handleViewAssignment = (assignmentId: string) => {
    const status = getAssignmentStatus(assignmentId);
    if (status === 'pending') {
      navigate(`/student/submit/${assignmentId}`);
    } else {
      navigate(`/student/submission/${assignmentId}`);
    }
  };

  // Statistics
  const totalAssignments = assignments.length;
  const submittedCount = submissions.filter(s => s.status === 'submitted' || s.status === 'graded').length;
  const gradedCount = submissions.filter(s => s.status === 'graded').length;
  const pendingCount = totalAssignments - submittedCount;
  const averageScore = gradedCount > 0 
    ? (submissions.filter(s => s.status === 'graded').reduce((acc, s) => acc + s.marks, 0) / gradedCount).toFixed(1)
    : 0;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome, {user?.name}!
          </h1>
          <p className="text-gray-600">Track your assignments and view your progress</p>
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
              <CardTitle className="text-sm font-medium">Submitted</CardTitle>
              <FileCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{submittedCount}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{pendingCount}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Score</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{averageScore}%</div>
            </CardContent>
          </Card>
        </div>

        {/* Assignments Tabs */}
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">
              All Assignments
              <Badge variant="secondary" className="ml-2">{totalAssignments}</Badge>
            </TabsTrigger>
            <TabsTrigger value="pending">
              Pending
              <Badge variant="secondary" className="ml-2">{pendingCount}</Badge>
            </TabsTrigger>
            <TabsTrigger value="submitted">
              Submitted
              <Badge variant="secondary" className="ml-2">{submittedCount}</Badge>
            </TabsTrigger>
            <TabsTrigger value="graded">
              Graded
              <Badge variant="secondary" className="ml-2">{gradedCount}</Badge>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {assignments.map((assignment) => (
                <AssignmentCard
                  key={assignment.id}
                  assignment={assignment}
                  status={getAssignmentStatus(assignment.id)}
                  marks={getAssignmentMarks(assignment.id)}
                  action={{
                    label: getAssignmentStatus(assignment.id) === 'pending' ? 'Submit Assignment' : 'View Details',
                    onClick: () => handleViewAssignment(assignment.id),
                  }}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="pending" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {assignments
                .filter((assignment) => getAssignmentStatus(assignment.id) === 'pending')
                .map((assignment) => (
                  <AssignmentCard
                    key={assignment.id}
                    assignment={assignment}
                    status="pending"
                    action={{
                      label: 'Submit Assignment',
                      onClick: () => handleViewAssignment(assignment.id),
                    }}
                  />
                ))}
              {assignments.filter((assignment) => getAssignmentStatus(assignment.id) === 'pending').length === 0 && (
                <div className="col-span-full text-center py-12 text-gray-500">
                  No pending assignments
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="submitted" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {assignments
                .filter((assignment) => getAssignmentStatus(assignment.id) === 'submitted')
                .map((assignment) => (
                  <AssignmentCard
                    key={assignment.id}
                    assignment={assignment}
                    status="submitted"
                    action={{
                      label: 'View Details',
                      onClick: () => handleViewAssignment(assignment.id),
                      variant: 'outline',
                    }}
                  />
                ))}
              {assignments.filter((assignment) => getAssignmentStatus(assignment.id) === 'submitted').length === 0 && (
                <div className="col-span-full text-center py-12 text-gray-500">
                  No submitted assignments awaiting grading
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="graded" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {assignments
                .filter((assignment) => getAssignmentStatus(assignment.id) === 'graded')
                .map((assignment) => (
                  <AssignmentCard
                    key={assignment.id}
                    assignment={assignment}
                    status="graded"
                    marks={getAssignmentMarks(assignment.id)}
                    action={{
                      label: 'View Feedback',
                      onClick: () => handleViewAssignment(assignment.id),
                      variant: 'outline',
                    }}
                  />
                ))}
              {assignments.filter((assignment) => getAssignmentStatus(assignment.id) === 'graded').length === 0 && (
                <div className="col-span-full text-center py-12 text-gray-500">
                  No graded assignments yet
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};
