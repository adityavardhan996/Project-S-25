// Initialize sample data in localStorage
export const initializeSampleData = () => {
  // Check if data already exists
  if (!localStorage.getItem('users')) {
    // Sample users
    const users = [
      {
        id: '1',
        name: 'John Student',
        email: 'student@test.com',
        password: 'student123',
        role: 'student',
      },
      {
        id: '2',
        name: 'Sarah Student',
        email: 'sarah@test.com',
        password: 'student123',
        role: 'student',
      },
      {
        id: '3',
        name: 'Prof. Smith',
        email: 'admin@test.com',
        password: 'admin123',
        role: 'admin',
      },
    ];
    localStorage.setItem('users', JSON.stringify(users));
  }

  if (!localStorage.getItem('assignments')) {
    // Sample assignments
    const assignments = [
      {
        id: '1',
        title: 'React Fundamentals Assignment',
        description: 'Create a simple todo application using React hooks and functional components. The application should include add, delete, and toggle functionality.',
        dueDate: '2026-03-15',
        createdBy: '3',
        createdAt: '2026-02-10',
        maxMarks: 100,
      },
      {
        id: '2',
        title: 'Database Design Project',
        description: 'Design a normalized database schema for an e-commerce platform. Include ER diagrams and SQL DDL statements.',
        dueDate: '2026-03-20',
        createdBy: '3',
        createdAt: '2026-02-12',
        maxMarks: 100,
      },
      {
        id: '3',
        title: 'API Development Task',
        description: 'Build a RESTful API for a blog application with CRUD operations. Document all endpoints using Swagger.',
        dueDate: '2026-03-25',
        createdBy: '3',
        createdAt: '2026-02-15',
        maxMarks: 100,
      },
      {
        id: '4',
        title: 'CSS Flexbox & Grid Layout',
        description: 'Create a responsive landing page using CSS Flexbox and Grid. Must be mobile-first and include at least 5 sections.',
        dueDate: '2026-02-28',
        createdBy: '3',
        createdAt: '2026-02-05',
        maxMarks: 50,
      },
    ];
    localStorage.setItem('assignments', JSON.stringify(assignments));
  }

  if (!localStorage.getItem('submissions')) {
    // Sample submissions
    const submissions = [
      {
        id: '1',
        assignmentId: '1',
        studentId: '1',
        studentName: 'John Student',
        fileName: 'react-todo-app.zip',
        comments: 'I have implemented all required features and added some extra validation.',
        submittedAt: '2026-03-10',
        status: 'graded',
        marks: 85,
        feedback: 'Good work! The implementation is clean and well-structured. Consider adding error handling for edge cases.',
      },
      {
        id: '2',
        assignmentId: '2',
        studentId: '1',
        studentName: 'John Student',
        fileName: 'ecommerce-db-schema.pdf',
        comments: 'Database schema with complete normalization up to 3NF.',
        submittedAt: '2026-03-18',
        status: 'graded',
        marks: 92,
        feedback: 'Excellent work! The schema is well-normalized and the documentation is clear.',
      },
      {
        id: '3',
        assignmentId: '4',
        studentId: '1',
        studentName: 'John Student',
        fileName: 'landing-page.zip',
        comments: 'Responsive landing page with 6 sections.',
        submittedAt: '2026-02-27',
        status: 'submitted',
        marks: null,
        feedback: null,
      },
      {
        id: '4',
        assignmentId: '1',
        studentId: '2',
        studentName: 'Sarah Student',
        fileName: 'todo-application.zip',
        comments: 'Todo app with additional features like filtering and local storage.',
        submittedAt: '2026-03-14',
        status: 'graded',
        marks: 95,
        feedback: 'Outstanding! Extra features are well implemented. Great attention to detail.',
      },
      {
        id: '5',
        assignmentId: '4',
        studentId: '2',
        studentName: 'Sarah Student',
        fileName: 'responsive-landing.zip',
        comments: 'Mobile-first landing page with smooth animations.',
        submittedAt: '2026-02-26',
        status: 'graded',
        marks: 48,
        feedback: 'Very good! Minor improvements needed in accessibility.',
      },
    ];
    localStorage.setItem('submissions', JSON.stringify(submissions));
  }
};
