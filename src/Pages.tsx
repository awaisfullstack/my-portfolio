import { useState, type ReactNode } from 'react'
import {
  ArrowUpRight,
  Award,
  BrainCircuit,
  Cloud,
  CodeXml,
  Database,
  GitBranch,
  Layers,
  Mail,
  Server,
  Workflow,
} from 'lucide-react'
import { email } from './data'

const skills = [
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
    icon: BrainCircuit,
    items: ['AI fundamentals', 'GenAI', 'Prompt engineering', 'Language models'],
  },
  {
    name: 'Python & automation',
    icon: Workflow,
    items: ['Python', 'Scripting', 'Workflow automation', 'Webhooks'],
  },
  {
    name: 'Cloud',
    icon: Cloud,
    items: ['Cloud computing', 'Microsoft Azure', 'Azure AI', 'Cloud deployment'],
  },
]
const certificates = [
  [
    'Full Stack Development',
    'Brackets (Pvt.) Ltd.',
    'Pakistan Software Export Board Apprenticeship Program · Batch II',
  ],
  ['Microsoft Azure AI Essentials Professional Certificate', 'Microsoft & LinkedIn', 'Cloud & AI'],
  ['Artificial Intelligence (AI)', 'DeepLearning.AI', 'Artificial intelligence'],
  ['RESTful APIs with Node.js and Express', 'LinkedIn Learning', 'Backend development'],
  ['Front-End Development', 'Coursera', 'Web development'],
]

function PageHeading({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <div className="heading">
      <span>{label}</span>
      <h1>
        {title}
        <b className="text-brand">.</b>
      </h1>
      <p>{children}</p>
    </div>
  )
}

export function Skills({ children }: { children: ReactNode }) {
  return (
    <div className="wrap subpage">
      <PageHeading label="Toolkit" title="Skills">
        From responsive React interfaces to API design, authentication and database migrations.
      </PageHeading>
      {children}
      <div className="skill-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(({ name, icon: Icon, items }, index) => (
          <article key={name} className="panel">
            <div className="icon-box">
              <Icon />
            </div>
            <h2>{name}</h2>
            {index >= 6 && <p className="text-sm font-semibold text-brand">Exploring</p>}
            <ul className="tags mt-4 flex list-none flex-wrap gap-2 p-0">
              {items.map((item) => (
                <li key={item}>
                  <span className="inline-block">{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  )
}

export function Certificates() {
  return (
    <div className="wrap subpage">
      <PageHeading label="Learning" title="Certificates">
        An apprenticeship in full stack development and training in web development, cloud and AI.
      </PageHeading>
      <div className="grid gap-5 md:grid-cols-2">
        {certificates.map(([name, issuer, topic], i) => (
          <article
            key={name}
            className={'panel certificate ' + (i === 0 ? 'featured md:col-span-2' : '')}
          >
            <div className="icon-box">
              <Award />
            </div>
            <div>
              <p className="text-sm font-bold">{issuer}</p>
              <h2>{name}</h2>
              <p>{topic}</p>
            </div>
          </article>
        ))}
      </div>
      <a
        className="btn primary mt-8 w-fit bg-brand text-white"
        href="/Muhammad-Awais-CV.pdf"
        target="_blank"
        rel="noreferrer"
      >
        View CV <ArrowUpRight />
      </a>
    </div>
  )
}

export function Contact({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState(false)
  return (
    <div className="wrap subpage grid items-start gap-10 lg:grid-cols-2">
      <div>
        <PageHeading label="Contact" title="Let’s talk">
          Have a project or role in mind? Tell me what you’re building, your timeline and how I can help.
        </PageHeading>
        {children}
        <div className="mt-6 flex gap-5 font-semibold text-brand">
          <a href="https://github.com/awaisfullstack" className="flex items-center gap-1">
            GitHub <ArrowUpRight size={17} />
          </a>
          <a href="https://linkedin.com/in/muhammad-awais-b099b9291" className="flex items-center gap-1">
            LinkedIn <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
      <form
        className="panel grid gap-5"
        onChange={() => setDraft(false)}
        onSubmit={(e) => {
          e.preventDefault()
          const data = new FormData(e.currentTarget)
          const body = String(data.get('message')) + '\n\n' + data.get('name') + '\n' + data.get('email')
          const url =
            'mailto:' +
            email +
            '?subject=' +
            encodeURIComponent('Portfolio inquiry from ' + data.get('name')) +
            '&body=' +
            encodeURIComponent(body)
          setDraft(true)
          location.href = url
        }}
      >
        <label>
          Your name
          <input required pattern=".*\S.*" name="name" autoComplete="name" maxLength={80} />
        </label>
        <label>
          Email address
          <input required type="email" name="email" autoComplete="email" />
        </label>
        <label>
          Message
          <textarea
            required
            name="message"
            rows={5}
            maxLength={1200}
            placeholder="Tell me about your project or opportunity…"
          />
        </label>
        <button className="btn primary bg-brand text-white">
          <Mail />
          Open email draft
        </button>
        <p className="text-sm">
          {draft
            ? 'If your mail app didn’t open, copy the message above and email me directly.'
            : 'Your email app will open so you can review and send the message.'}
        </p>
      </form>
    </div>
  )
}
