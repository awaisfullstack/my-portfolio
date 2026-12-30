import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Braces,
  Check,
  CodeXml,
  Copy,
  Database,
  Download,
  GraduationCap,
  Layers,
  Mail,
  Menu,
  Terminal,
  X,
} from 'lucide-react'
import {
  siGithub,
  siReact,
  siNextdotjs,
  siTypescript,
  siNodedotjs,
  siNestjs,
  siPostgresql,
  siMongodb,
  type SimpleIcon,
} from 'simple-icons'
import { projects, roles, email } from './data'
import { ProjectArt } from './ProjectArt'
import './styles.css'

const navigation = ['Home', 'Projects', 'Experience', 'About']
const tech: [SimpleIcon, string, string][] = [
  [siReact, 'React', '#09b9e9'],
  [siNextdotjs, 'Next.js', '#10121a'],
  [siTypescript, 'TypeScript', '#3178c6'],
  [siNodedotjs, 'Node.js', '#509b44'],
  [siNestjs, 'NestJS', '#ea174a'],
  [siPostgresql, 'PostgreSQL', '#346791'],
  [siMongodb, 'MongoDB', '#08aa53'],
]

function Icon({ icon, color = 'currentColor' }: { icon: SimpleIcon; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d={icon.path} />
    </svg>
  )
}

