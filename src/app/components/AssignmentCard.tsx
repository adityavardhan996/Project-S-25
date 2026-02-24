import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar, FileText, Award } from 'lucide-react';
import { format } from 'date-fns';

interface AssignmentCardProps {
  assignment: {
    id: string;
    title: string;
    description: string;
    dueDate: string;
    maxMarks?: number;
  };
  action?: {
    label: string;
    onClick: () => void;
    variant?: 'default' | 'outline' | 'destructive';
  };
  status?: string;
  marks?: number | null;
}

export const AssignmentCard: React.FC<AssignmentCardProps> = ({ 
  assignment, 
  action,
  status,
  marks
}) => {
  const isOverdue = new Date(assignment.dueDate) < new Date() && status !== 'graded';
  const isPending = status === 'pending';
  const isSubmitted = status === 'submitted';
  const isGraded = status === 'graded';

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <CardTitle className="mb-2">{assignment.title}</CardTitle>
            <CardDescription className="line-clamp-2">
              {assignment.description}
            </CardDescription>
          </div>
          {status && (
            <Badge 
              variant={
                isGraded ? 'default' : 
                isSubmitted ? 'secondary' : 
                isOverdue ? 'destructive' : 
                'outline'
              }
            >
              {status}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4" />
            <span>Due: {format(new Date(assignment.dueDate), 'MMM dd, yyyy')}</span>
            {isOverdue && !isGraded && (
              <Badge variant="destructive" className="ml-2">Overdue</Badge>
            )}
          </div>
          
          {assignment.maxMarks && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Award className="w-4 h-4" />
              <span>Max Marks: {assignment.maxMarks}</span>
            </div>
          )}

          {isGraded && marks !== null && marks !== undefined && (
            <div className="flex items-center gap-2 text-sm font-semibold text-green-600">
              <Award className="w-4 h-4" />
              <span>Your Score: {marks}/{assignment.maxMarks}</span>
            </div>
          )}

          {action && (
            <Button 
              onClick={action.onClick} 
              className="w-full mt-4"
              variant={action.variant || 'default'}
            >
              <FileText className="w-4 h-4 mr-2" />
              {action.label}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
