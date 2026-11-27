import Admin from '../models/Admin.js';
import Portfolio from '../models/Portfolio.js';
import Project from '../models/Project.js';
import { env } from '../config/env.js';

export const DEFAULT_PORTFOLIO = {
  singletonKey: 'primary',
  name: '[YOUR NAME]',
  headline: '[YOUR PROFESSIONAL TITLE] | Full Stack Developer | Software Developer | Problem Solver',
  roles: ['Full Stack Developer', 'Software Developer', 'Problem Solver', 'UI/UX Enthusiast'],
  about:
    '[YOUR INTRODUCTION] — I am a passionate software developer focused on building scalable full-stack web applications, clean REST APIs, and intuitive user interfaces. Replace this introduction from the Admin Dashboard or seed configuration with your own background, interests, and career goals.',
  summary:
    'Focused on modern JavaScript ecosystems, resilient backend architectures, database modeling, and responsive user experiences.',
  email: '[YOUR EMAIL]',
  location: '[YOUR LOCATION]',
  availability: 'Open to Software Engineering Opportunities',
  profileImage: '/images/profile-placeholder.svg',
  resumeUrl: '/resume.pdf',
  socialLinks: {
    github: 'https://github.com/your-username',
    linkedin: 'https://linkedin.com/in/your-username',
    twitter: '',
    website: '',
  },
  highlights: [
    { label: 'Focus', value: 'Full Stack Web' },
    { label: 'Stack', value: 'MERN / SQL' },
    { label: 'Status', value: 'Available' },
    { label: 'Projects', value: '3+ Featured' },
  ],
  skills: [
    {
      category: 'Frontend',
      items: [
        { name: 'HTML', level: 85 },
        { name: 'CSS', level: 82 },
        { name: 'JavaScript', level: 85 },
        { name: 'React.js', level: 84 },
        { name: 'Tailwind CSS', level: 86 },
      ],
    },
    {
      category: 'Backend',
      items: [
        { name: 'Node.js', level: 82 },
        { name: 'Express.js', level: 84 },
        { name: 'REST APIs', level: 85 },
      ],
    },
    {
      category: 'Database',
      items: [
        { name: 'MongoDB', level: 80 },
        { name: 'MySQL', level: 75 },
        { name: 'PostgreSQL', level: 74 },
      ],
    },
    {
      category: 'Programming Languages',
      items: [
        { name: 'Python', level: 78 },
        { name: 'Java', level: 76 },
        { name: 'C', level: 72 },
        { name: 'C++', level: 74 },
      ],
    },
    {
      category: 'Tools',
      items: [
        { name: 'Git', level: 85 },
        { name: 'GitHub', level: 86 },
        { name: 'VS Code', level: 90 },
        { name: 'Postman', level: 84 },
      ],
    },
  ],
  education: [
    {
      degree: '[YOUR EDUCATION DETAILS] — B.S. in Computer Science',
      institution: '[YOUR UNIVERSITY OR INSTITUTION NAME]',
      year: '2021 - 2025',
      achievements: [
        'Relevant Coursework: Data Structures, Algorithms, Database Systems, Web Engineering',
        'Dean’s List / Academic Excellence Award (Sample Placeholder)',
      ],
      description:
        'Focused on software engineering principles, distributed systems, and modern web application development.',
    },
    {
      degree: 'Higher Secondary / Pre-University Education',
      institution: '[YOUR SCHOOL NAME]',
      year: '2019 - 2021',
      achievements: ['Mathematics & Computer Science Honors'],
      description: 'Built foundational programming skills in C, C++, and problem solving.',
    },
  ],
  experience: [
    {
      title: 'Full-Stack Developer Intern (Sample)',
      organization: '[COMPANY OR ORGANIZATION NAME]',
      period: 'May 2024 - Aug 2024',
      type: 'Internship',
      description:
        'Developed responsive React components, integrated Express.js REST APIs with MongoDB, and improved page load performance.',
    },
    {
      title: 'Open Source & Full-Stack Web Workshop',
      organization: 'Developer Community / Campus Tech Club',
      period: 'Jan 2024',
      type: 'Workshop',
      description:
        'Led hands-on sessions covering Git workflows, REST API design, and deploying full-stack JavaScript applications.',
    },
  ],
  certifications: [
    {
      title: '[YOUR CERTIFICATIONS] — Full-Stack Web Development',
      issuer: '[ISSUING ORGANIZATION]',
      year: '2024',
      credentialUrl: 'https://github.com/your-username',
    },
    {
      title: 'MongoDB & Node.js Developer Path (Sample)',
      issuer: 'MongoDB University',
      year: '2024',
      credentialUrl: 'https://learn.mongodb.com',
    },
  ],
};