function Socials() {
  return (
    <div className="socials">
      <a href="https://github.com/awaisfullstack" target="_blank" rel="noreferrer" aria-label="GitHub">
        <Icon icon={siGithub} />
      </a>
      <a
        href="https://linkedin.com/in/muhammad-awais-b099b9291"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M4 1h16a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3Zm1 8v10h3V9zm1.5-5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM10 9v10h3v-5.3c0-2.8 3.5-3 3.5-.1V19h3v-6.3c0-4.8-5.1-4.8-6.5-2.4V9Z"
          />
        </svg>
      </a>
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const menu = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]')
    function updateActive() {
      let current = 'home'
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= innerHeight * 0.36) current = section.id
      })
      setActive(current)
    }
    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    return () => window.removeEventListener('scroll', updateActive)
  }, [])
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false)
          menu.current?.focus()
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <div
        className="wrap bar"
        onClick={(e) => {
          if ((e.target as Element).closest('a')) setOpen(false)
        }}
      >
        <a className="brand" href="#home" aria-label="Awais home">
          <img src="/mark.svg" alt="" />
          Awais<span>.</span>
        </a>
        <div className="actions">
          <Socials />
          <a className="btn dark" href="#contact">
            Let’s talk <ArrowUpRight size={18} />
          </a>
          <button
            className="toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="menu"
            ref={menu}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="menu" className={open ? 'open' : ''} aria-label="Main">
          {navigation.map((item) => (
            <a
              key={item}
              href={'#' + item.toLowerCase()}
              aria-current={active === item.toLowerCase() ? 'location' : undefined}
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Illustration() {
  return (
    <div className="illustration" aria-hidden="true">
      <svg className="orbit" viewBox="0 0 560 500" fill="none">
        <path
          d="M73 363Q49 336 26 260C-10 180 123 57 256 56S555 120 525 262Q515 310 493 338"
          stroke="#9dbbff"
          strokeWidth="1.4"
          strokeDasharray="5 7"
        />
        <g fill="#3269ff">
          <path d="M104 226q3 16 16 17-13 2-16 17-2-15-16-17 14-1 16-17M429 20q2 12 12 13-10 1-12 13-2-12-12-13 10-1 12-13" />
          <circle cx="162" cy="51" r="4" />
          <circle cx="27" cy="299" r="5" fill="#91b4ff" />
          <circle cx="522" cy="213" r="4" />
        </g>
        <path
          stroke="#759bff"
          strokeWidth="3"
          strokeLinecap="round"
          d="M505 287v16m-8-8h16M51 393v12m-6-6h12"
        />
      </svg>
      <img
        className="avatar"
        src="/developer.webp"
        width="1254"
        height="1254"
        fetchPriority="high"
        alt=""
      />
      <div className="tile react">
        <Icon icon={siReact} color="#06bdef" />
      </div>
      <div className="tile braces">
        <Braces strokeWidth={2.5} />
      </div>
      <div className="tile terminal">
        <Terminal strokeWidth={2.6} />
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section id="home">
      <div className="wrap hero">
        <div className="intro">
          <div className="availability">
            <i />
            Available for work
          </div>
          <h1>
            Muhammad
            <br />
            <span>
              Awais.
              <svg viewBox="0 0 290 22" fill="none" aria-hidden="true">
                <path
                  d="M4 18Q136 -5 285 11"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="role">
            <CodeXml strokeWidth={2.5} />
            Full Stack Developer
          </p>
          <p className="lead">
            I build fast, accessible web applications with React, Next.js, and Node.js, from the
            interface to the API.
          </p>
          <div className="buttons">
            <a className="btn primary" href="#projects">
              View projects <ArrowDown />
            </a>
            <a className="btn outline" href="/Muhammad-Awais-CV.pdf" download>
              Download CV <Download />
            </a>
          </div>
        </div>
        <Illustration />
      </div>
      <div className="wrap stack">
        <h2>Tech stack</h2>
        <ul>
          {tech.map(([icon, name, color]) => (
            <li key={name}>
              <Icon icon={icon} color={color} />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function SectionTitle({ label, title }: { label: string; title: string }) {
  return (
    <div className="heading">
      <span>{label}</span>
      <h2>
        {title}
        <b>.</b>
      </h2>
    </div>
  )
}

type Project = (typeof projects)[number]

function ProjectDialog({ project, close }: { project: Project; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const current = dialog.current!
    current.showModal()
    return () => current.close()
  }, [])
  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-title"
      onClose={close}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close()
      }}
    >
      <article>
        <button className="close" aria-label="Close project" onClick={() => dialog.current?.close()}>
          <X />
        </button>
        <p className="eyebrow">{project.subtitle}</p>
        <h2 id="project-title">{project.name}</h2>
        <p>{project.summary}</p>
        <h3>What I built</h3>
        <ul>
          {project.highlights.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <div className="tags">
          {project.stack.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </article>
    </dialog>
  )
}

function Projects() {
  const [selected, setSelected] = useState<Project>()
  return (
    <section className="wrap section" id="projects">
      <SectionTitle label="Portfolio" title="Selected projects" />
      <div className="cards">
        {projects.map((project) => (
          <button
            key={project.id}
            className="card"
            onClick={() => setSelected(project)}
            aria-haspopup="dialog"
          >
            <ProjectArt id={project.id} />
            <span className="card-title">
              {project.name} <ArrowUpRight />
            </span>
            <span className="subtitle">{project.subtitle}</span>
            <span className="tags">
              {project.stack.slice(0, 3).map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </span>
          </button>
        ))}
      </div>
      {selected && <ProjectDialog project={selected} close={() => setSelected(undefined)} />}
    </section>
  )
}

function Background() {
  return (
    <>
      <section id="experience" className="wrap section split">
        <SectionTitle label="Career" title="Experience" />
        <div className="roles">
          {roles.map((role) => (
            <article key={role.company}>
              <div className="position">
                <h3>{role.title}</h3>
                <span>{role.dates}</span>
              </div>
              <strong>{role.company}</strong>
              <p>{role.detail}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="about" className="wrap section split">
        <div>
          <SectionTitle label="Background" title="About me" />
          <p>
            I’m Awais, a full stack developer. I started out turning design files into React components.
            Today I also build the APIs, permissions and database models behind those screens.
          </p>
          <p>
            On WorkSync, I connected both sides of a search feature. The interface waits for a pause in
            typing before sending a request, and the API returns a filtered page of results.
          </p>
        </div>
        <div className="skills">
          <div>
            <Layers />
            <h3>Frontend</h3>
            <p>
              React, Next.js, TypeScript, JavaScript, Tailwind CSS, Redux Toolkit, RTK Query, shadcn/ui
            </p>
          </div>
          <div>
            <Database />
            <h3>Backend &amp; data</h3>
            <p>Node.js, NestJS, Express, REST APIs, JWT, PostgreSQL, MongoDB, Sequelize</p>
          </div>
          <div>
            <GraduationCap />
            <h3>BS in Information Technology</h3>
            <p>University of the Punjab, Lahore · 2021–2025</p>
          </div>
        </div>
      </section>
    </>
  )
}

function Contact() {
  const [message, setMessage] = useState('')
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(''), 3000)
    return () => clearTimeout(timer)
  }, [message])
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setMessage('Email copied')
    } catch {
      setMessage('Select the email address to copy it manually.')
    }
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>
          Let’s talk<span>.</span>
        </h2>
        <p>Have a project or role in mind? Get in touch.</p>
        <div className="buttons">
          <a href={'mailto:' + email}>
            <Mail />
            {email}
          </a>
          <button aria-label="Copy email" onClick={copy}>
            {message === 'Email copied' ? <Check /> : <Copy />}
          </button>
        </div>
        <div className="feedback" role="status">
          {message}
        </div>
        <div className="bottom">
          <small>© {new Date().getFullYear()} Muhammad Awais</small>
          <Socials />
          <a href="#home" aria-label="Back to top">
            <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Background />
      </main>
      <Contact />
    </>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
