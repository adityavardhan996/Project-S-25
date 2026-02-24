import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { FileText, Calendar, User, MessageSquare } from 'lucide-react';
import { format } from 'date-fns';

interface SubmissionCardProps {
  submission: {
    id: string;
    studentName: string;
    fileName: string;
    comments?: string;
    submittedAt: string;
    status: string;
    marks?: number | null;
    feedback?: string | null;
  };
  assignmentTitle?: string;
  maxMarks?: number;
  onGrade?: () => void;
  showGradeButton?: boolean;
}

export const SubmissionCard: React.FC<SubmissionCardProps> = ({ 
  submission,
  assignmentTitle,
  maxMarks,
  onGrade,
  showGradeButton = false
}) => {
  const isGraded = submission.status === 'graded';

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg">{assignmentTitle || 'Submission'}</CardTitle>
            <CardDescription className="flex items-center gap-2 mt-1">
              <User className="w-4 h-4" />
              {submission.studentName}
            </CardDescription>
          </div>
          <Badge variant={isGraded ? 'default' : 'secondary'}>
            {submission.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <FileText className="w-4 h-4" />
          <span className="font-medium">{submission.fileName}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Calendar className="w-4 h-4" />
          <span>Submitted: {format(new Date(submission.submittedAt), 'MMM dd, yyyy')}</span>
        </div>

        {submission.comments && (
          <div className="flex gap-2 text-sm text-gray-600">
            <MessageSquare className="w-4 h-4 mt-0.5" />
            <span className="flex-1">{submission.comments}</span>
          </div>
        )}

        {isGraded && submission.marks !== null && submission.marks !== undefined && (
          <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
            <div className="font-semibold text-green-800 mb-2">
              Score: {submission.marks}/{maxMarks || 100}
            </div>
            {submission.feedback && (
              <div className="text-sm text-green-700">
                <span className="font-medium">Feedback:</span> {submission.feedback}
              </div>
            )}
          </div>
        )}

        {showGradeButton && !isGraded && onGrade && (
          <Button onClick={onGrade} className="w-full mt-4">
            Grade Submission
          </Button>
        )}
      </CardContent>
    </Card>
  );
};
