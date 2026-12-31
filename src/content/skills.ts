import {
  type LucideIcon,
  BrainCircuit,
  Cloud,
  CodeXml,
  Database,
  GitBranch,
  Layers,
  Server,
  Workflow,
} from 'lucide-react'
import {
  siReact,
  siNextdotjs,
  siTypescript,
  siNodedotjs,
  siNestjs,
  siPostgresql,
  siMongodb,
  type SimpleIcon,
} from 'simple-icons'

type SkillGroup = {
  name: string
  icon: LucideIcon
  items: readonly string[]
  exploring?: boolean
}

export const tech: readonly [icon: SimpleIcon, name: string, color: string][] = [
  [siReact, 'React', '#09b9e9'],
  [siNextdotjs, 'Next.js', 'currentColor'],
  [siTypescript, 'TypeScript', '#3178c6'],
  [siNodedotjs, 'Node.js', '#509b44'],
  [siNestjs, 'NestJS', '#ea174a'],
  [siPostgresql, 'PostgreSQL', '#346791'],
  [siMongodb, 'MongoDB', '#08aa53'],
]

export const skills: readonly SkillGroup[] = [
  {
    name: 'Languages',
    icon: CodeXml,
    items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'SQL'],
  },
  {
    name: 'Frontend',
    icon: Layers,
    items: [
      'React.js',
      'Next.js',
      'Tailwind CSS',
      'Redux Toolkit',
      'RTK Query',
      'shadcn/ui',
      'Responsive design',
    ],
  },
  {
    name: 'Backend',
    icon: Server,
    items: [
      'Node.js',
      'Express.js',
      'NestJS',
      'REST APIs',
      'MERN stack',
      'API documentation',
      'Validation',
      'Error handling',
    ],
  },
  {
    name: 'Databases',
    icon: Database,
    items: ['MongoDB', 'PostgreSQL', 'Sequelize', 'Schema design', 'Migrations', 'Seeders'],
  },
  {
    name: 'Access control',
    icon: GitBranch,
    items: ['JWT', 'Authentication', 'Role-based access control', 'Protected routes'],
  },
  {
    name: 'Tools & techniques',
    icon: Workflow,
    items: ['Git', 'GitHub', 'Figma', 'Pagination', 'Debouncing', 'Filtering', 'Sorting', 'Caching'],
  },
  {
    name: 'AI & generative AI',
    exploring: true,
    icon: BrainCircuit,
    items: ['AI fundamentals', 'GenAI', 'Prompt engineering', 'Language models'],
  },
  {
    name: 'Python & automation',
    exploring: true,
    icon: Workflow,
    items: ['Python', 'Scripting', 'Workflow automation', 'Webhooks'],
  },
  {
    name: 'Cloud',
    exploring: true,
    icon: Cloud,
    items: ['Cloud computing', 'Microsoft Azure', 'Azure AI', 'Cloud deployment'],
  },
]
