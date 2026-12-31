export type Certificate = {
  name: string
  issuer: string
  topic: string
  description: string
  skills: readonly string[]
  image: string
  featured?: boolean
}

export const certificates: readonly Certificate[] = [
  {
    featured: true,
    name: 'Full Stack Development',
    issuer: 'Brackets (Pvt.) Ltd.',
    topic: 'Pakistan Software Export Board Apprenticeship Program · Batch II',
    description:
      'During my apprenticeship at Brackets, I built Next.js interfaces and REST APIs, implemented role-based access and managed database migrations.',
    skills: ['Next.js', 'NestJS', 'PostgreSQL', 'MongoDB'],
    image: '/credentials/full-stack.svg',
  },
  {
    name: 'Microsoft Azure AI Essentials Professional Certificate',
    issuer: 'Microsoft & LinkedIn',
    topic: 'Cloud & AI',
    description:
      'A professional learning path about cloud-based AI and how Azure services can bring language and vision capabilities into applications.',
    skills: ['Microsoft Azure', 'AI services', 'Cloud computing'],
    image: '/credentials/azure.svg',
  },
  {
    name: 'Artificial Intelligence (AI)',
    issuer: 'DeepLearning.AI',
    topic: 'Artificial intelligence',
    description:
      'An introduction to how AI systems learn from data, what they can do and how to identify useful applications for them.',
    skills: ['AI fundamentals', 'Machine learning', 'Data'],
    image: '/credentials/ai.svg',
  },
  {
    name: 'RESTful APIs with Node.js and Express',
    issuer: 'LinkedIn Learning',
    topic: 'Backend development',
    description:
      'Building HTTP endpoints with Express, from routing incoming requests to returning structured responses and handling errors.',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'HTTP'],
    image: '/credentials/apis.svg',
  },
  {
    name: 'Front-End Development',
    issuer: 'Coursera',
    topic: 'Web development',
    description:
      'Creating responsive web interfaces with semantic HTML, styling layouts with CSS and adding interactions with JavaScript.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Responsive design'],
    image: '/credentials/frontend.svg',
  },
]
