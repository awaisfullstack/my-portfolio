type Role = {
  company: string
  title: string
  dates: string
  detail: string
}

export const roles: readonly Role[] = [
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
