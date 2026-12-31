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
  Download,
  GraduationCap,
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
import { Contact, Skills, Certificates } from './Pages'
import { ProjectArt, Gallery, SampleDemo } from './ProjectArt'
import './styles.css'

const page = location.pathname.split('/')[1]
const navigation = ['Home', 'Projects', 'Experience', 'About', 'Skills', 'Certificates', 'Contact']
function destination(item: string) {
  const key = item.toLowerCase()
  return ['skills', 'certificates', 'contact'].includes(key) ? '/' + key + '/' : '/#' + key
}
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
    <div className="socials flex items-center gap-[18px]">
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
    if (['skills', 'certificates', 'contact'].includes(page)) {
      setActive(page)
      return
    }
    if (location.hash)
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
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
      className="sticky top-0 z-5 border-0 border-b border-solid border-line bg-white/94 backdrop-blur-[18px]"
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
        className="wrap relative flex h-(--bar) items-center justify-between"
        onClick={(e) => {
          if ((e.target as Element).closest('a')) setOpen(false)
        }}
      >
        <a
          className="brand flex items-center text-[26px] font-extrabold tracking-[-.06em]"
          href="/#home"
          aria-label="Awais home"
        >
          <img src="/mark.svg" alt="" />
          Awais<span>.</span>
        </a>
        <div className="actions order-1 flex items-center gap-[27px]">
          <Socials />
          <a className="btn dark" href="/contact/">
            Let’s talk <ArrowUpRight size={18} />
          </a>
          <button
            className="hidden max-[901px]:block max-[901px]:p-2 max-[901px]:-mr-2"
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
              href={destination(item)}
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
    <div className="illustration relative aspect-[560/500] w-full" aria-hidden="true">
      <svg className="orbit absolute size-full" viewBox="0 0 560 500" fill="none">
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
        className="avatar absolute bottom-[3%] left-[14%] h-auto w-[77%]"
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
      <div className="wrap hero grid grid-cols-2 items-center">
        <div className="intro">
          <div className="availability flex w-fit items-center gap-2.5 rounded-full border border-solid border-[#c8efdc] bg-[#f2fcf7] px-3.5 py-[7px] text-[13px] font-[650] text-[#146442]">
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
          <p className="role flex items-center gap-3 font-bold tracking-[-.042em]">
            <CodeXml strokeWidth={2.5} />
            Full Stack Developer
          </p>
          <p className="lead">
            I build fast, accessible web applications with React, Next.js, and Node.js, from the
            interface to the API.
          </p>
          <div className="buttons mt-[30px] flex items-center gap-[15px]">
            <a
              className="btn primary bg-brand text-white shadow-[0_6px_16px_#215cff25]"
              href="#projects"
            >
              View projects <ArrowDown />
            </a>
            <a className="btn secondary" href="/Muhammad-Awais-CV.pdf" download>
              Download CV <Download />
            </a>
          </div>
        </div>
        <Illustration />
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
      className="w-[92%] max-w-[1160px] max-h-[88dvh] rounded-[22px] border-none p-0 text-inherit"
      ref={dialog}
      aria-labelledby="project-title"
      onClose={close}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close()
      }}
    >
      <div className="modal-layout">
        <button
          className="absolute z-10 right-4 top-4 rounded-full bg-[#eef3fa] p-2 hover:bg-[#dde8ff]"
          aria-label="Close project"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <Gallery project={project} />
        <article>
          <p className="eyebrow">
            {project.sample ? 'Sample · ' : ''}
            {project.subtitle}
          </p>
          <h2 id="project-title">{project.name}</h2>
          <p>{project.summary}</p>
          <h3>{project.sample ? 'Planned features' : 'What I built'}</h3>
          <ul>
            {project.highlights.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <h3>Technologies</h3>
          <div className="tags mt-[18px] flex flex-wrap gap-[7px]">
            {project.stack.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <a
            href={project.url || '/?demo=' + encodeURIComponent(project.id)}
            target="_blank"
            rel="noreferrer"
            className="btn primary mt-6 w-fit bg-brand text-white"
          >
            {project.url ? 'Visit project' : 'Open sample demo'}
            <ArrowUpRight />
          </a>
        </article>
      </div>
    </dialog>
  )
}

