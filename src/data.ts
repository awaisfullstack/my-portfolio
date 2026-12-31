export type Project = {
  id: string
  name: string
  subtitle: string
  summary: string
  highlights: string[]
  stack: string[]
  sample?: boolean
  url?: string
  images: string[]
  video: string
}

function preview(id: string) {
  return {
    images: [`/projects/${id}-0.png`, `/projects/${id}-1.png`],
    video: `/projects/${id}.mp4`,
  }
}

export const projects: Project[] = [
  {
    id: 'worksync',
    ...preview('worksync'),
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
    ...preview('caisro'),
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
    ...preview('dashboard'),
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
  {
    id: 'scribe',
    ...preview('scribe'),
    sample: true,
    name: 'Scribe AI',
    subtitle: 'AI research assistant',
    summary: 'A research workspace that turns long documents into searchable notes with citations.',
    highlights: [
      'Index uploaded documents by topic.',
      'Ask questions and follow citations to the source.',
      'Export selected answers as a research brief.',
    ],
    stack: ['Python', 'Next.js', 'GenAI', 'FastAPI', 'PostgreSQL'],
  },
  {
    id: 'relay',
    ...preview('relay'),
    sample: true,
    name: 'Relay',
    subtitle: 'Workflow automation',
    summary:
      'An automation builder for small shops that connects order events to invoices and stock updates.',
    highlights: [
      'Connect webhook triggers to reusable actions.',
      'Schedule recurring jobs and retry failed steps.',
      'Inspect each run in an activity log.',
    ],
    stack: ['Node.js', 'React', 'Redis', 'TypeScript', 'PostgreSQL'],
  },
  {
    id: 'atlas',
    ...preview('atlas'),
    sample: true,
    name: 'Atlas Cloud',
    subtitle: 'Cloud deployment monitor',
    summary: 'A single view of service health and deployment history across cloud environments.',
    highlights: [
      'Group services by environment.',
      'Track uptime and response times.',
      'Compare releases and flag failed deployments.',
    ],
    stack: ['Azure', 'Next.js', 'Python', 'Docker', 'FastAPI'],
  },
  {
    id: 'ledger',
    ...preview('ledger'),
    sample: true,
    name: 'Ledgerly',
    subtitle: 'Personal finance tracker',
    summary: 'A budgeting app for freelancers managing irregular income, recurring costs and savings.',
    highlights: [
      'Categorize transactions from CSV imports.',
      'Compare monthly income and expenses.',
      'Track progress toward savings goals.',
    ],
    stack: ['React', 'NestJS', 'PostgreSQL', 'Sequelize', 'TypeScript'],
  },
  {
    id: 'studio',
    ...preview('studio'),
    sample: true,
    name: 'Forma',
    subtitle: 'Furniture storefront',
    summary: 'A furniture catalog and order manager for an independent design studio.',
    highlights: [
      'Filter pieces by material and collection.',
      'Save favorite designs and manage a cart.',
      'Follow orders from checkout to delivery.',
    ],
    stack: ['Next.js', 'Tailwind CSS', 'Stripe', 'MongoDB', 'Node.js'],
  },
  {
    id: 'pulse',
    ...preview('pulse'),
    sample: true,
    name: 'PulseDesk',
    subtitle: 'Customer support inbox',
    summary:
      'A collaborative inbox where support teams can assign requests and follow up with customers.',
    highlights: [
      'Route new tickets by category.',
      'Keep internal notes separate from replies.',
      'Measure response time and open ticket volume.',
    ],
    stack: ['TypeScript', 'Express', 'React', 'MongoDB', 'Socket.IO'],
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
