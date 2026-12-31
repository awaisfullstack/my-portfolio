import { DetailDialog } from './DetailDialog'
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
  {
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

export function SectionTitle({
  label,
  title,
  children,
}: {
  label: string
  title: string
  children?: ReactNode
}) {
  return (
    <div className="heading">
      <span>{label}</span>
      <h2>
        {title}
        <b className="text-brand">.</b>
      </h2>
      {children && <p>{children}</p>}
    </div>
  )
}

export function Skills({ children }: { children: ReactNode }) {
  return (
    <section id="skills" className="wrap section border-0 border-t border-solid border-line">
      <SectionTitle label="Toolkit" title="Skills">
        From responsive React interfaces to API design, authentication and database migrations.
      </SectionTitle>
      {children}
      <div className="skill-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(({ name, icon: Icon, items }, index) => (
          <article key={name} className="panel">
            <div className="icon-box">
              <Icon />
            </div>
            <h3>{name}</h3>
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
    </section>
  )
}

export function Certificates() {
  const [selected, setSelected] = useState<(typeof certificates)[number]>()

  return (
    <section id="certificates" className="wrap section border-0 border-t border-solid border-line">
      <SectionTitle label="Learning" title="Certificates">
        An apprenticeship in full stack development and training in web development, cloud and AI.
      </SectionTitle>
      <div className="grid gap-5 md:grid-cols-2">
        {certificates.map((certificate, i) => (
          <article
            key={certificate.name}
            className={'panel certificate relative ' + (i === 0 ? 'featured md:col-span-2' : '')}
          >
            <div className="icon-box">
              <Award />
            </div>
            <div>
              <p className="text-sm font-bold">{certificate.issuer}</p>
              <h3>{certificate.name}</h3>
              <p>{certificate.topic}</p>
              <button
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand after:absolute after:inset-0 after:rounded-[22px] after:content-['']"
                aria-label={'View details for ' + certificate.name}
                aria-haspopup="dialog"
                onClick={() => setSelected(certificate)}
              >
                View details <ArrowUpRight size={17} />
              </button>
            </div>
          </article>
        ))}
      </div>
      {selected && (
        <DetailDialog kind="certificate" close={() => setSelected(undefined)}>
          <div className="gallery">
            <a
              href={selected.image}
              target="_blank"
              rel="noreferrer"
              className="block text-center font-bold text-brand"
            >
              <img
                className="w-full max-h-[55dvh] object-contain drop-shadow-lg"
                src={selected.image}
                alt={selected.name + ' certificate preview'}
              />
              <span className="mt-5 inline-flex items-center gap-2 text-sm">
                Open full image <ArrowUpRight size={17} />
              </span>
            </a>
          </div>
          <article>
            <p className="eyebrow">{selected.issuer}</p>
            <h2 id="certificate-title">{selected.name}</h2>
            <p className="mb-4 font-semibold text-ink">{selected.topic}</p>
            <p>{selected.description}</p>
            <h3>Related skills</h3>
            <div className="tags mt-3 flex flex-wrap gap-2">
              {selected.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </article>
        </DetailDialog>
      )}
      <a
        className="btn primary mt-8 w-fit bg-brand text-white"
        href="/Muhammad-Awais-CV.pdf"
        target="_blank"
        rel="noreferrer"
      >
        View CV <ArrowUpRight />
      </a>
    </section>
  )
}

export function Contact({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState(false)
  return (
    <section
      id="contact"
      className="wrap section border-0 border-t border-solid border-line grid items-start gap-10 lg:grid-cols-2"
    >
      <div>
        <SectionTitle label="Contact" title="Let’s talk">
          Have a project or role in mind? Tell me what you’re building, your timeline and how I can help.
        </SectionTitle>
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
    </section>
  )
}