export const SAMPLE_PROJECTS = [
  {
    title: 'CloudPulse Task & Sprint Platform',
    description:
      'A collaborative full-stack project management web app with real-time Kanban boards, JWT authentication, role-based access, and analytics dashboards.',
    longDescription:
      'CloudPulse streamlines engineering sprint tracking with customizable Kanban columns, team invitations, RESTful API endpoints backed by MongoDB aggregations, and interactive velocity charts.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    image: '/images/project-1.svg',
    githubUrl: 'https://github.com/your-username/cloudpulse-platform',
    liveUrl: 'https://example.com/cloudpulse-demo',
    category: 'Full Stack',
    featured: true,
  },
  {
    title: 'DevVault Snippet & API Explorer',
    description:
      'Developer knowledge base and interactive API testing workspace featuring syntax-highlighted code snippets, tag search, and team sharing.',
    longDescription:
      'DevVault helps developers organize reusable code snippets and test REST endpoints in one unified dark-mode workspace with PostgreSQL persistence and instant fuzzy search.',
    technologies: ['React.js', 'JavaScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    image: '/images/project-2.svg',
    githubUrl: 'https://github.com/your-username/devvault-explorer',
    liveUrl: 'https://example.com/devvault-demo',
    category: 'Developer Tools',
    featured: true,
  },
  {
    title: 'MetricsFlow E-Commerce Engine',
    description:
      'Scalable e-commerce storefront and inventory microservice built with Express, MongoDB, secure checkout validation, and an executive sales dashboard.',
    longDescription:
      'MetricsFlow delivers fast catalog filtering, persistent shopping carts, rate-limited authentication, and real-time order status updates with clean modular Express architecture.',
    technologies: ['React.js', 'Express.js', 'MongoDB', 'REST APIs', 'Framer Motion'],
    image: '/images/project-3.svg',
    githubUrl: 'https://github.com/your-username/metricsflow-commerce',
    liveUrl: 'https://example.com/metricsflow-demo',
    category: 'Full Stack',
    featured: true,
  },
];

export const seedPublicDataIfEmpty = async () => {
  const existingPortfolio = await Portfolio.findOne({ singletonKey: 'primary' });
  if (!existingPortfolio) {
    await Portfolio.create(DEFAULT_PORTFOLIO);
  }

  const projectCount = await Project.countDocuments();
  if (projectCount === 0) {
    await Project.insertMany(SAMPLE_PROJECTS);
  }
};

export const seedAdminFromEnv = async () => {
  if (!env.adminEmail || !env.adminPassword) {
    throw new Error(
      'ADMIN_EMAIL and ADMIN_PASSWORD environment variables must be set to seed the admin user.'
    );
  }

  const normalizedEmail = env.adminEmail.trim().toLowerCase();
  let admin = await Admin.findOne({ email: normalizedEmail });

  if (!admin) {
    admin = await Admin.create({
      name: env.adminName,
      email: normalizedEmail,
      password: env.adminPassword,
      role: 'admin',
    });
    return { created: true, email: admin.email };
  }

  admin.name = env.adminName;
  admin.password = env.adminPassword;
  await admin.save();
  return { created: false, email: admin.email };
};
