# Online Assignment Submission and Grading System

A complete frontend web application built with React.js for managing assignment submissions and grading with role-based access for students and teachers.

## 🎯 Features

### Student Features
- ✅ Register/Login with student account
- ✅ View dashboard with assignment list
- ✅ Track submission deadlines
- ✅ Submit assignments with file upload
- ✅ Add comments to submissions
- ✅ View grades and teacher feedback
- ✅ Monitor submission status (Pending/Submitted/Graded)
- ✅ Performance statistics and average score

### Admin/Teacher Features
- ✅ Login with admin account
- ✅ Create and upload new assignments
- ✅ View all student submissions
- ✅ Grade student submissions
- ✅ Provide detailed feedback
- ✅ Track grading progress
- ✅ View assignment statistics
- ✅ Delete assignments

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Routing**: React Router v7
- **State Management**: Context API (AuthContext)
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui components
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Storage**: localStorage (no backend required)

## 📁 Project Structure

```
src/
├── app/
│   ├── components/          # Reusable UI components
│   │   ├── ui/             # shadcn/ui components
│   │   ├── Navbar.tsx      # Navigation bar
│   │   ├── ProtectedRoute.tsx  # Route protection
│   │   ├── AssignmentCard.tsx  # Assignment display card
│   │   └── SubmissionCard.tsx  # Submission display card
│   │
│   ├── context/            # React Context
│   │   └── AuthContext.tsx # Authentication & role management
│   │
│   ├── pages/              # Application pages
│   │   ├── HomePage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   ├── StudentDashboard.tsx
│   │   ├── AdminDashboard.tsx
│   │   ├── UploadAssignmentPage.tsx
│   │   ├── SubmitAssignmentPage.tsx
│   │   ├── ViewSubmissionPage.tsx
│   │   ├── GradingPage.tsx
│   │   └── AssignmentDetailPage.tsx
│   │
│   ├── services/           # Data services
│   │   ├── sampleData.ts   # Sample/demo data
│   │   └── storageService.ts  # localStorage operations
│   │
│   └── App.tsx             # Main app with routing
│
└── styles/                 # CSS files
    ├── tailwind.css
    └── theme.css
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or pnpm

### Installation

1. **Clone or download the project**

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

## 🔐 Demo Credentials

### Student Account
- **Email**: student@test.com
- **Password**: student123

### Admin/Teacher Account
- **Email**: admin@test.com
- **Password**: admin123

You can also register a new account with any email and password!

## 📱 Pages & Routes

### Public Pages
- `/` - Home page with features overview
- `/login` - Login page
- `/register` - Registration page

### Student Pages
- `/student/dashboard` - Student dashboard
- `/student/submit/:assignmentId` - Submit assignment
- `/student/submission/:assignmentId` - View submission details

### Admin Pages
- `/admin/dashboard` - Admin dashboard
- `/admin/upload` - Create new assignment
- `/admin/assignment/:assignmentId` - View assignment details
- `/admin/grade/:submissionId` - Grade submission

## 🎨 Key Features Explained

### Role-Based Access Control
- Context API manages user authentication and roles
- Protected routes ensure students and admins access only their designated pages
- Automatic redirects based on user role

### Data Persistence
- All data stored in browser's localStorage
- Sample data initialized on first load
- Data persists across page refreshes

### Assignment Management
- Create assignments with title, description, due date, and max marks
- Track all submissions for each assignment
- View statistics (total, pending, graded)

### Submission Workflow
1. Student views available assignments
2. Student submits file with optional comments
3. Admin reviews submission
4. Admin provides marks and feedback
5. Student views results and feedback

### UI/UX Features
- Responsive design for mobile and desktop
- Status badges (Pending, Submitted, Graded, Overdue)
- Statistics cards for quick overview
- Tab-based navigation for organized content
- Form validation and error handling
- Success/error alerts

## 🧪 Sample Data

The application comes pre-loaded with:
- 3 users (2 students, 1 admin)
- 4 sample assignments
- 5 sample submissions (some graded, some pending)

## 🔧 Customization

### Adding New Assignments
1. Login as admin
2. Click "Create Assignment"
3. Fill in the form
4. Assignment appears in student dashboards

### Modifying Sample Data
Edit `/src/app/services/sampleData.ts` to:
- Add more users
- Create additional assignments
- Modify submission examples

### Styling
- Global styles: `/src/styles/theme.css`
- Tailwind config: Tailwind v4 uses CSS-based configuration
- Component styles: Inline Tailwind classes

## 📝 Notes

- This is a frontend-only application with no real backend
- File uploads are simulated (only file names are stored)
- Data is stored in browser localStorage
- Clearing browser data will reset all information
- Not suitable for production use without a proper backend

## 🆘 Troubleshooting

**Data not persisting?**
- Check if localStorage is enabled in your browser
- Try clearing localStorage and refreshing: `localStorage.clear()`

**Can't login?**
- Use the demo credentials provided above
- Make sure you're using the correct email/password combination

**Routes not working?**
- Make sure you're using the correct role (student vs admin)
- Protected routes redirect if accessed by wrong role

## 📄 License

This project is for educational and demonstration purposes.

## 🤝 Contributing

This is a complete demo application. Feel free to fork and modify for your needs!

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