function Projects() {
  const [selected, setSelected] = useState<Project>()
  return (
    <section className="wrap section" id="projects">
      <SectionTitle label="Portfolio" title="Selected projects" />
      <div className="grid grid-cols-1 gap-x-[2.4%] gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <button
            key={project.id}
            className="card min-w-0 text-left max-[1001px]:flex max-[1001px]:flex-col"
            onClick={() => setSelected(project)}
            aria-haspopup="dialog"
          >
            <ProjectArt project={project} />
            <span className="card-title flex items-center justify-between gap-2">
              {project.name}{' '}
              {project.sample && (
                <small className="mr-auto rounded-md bg-[#eef3fa] px-2 py-1 text-[11px] font-bold tracking-normal text-muted">
                  Sample
                </small>
              )}{' '}
              <ArrowUpRight />
            </span>
            <span className="subtitle">{project.subtitle}</span>
            <span className="tags mt-[18px] flex flex-wrap gap-[7px]">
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
      <section
        id="experience"
        className="wrap section split grid grid-cols-[35%_1fr] gap-[5%] border-0 border-t border-solid border-line"
      >
        <SectionTitle label="Career" title="Experience" />
        <div className="roles">
          {roles.map((role) => (
            <article key={role.company}>
              <div className="position flex items-center justify-between gap-2">
                <h3>{role.title}</h3>
                <span>{role.dates}</span>
              </div>
              <strong>{role.company}</strong>
              <p>{role.detail}</p>
            </article>
          ))}
        </div>
      </section>
      <section
        id="about"
        className="wrap section split grid grid-cols-[35%_1fr] gap-[5%] border-0 border-t border-solid border-line"
      >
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
        <div className="education self-center rounded-3xl bg-[#f5f8ff] p-[34px]">
          <div>
            <GraduationCap />
            <h3>BS in Information Technology</h3>
            <p>University of the Punjab, Lahore · 2021–2025</p>
            <a
              href="/certificates/"
              className="mt-4 inline-flex items-center gap-2 font-bold text-brand"
            >
              View certificates <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

function Email() {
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
    <div className="email">
      <div className="buttons mt-[30px] flex items-center gap-[15px]">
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
    </div>
  )
}

function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="wrap">
        {page !== 'contact' && (
          <div className="flex flex-wrap items-center justify-between gap-4 py-10">
            <h2>
              Let’s talk<span>.</span>
            </h2>
            <a className="btn bg-brand text-white" href="/contact/">
              Get in touch <ArrowUpRight />
            </a>
          </div>
        )}
        <div className="bottom flex items-center gap-[26px] border-0 border-t border-solid border-[#ffffff26] py-[25px]">
          <small>© {new Date().getFullYear()} Muhammad Awais</small>
          <Socials />
          <a href="#root" aria-label="Back to top">
            <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  )
}

function App() {
  const demoId = new URLSearchParams(location.search).get('demo')
  const demo = projects.find((project) => project.id === demoId)
  if (!page && demo) return <SampleDemo project={demo} />
  return (
    <>
      <Header />
      <main>
        {page === 'skills' ? (
          <Skills>
            <div className="stack flex min-h-[108px] items-center gap-[3.3%] border-0 border-y border-solid border-line">
              <h2>Tech stack</h2>
              <ul className="flex flex-1 list-none items-center justify-between p-0">
                {tech.map(([icon, name, color]) => (
                  <li key={name} className="flex items-center">
                    <Icon icon={icon} color={color} />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </Skills>
        ) : page === 'certificates' ? (
          <Certificates />
        ) : page === 'contact' ? (
          <Contact>
            <Email />
          </Contact>
        ) : (
          <>
            <Hero />
            <Projects />
            <Background />
          </>
        )}
      </main>
      <Footer />
    </>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
