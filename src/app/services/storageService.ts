// Assignment Service
export const assignmentService = {
  getAll: () => {
    const data = localStorage.getItem('assignments');
    return data ? JSON.parse(data) : [];
  },

  getById: (id: string) => {
    const assignments = assignmentService.getAll();
    return assignments.find((a: any) => a.id === id);
  },

  create: (assignment: any) => {
    const assignments = assignmentService.getAll();
    const newAssignment = {
      ...assignment,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0],
    };
    assignments.push(newAssignment);
    localStorage.setItem('assignments', JSON.stringify(assignments));
    return newAssignment;
  },

  update: (id: string, updates: any) => {
    const assignments = assignmentService.getAll();
    const index = assignments.findIndex((a: any) => a.id === id);
    if (index !== -1) {
      assignments[index] = { ...assignments[index], ...updates };
      localStorage.setItem('assignments', JSON.stringify(assignments));
      return assignments[index];
    }
    return null;
  },

  delete: (id: string) => {
    const assignments = assignmentService.getAll();
    const filtered = assignments.filter((a: any) => a.id !== id);
    localStorage.setItem('assignments', JSON.stringify(filtered));
  },
};

// Submission Service
export const submissionService = {
  getAll: () => {
    const data = localStorage.getItem('submissions');
    return data ? JSON.parse(data) : [];
  },

  getByAssignmentId: (assignmentId: string) => {
    const submissions = submissionService.getAll();
    return submissions.filter((s: any) => s.assignmentId === assignmentId);
  },

  getByStudentId: (studentId: string) => {
    const submissions = submissionService.getAll();
    return submissions.filter((s: any) => s.studentId === studentId);
  },

  getByStudentAndAssignment: (studentId: string, assignmentId: string) => {
    const submissions = submissionService.getAll();
    return submissions.find(
      (s: any) => s.studentId === studentId && s.assignmentId === assignmentId
    );
  },

  create: (submission: any) => {
    const submissions = submissionService.getAll();
    const newSubmission = {
      ...submission,
      id: Date.now().toString(),
      submittedAt: new Date().toISOString().split('T')[0],
      status: 'submitted',
      marks: null,
      feedback: null,
    };
    submissions.push(newSubmission);
    localStorage.setItem('submissions', JSON.stringify(submissions));
    return newSubmission;
  },

  update: (id: string, updates: any) => {
    const submissions = submissionService.getAll();
    const index = submissions.findIndex((s: any) => s.id === id);
    if (index !== -1) {
      submissions[index] = { ...submissions[index], ...updates };
      localStorage.setItem('submissions', JSON.stringify(submissions));
      return submissions[index];
    }
    return null;
  },

  grade: (id: string, marks: number, feedback: string) => {
    return submissionService.update(id, {
      marks,
      feedback,
      status: 'graded',
    });
  },
};
