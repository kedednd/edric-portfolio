export const PROJECTS = [
  {
    id: 'perako',
    title: 'PeraKo – Personal Finance Manager',
    shortDescription:
      'Track your income, manage expenses, and achieve your financial goals.',
    fullDescription:
      'A personal finance web application designed to help users log daily income and expenses, categorize spending, and monitor budget targets through a clean dashboard interface.',
    technologies: ['React', 'Supabase', 'Tailwind CSS'],
    category: 'Web Development',
    // Update status honestly to reflect current progress: 'In Progress' | 'Completed' | 'Prototype'
    status: 'In Progress',
    image: null, // Replace with imported screenshot e.g. perakoImg
    githubUrl: 'https://github.com/your-username/perako-finance-manager',
    liveUrl: null, // Add live URL when deployed
    features: [
      'Income and expense tracking',
      'Category-based transaction filtering',
      'Supabase authentication and database storage',
      'Responsive Tailwind CSS dashboard',
    ],
  },
  {
    id: 'attendance-monitoring',
    title: 'Attendance Monitoring System',
    shortDescription:
      'Track student attendance and manage attendance records efficiently.',
    fullDescription:
      'A web-based attendance tracking system built with core frontend web technologies to streamline student check-ins, daily attendance logs, and status summaries.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    category: 'Web Development',
    status: 'Completed',
    image: null,
    githubUrl: 'https://github.com/your-username/attendance-monitoring-system',
    liveUrl: null,
    features: [
      'Student attendance logging interface',
      'Present, late, and absent record tracking',
      'Clean layout for fast classroom entry',
    ],
  },
  {
    id: 'online-voting',
    title: 'Online Voting System',
    shortDescription:
      'Secure and reliable voting platform for school pageant elections.',
    fullDescription:
      'An online election platform tailored for school pageant events, providing structured candidate listings, controlled ballot submission, and real-time tally storage via Supabase.',
    technologies: ['React', 'Supabase', 'Tailwind CSS'],
    category: 'Web Development',
    status: 'In Progress',
    image: null,
    githubUrl: 'https://github.com/your-username/online-voting-system',
    liveUrl: null,
    features: [
      'Candidate showcase and category voting',
      'Supabase-backed vote recording',
      'Mobile-friendly ballot flow',
    ],
  },
  {
    id: 'school-enrollment',
    title: 'General School Enrollment System',
    shortDescription:
      'Manage student enrollment records through a desktop-based application.',
    fullDescription:
      'A Windows desktop enrollment system built with VB.NET and SQL Server to handle student registration, record lookup, and structured database updates.',
    technologies: ['VB.NET', 'SQL Server'],
    category: 'Software Development',
    status: 'Completed',
    image: null,
    githubUrl: 'https://github.com/your-username/school-enrollment-system',
    liveUrl: null,
    features: [
      'Windows Forms desktop interface',
      'SQL Server relational database integration',
      'Full CRUD operations for student enrollment records',
    ],
  },
];