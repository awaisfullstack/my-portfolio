export const projects = [
  {
    id: 'worksync',
    name: 'WorkSync',
    subtitle: 'Team task and shift management',
    summary:
      'A shared workspace where teams can assign tasks, discuss progress and track shifts across departments.',
    highlights: [
      'Built connected modules for departments, project membership, task comments, shift tracking and activity logs.',
      'Used JWT authentication and role-based permissions to control access.',
      'Added filters, sorting, pagination and debounced search to help teams find work quickly.',
      'Managed PostgreSQL migrations and seed data with Sequelize and centralized API error responses.',
    ],
    stack: [
      'Next.js',
      'NestJS',
      'PostgreSQL',
      'TypeScript',
      'Sequelize',
      'RTK Query',
      'JWT',
      'Tailwind CSS',
    ],
  },
  {
    id: 'caisro',
    name: 'Caisro',
    subtitle: 'Human risk intelligence',
    summary:
      'A responsive site for a human risk intelligence platform, built from Figma designs across at least a dozen screens.',
    highlights: [
      'Translated Figma layouts into 12+ pages with Next.js and TypeScript.',
      'Built reusable components for consistent layouts, spacing and typography across the site.',
      'Adapted each layout for small screens using Tailwind CSS.',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'dashboard',
    name: 'MERN Dashboard',
    subtitle: 'User management and administration',
    summary:
      'A full stack dashboard for managing user accounts through a protected React interface and a REST API.',
    highlights: [
      'Implemented authentication and protected routes to limit access to the dashboard.',
      'Connected user creation, editing and deletion to Express endpoints backed by MongoDB.',
      'Managed application state and optimized data fetching in the React client.',
    ],
    stack: ['React', 'Node.js', 'MongoDB', 'Express', 'TypeScript', 'Tailwind CSS'],
  },
]

export const roles = [
  {
    company: 'Brackets (Pvt.) Ltd.',
    title: 'Full Stack Developer',
    dates: 'Mar 2026 – Aug 2026',
    detail:
      'Built Next.js applications and REST APIs with NestJS and Express. Implemented role-based access, designed PostgreSQL and MongoDB schemas, and managed migrations with Sequelize.',
  },
  {
    company: 'Appcrates',
    title: 'Frontend Developer',
    dates: 'Oct 2025 – Feb 2026',
    detail:
      'Built responsive interfaces with Next.js, TypeScript and shadcn/ui. Used Redux Toolkit and RTK Query for data fetching and caching, and implemented protected routes.',
  },
  {
    company: 'Tecnosphere',
    title: 'Frontend Developer Intern',
    dates: 'Jun 2025 – Sep 2025',
    detail:
      'Turned interface designs into reusable React components and connected them to REST APIs to display live data.',
  },
]

export const email = 'awaismahaar786@gmail.com'
