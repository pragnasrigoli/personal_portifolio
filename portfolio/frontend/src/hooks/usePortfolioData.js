export const STATIC_PORTFOLIO = {
  name: 'G.Pragnasri',
  headline: 'First Year CSE Student',
  roles: ['First Year CSE Student', 'Web Developer', 'Programming Enthusiast', 'Problem Solver'],
  about:
    "Hello! I'm G.Pragnasri, a First Year Computer Science and Engineering (CSE) student with a strong curiosity for technology, programming, and building clean, interactive web applications. I enjoy exploring modern frontend tools like React, HTML, CSS, and JavaScript alongside core programming languages such as C, C++, and Python.",
  summary:
    "I'm a First Year CSE student passionate about technology, programming, and software development—constantly learning new concepts, solving algorithmic problems, and creating responsive web projects.",
  email: 'golipragnasri@gmail.com',
  location: 'India',
  availability: 'First Year CSE Student · Open to Learning & Projects',
  profileImage: '/images/profile.jpg',
  resumeUrl: '/resume.pdf',
  socialLinks: {
    github: 'https://github.com/pragnasrigoli',
    linkedin: 'https://linkedin.com/in/your-username',
  },
  highlights: [
    { label: 'Program', value: 'B.Tech CSE' },
    { label: 'Year', value: '1st Year' },
    { label: 'Interest', value: 'Web & Coding' },
    { label: 'Projects', value: '3+ Featured' },
  ],
  skills: [
    {
      category: 'Frontend',
      items: [
        { name: 'HTML', level: 92 },
        { name: 'CSS', level: 88 },
        { name: 'JavaScript', level: 90 },
        { name: 'React.js', level: 88 },
        { name: 'Tailwind CSS', level: 86 },
      ],
    },
    {
      category: 'Programming Languages',
      items: [
        { name: 'Python', level: 80 },
        { name: 'Java', level: 78 },
        { name: 'C', level: 74 },
        { name: 'C++', level: 76 },
      ],
    },
    {
      category: 'Tools & Platforms',
      items: [
        { name: 'Git', level: 86 },
        { name: 'GitHub', level: 88 },
        { name: 'VS Code', level: 92 },
        { name: 'REST APIs', level: 82 },
      ],
    },
  ],
  education: [
    {
      degree: 'B.Tech in Computer Science and Engineering (First Year)',
      institution: 'Amrita Vishwa Vidyapeetham',
      year: 'Present (First Year)',
      achievements: [
        'Exploring Data Structures, Programming in C/Python, and Modern Web Development',
        'Active participant in coding practice and campus technical activities',
      ],
      description:
        'Building strong foundations in computer science, programming logic, and responsive web application design.',
    },
    {
      degree: 'Higher Secondary Education',
      institution: 'Alphores',
      year: '2024 - 2026',
      achievements: ['Mathematics & Computer Science Honors'],
      description: 'Developed core programming fundamentals in C, C++, and algorithmic thinking.',
    },
  ],
  experience: [
    {
      title: 'Web Development Intern',
      organization: 'CodeCraft Technologies Pvt. Ltd.',
      period: 'June 2026 - August 2026',
      type: 'Internship',
      description:
        'Designed and built responsive React UI components, improved accessibility across mobile viewports, and collaborated with the engineering team via Git.',
    },
    {
      title: '1st Place — Campus Web Hackathon',
      organization: 'Amrita Tech & Developer Club',
      period: 'July 2026',
      type: 'Achievement',
      description:
        'Built an interactive study-planner web application using React, Tailwind CSS, and Framer Motion.',
    },
    {
      title: 'Modern React & UI Design Workshop',
      organization: 'Tech Community Meetup',
      period: 'August 2026',
      type: 'Workshop',
      description:
        'Participated in hands-on sessions covering component architecture, responsive CSS layouts, and interactive animations.',
    },
  ],
  certifications: [
    {
      title: 'Meta Front-End Developer Professional Certificate',
      issuer: 'Meta · Coursera',
      year: 'June 2026 - July 2026',
      description:
        'Sample Modules: Introduction to Front-End Development, Programming with JavaScript, Version Control (Git), HTML & CSS in Depth, and React Basics.',
      credentialUrl: 'https://www.coursera.org/professional-certificates/meta-front-end-developer',
    },
    {
      title: 'Responsive Web Design & JavaScript Algorithms',
      issuer: 'freeCodeCamp',
      year: 'August 2026',
      description:
        'Completed responsive layout projects, CSS Flexbox/Grid challenges, and core JavaScript problem-solving exercises.',
      credentialUrl: 'https://www.freecodecamp.org',
    },
  ],
};

export const STATIC_PROJECTS = [
  {
    _id: 'project-1',
    title: 'CloudPulse Sprint & Task Board',
    description:
      'A responsive project management web app featuring interactive Kanban columns, task filtering, dark/light theme support, and smooth Framer Motion transitions.',
    longDescription:
      'CloudPulse streamlines personal and team sprint tracking with drag-friendly task cards, priority badges, instant search filtering, and persistent local state.',
    technologies: ['React.js', 'JavaScript', 'Tailwind CSS', 'Framer Motion'],
    image: '/images/project-1.svg',
    githubUrl: 'https://github.com/pragnasrigoli/cloudpulse-board',
    liveUrl: 'https://example.com/cloudpulse-demo',
    category: 'Web App',
    featured: true,
  },
  {
    _id: 'project-2',
    title: 'DevVault Code Snippet Studio',
    description:
      'A clean developer workspace for organizing reusable code snippets, searching by language tags, and copying templates with one click.',
    longDescription:
      'DevVault helps developers organize CSS utilities, React hooks, and algorithm templates with instant fuzzy search and keyboard-friendly navigation.',
    technologies: ['React.js', 'HTML', 'CSS', 'JavaScript'],
    image: '/images/project-2.svg',
    githubUrl: 'https://github.com/pragnasrigoli/devvault-studio',
    liveUrl: 'https://example.com/devvault-demo',
    category: 'Developer Tools',
    featured: true,
  },
  {
    _id: 'project-3',
    title: 'MetricsFlow Analytics UI',
    description:
      'An interactive analytics dashboard interface featuring responsive metric cards, interactive filtering, and clean data visualization layouts.',
    longDescription:
      'MetricsFlow delivers crisp executive summaries, responsive grid layouts for laptop and mobile screens, and smooth animated state transitions.',
    technologies: ['React.js', 'Tailwind CSS', 'JavaScript', 'Framer Motion'],
    image: '/images/project-3.svg',
    githubUrl: 'https://github.com/pragnasrigoli/metricsflow-ui',
    liveUrl: 'https://example.com/metricsflow-demo',
    category: 'UI / Dashboard',
    featured: true,
  },
];

export const usePortfolioData = () => ({
  portfolio: STATIC_PORTFOLIO,
  projects: STATIC_PROJECTS,
});
