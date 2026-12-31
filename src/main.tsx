import { wrap, section, primary, secondary, headerAction, eyebrow, tag } from './ui'
import { DetailDialog } from './DetailDialog'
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
import { Contact, Skills, Certificates, SectionTitle } from './Sections'
import { ProjectArt, Gallery, SampleDemo } from './ProjectArt'
import './styles.css'

const navigation = ['Home', 'Projects', 'Experience', 'About', 'Skills', 'Certificates', 'Contact']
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

function Socials({ footer = false }: { footer?: boolean }) {
  return (
    <div
      className={
        'flex items-center gap-[18px] [&_a]:py-[5px] [&_a:hover]:-translate-y-[3px] [&_svg]:size-[22px] ' +
        (footer
          ? 'max-[741px]:gap-[13px] max-[741px]:[&_svg]:w-[19px] [&_a:hover]:text-[#83aeff]'
          : 'max-[1151px]:hidden [&_a:hover]:text-brand')
      }
    >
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
    if (location.hash)
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    const sections = document.querySelectorAll('main section[id]')
    function updateActive() {
      let current = 'home'
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= innerHeight * 0.36) current = section.id
      })
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
      setActive(atBottom ? 'contact' : current)
    }
    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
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
        className={wrap + ' relative flex h-(--bar) items-center justify-between'}
        onClick={(e) => {
          if ((e.target as Element).closest('a')) setOpen(false)
        }}
      >
        <a
          className="brand max-[741px]:text-[22px] flex items-center text-[26px] font-extrabold tracking-[-.06em]"
          href="#home"
          aria-label="Awais home"
        >
          <img className="mr-[9px] w-[39px] max-[741px]:mr-1.5 max-[741px]:w-8" src="/mark.svg" alt="" />
          Awais<span className="text-brand">.</span>
        </a>
        <div className="max-[1161px]:gap-[18px] max-[741px]:gap-3 order-1 flex items-center gap-[27px]">
          <Socials />
          <a className={headerAction} href="#contact">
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
        <nav
          id="menu"
          className={
            'ml-[1%] flex items-center gap-[clamp(14px,1.65vw,28px)] text-[15px] font-semibold ' +
            'min-[901px]:max-[1151px]:text-[14px] max-[901px]:absolute max-[901px]:right-0 ' +
            'max-[901px]:top-full max-[901px]:flex-col max-[901px]:items-start max-[901px]:gap-1 ' +
            'max-[901px]:rounded-2xl max-[901px]:bg-white max-[901px]:px-8 max-[901px]:py-5 ' +
            'max-[901px]:shadow-[0_12px_30px_#172d501e] max-[741px]:-inset-x-[6%] max-[741px]:ml-0 ' +
            'max-[741px]:gap-1.5 max-[741px]:rounded-t-none max-[741px]:px-[6%] max-[741px]:pt-3.5 ' +
            'max-[741px]:pb-[26px] max-[741px]:shadow-[0_14px_22px_#121f3817] ' +
            (open ? '' : 'max-[901px]:hidden')
          }
          aria-label="Main"
        >
          {navigation.map((item) => (
            <a
              key={item}
              className="relative py-3 text-[#425069] hover:text-brand aria-[current]:text-brand
                after:absolute after:inset-x-[20%] after:bottom-0.5 after:h-0.5 after:rounded-md
                after:bg-brand after:scale-x-0 after:transition-transform after:duration-250
                aria-[current]:after:scale-x-100"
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

const tile =
  'absolute grid place-items-center rounded-[26%] aspect-square animate-float [&_svg]:size-[66%] ' +
  'shadow-[inset_0_0_0_2px_#ffffff42,0_5px_1px_var(--edge),0_16px_25px_#26488326] ' +
  'max-[741px]:shadow-[inset_0_0_0_1px_#ffffff42,0_3px_1px_var(--edge),0_9px_19px_#26488322]'
function Illustration() {
  return (
    <div
      className="animate-enter [animation-duration:.85s] short:max-w-[570px] short:justify-self-end
        max-[741px]:mt-[34px] max-[741px]:w-[min(98%,390px)] relative aspect-[560/500] w-full"
      aria-hidden="true"
    >
      <svg
        className="[&>path:first-child]:animate-orbit absolute size-full"
        viewBox="0 0 560 500"
        fill="none"
      >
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
      <div
        className={
          tile +
          ' react w-[15%] left-[5%] top-[18%] -rotate-[13deg] [--edge:#dbe4f6] bg-[linear-gradient(150deg,white_50%,#eff6ff)]'
        }
      >
        <Icon icon={siReact} color="#06bdef" />
      </div>
      <div
        className={
          tile +
          ' w-[13%] right-[5%] top-[14%] rotate-[13deg] text-white [--edge:#1440bc] bg-[linear-gradient(145deg,#6198ff,#134dff_75%)] [animation-delay:-1.6s]'
        }
      >
        <Braces strokeWidth={2.5} />
      </div>
      <div
        className={
          tile +
          ' w-[13%] right-0 bottom-[22%] rotate-[10deg] text-white [--edge:#050f21] bg-[linear-gradient(145deg,#424e66,#101624)] [animation-delay:-3.3s]'
        }
      >
        <Terminal strokeWidth={2.6} />
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10
          bg-[radial-gradient(ellipse_44%_65%_at_76%_47%,#dae8ff_0%,#eff5ff_54%,transparent_100%)]
          max-[741px]:bg-[radial-gradient(ellipse_70%_31%_at_50%_75%,#d4e6ff,transparent)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10
          bg-[linear-gradient(#93b2ea33_1px,transparent_1px),linear-gradient(90deg,#93b2ea33_1px,transparent_1px)]
          bg-size-[50px_50px]
          [mask-image:radial-gradient(ellipse_33%_68%_at_74%_51%,transparent_43%,#0009_69%,transparent)]
          max-[741px]:bg-size-[34px_34px]
          max-[741px]:[mask-image:radial-gradient(ellipse_70%_28%_at_50%_75%,transparent_37%,#0009_70%,transparent)]"
      />
      <div
        className={
          wrap +
          ' grid grid-cols-2 items-center pt-[clamp(62px,5.6vw,94px)] pb-[clamp(64px,5.8vw,98px)] ' +
          'short:py-[42px] max-[741px]:flex max-[741px]:flex-col max-[741px]:pt-[46px] ' +
          'max-[741px]:pb-8 max-[741px]:text-center'
        }
      >
        <div className="max-[741px]:w-full">
          <div className="animate-enter max-[741px]:mx-auto max-[741px]:text-[12px] max-[741px]:px-3 max-[741px]:py-1.5 flex w-fit items-center gap-2.5 rounded-full border border-solid border-[#c8efdc] bg-[#f2fcf7] px-3.5 py-[7px] text-[13px] font-[650] text-[#146442]">
            <i className="size-2 rounded-full bg-[#16bd74] shadow-[0_0_0_4px_#16bd741b] animate-status" />
            Available for work
          </div>
          <h1 className="mt-[22px] mb-9 -ml-[.045em] text-[clamp(64px,7.15vw,100px)] font-extrabold leading-[1.035] tracking-[-.073em] animate-enter [animation-delay:70ms] max-[821px]:text-[7.65vw] max-[741px]:text-[min(14.7vw,80px)] max-[741px]:mt-[18px] max-[741px]:mb-[25px] max-[741px]:ml-0 max-[741px]:leading-[1.06]">
            Muhammad
            <br />
            <span className="relative inline-block text-brand">
              Awais.
              <svg
                className="absolute w-[101%] left-[1%] top-full overflow-visible"
                viewBox="0 0 290 22"
                fill="none"
                aria-hidden="true"
              >
                <path
                  className="animate-draw [stroke-dasharray:300]"
                  d="M4 18Q136 -5 285 11"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="animate-enter [animation-delay:.12s] text-ink text-[clamp(23px,2.05vw,30px)] leading-[1.4] max-[821px]:text-[21px] max-[741px]:text-[clamp(20px,5.35vw,25px)] max-[741px]:justify-center max-[741px]:gap-2 flex items-center gap-3 font-bold tracking-[-.042em]">
            <CodeXml className="text-brand size-[1.1em]" strokeWidth={2.5} />
            Full Stack Developer
          </p>
          <p className="animate-enter [animation-delay:.17s] text-[clamp(16px,1.28vw,19px)] max-w-[27em] mt-3.5 leading-[1.7] font-[450] max-[1161px]:max-w-[95%] max-[821px]:text-[15px] max-[741px]:mt-3 max-[741px]:mx-auto max-[741px]:max-w-[25em] max-[741px]:text-balance max-[741px]:leading-[1.65]">
            I build fast, accessible web applications with React, Next.js, and Node.js, from the
            interface to the API.
          </p>
          <div className="animate-enter [animation-delay:.22s] max-[1001px]:gap-2.5 max-[741px]:justify-center max-[741px]:mt-6 max-[371px]:gap-2 mt-[30px] flex items-center gap-[15px]">
            <a className={primary + ' shadow-[0_6px_16px_#215cff25]'} href="#projects">
              View projects <ArrowDown />
            </a>
            <a className={secondary} href="/Muhammad-Awais-CV.pdf" download>
              Download CV <Download />
            </a>
          </div>
        </div>
        <Illustration />
      </div>
    </section>
  )
}

type Project = (typeof projects)[number]

function ProjectDialog({ project, close }: { project: Project; close: () => void }) {
  return (
    <DetailDialog kind="project" close={close}>
      <Gallery project={project} />
      <article>
        <p className={eyebrow}>
          {project.sample ? 'Sample · ' : ''}
          {project.subtitle}
        </p>
        <h2 id="project-title" className="text-[36px]">
          {project.name}
        </h2>
        <p>{project.summary}</p>
        <h3>{project.sample ? 'Planned features' : 'What I built'}</h3>
        <ul className="list-disc pl-5 marker:text-brand">
          {project.highlights.map((line) => (
            <li className="pb-[7px] pl-[3px]" key={line}>
              {line}
            </li>
          ))}
        </ul>
        <h3>Technologies</h3>
        <div className="mt-[18px] flex flex-wrap gap-[7px]">
          {project.stack.map((item) => (
            <span className={tag} key={item}>
              {item}
            </span>
          ))}
        </div>
        <a
          href={project.url || '/?demo=' + encodeURIComponent(project.id)}
          target="_blank"
          rel="noreferrer"
          className={primary + ' mt-6 w-fit'}
        >
          {project.url ? 'Visit project' : 'Open sample demo'}
          <ArrowUpRight />
        </a>
      </article>
    </DetailDialog>
  )
}

function Projects() {
  const [selected, setSelected] = useState<Project>()
  return (
    <section className={section + ' pt-[clamp(50px,5vw,78px)]!'} id="projects">
      <SectionTitle label="Portfolio" title="Selected projects" />
      <div className="grid grid-cols-1 gap-x-[2.4%] gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <button
            key={project.id}
            className="card group reveal flex flex-col min-w-0 text-left"
            onClick={() => setSelected(project)}
            aria-haspopup="dialog"
          >
            <ProjectArt project={project} />
            <span className="mt-[23px] mb-[7px] w-full text-[clamp(20px,1.7vw,26px)] font-[750] tracking-[-.04em] group-hover:text-brand max-[1001px]:text-[19px] max-[821px]:text-[24px] flex items-center justify-between gap-2">
              {project.name}{' '}
              {project.sample && (
                <small className="mr-auto rounded-md bg-[#eef3fa] px-2 py-1 text-[11px] font-bold tracking-normal text-muted">
                  Sample
                </small>
              )}{' '}
              <ArrowUpRight className="w-[22px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
            <span className="text-muted font-medium text-[15px] max-[1001px]:text-[14px] max-[1001px]:leading-normal max-[1001px]:mb-3.5">
              {project.subtitle}
            </span>
            <span className="mt-auto pt-4 flex flex-wrap gap-[7px]">
              {project.stack.slice(0, 3).map((item) => (
                <span
                  className={tag + ' min-[821px]:max-[1161px]:text-[11px] max-[1161px]:px-2'}
                  key={item}
                >
                  {item}
                </span>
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
        className={
          section +
          ' grid grid-cols-[35%_1fr] gap-[5%] max-[1161px]:grid-cols-[30%_1fr] max-[1001px]:grid-cols-1 max-[1001px]:gap-0 max-[741px]:[&_p]:text-[15px]'
        }
      >
        <SectionTitle label="Career" title="Experience" />
        <div className="max-[1001px]:pl-1.5">
          {roles.map((role) => (
            <article
              key={role.company}
              className="reveal relative pb-10 pl-8 border-l border-[#cfdbf0] last:pb-0 last:border-0
                before:absolute before:top-[9px] before:-left-1.5 before:size-[11px]
                before:rounded-full before:bg-brand before:ring-[6px] before:ring-[#e8efff]
                max-[741px]:pl-[22px]"
            >
              <div className="max-[741px]:flex-col-reverse max-[741px]:items-start flex items-center justify-between gap-2">
                <h3 className="text-[clamp(20px,1.65vw,25px)]">{role.title}</h3>
                <span className="text-[14px] text-muted font-semibold max-[741px]:text-[13px]">
                  {role.dates}
                </span>
              </div>
              <strong className="inline-block mt-1.5 mb-3 text-brand">{role.company}</strong>
              <p>{role.detail}</p>
            </article>
          ))}
        </div>
      </section>
      <section
        id="about"
        className={
          section +
          ' grid grid-cols-2 gap-[10%] max-[1001px]:grid-cols-1 max-[1001px]:gap-0 max-[741px]:[&_p]:text-[15px]'
        }
      >
        <div>
          <SectionTitle label="Background" title="About me" />
          <p>
            I’m Awais, a full stack developer. I started out turning design files into React components.
            Today I also build the APIs, permissions and database models behind those screens.
          </p>
          <p className="mt-3.5">
            On WorkSync, I connected both sides of a search feature. The interface waits for a pause in
            typing before sending a request, and the API returns a filtered page of results.
          </p>
        </div>
        <div className="reveal max-[1001px]:mt-[26px] max-[741px]:py-6 max-[741px]:px-[18px] self-center rounded-3xl bg-[#f5f8ff] p-[34px]">
          <div className="relative pl-10 max-[741px]:pl-8">
            <GraduationCap className="absolute top-px left-0 text-brand max-[741px]:size-5" />
            <h3 className="text-[18px] mb-1">BS in Information Technology</h3>
            <p className="text-[15px]">University of the Punjab, Lahore · 2021–2025</p>
            <a href="#certificates" className="mt-4 inline-flex items-center gap-2 font-bold text-brand">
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
    <div className="[&_svg]:w-[19px]">
      <div className="max-[1001px]:gap-2.5 max-[741px]:justify-center max-[541px]:justify-start max-[541px]:gap-1.5 flex items-center gap-[15px]">
        <a
          className="flex items-center gap-2 font-semibold max-[541px]:text-[14px]"
          href={'mailto:' + email}
        >
          <Mail />
          {email}
        </a>
        <button
          className="grid size-10 place-items-center rounded-full bg-[#eff4ff] text-brand"
          aria-label="Copy email"
          onClick={copy}
        >
          {message === 'Email copied' ? <Check /> : <Copy />}
        </button>
      </div>
      <div className="my-1.5 text-muted text-[14px]" role="status">
        {message}
      </div>
    </div>
  )
}

function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className={wrap}>
        <div className="max-[741px]:gap-3.5 max-[371px]:gap-2.5 flex items-center gap-[26px] border-0 border-t border-solid border-[#ffffff26] py-[25px]">
          <small className="mr-auto text-[#c7d3ef] text-[13.333px] max-[741px]:text-[11px]">
            © {new Date().getFullYear()} Muhammad Awais
          </small>
          <Socials footer />
          <a
            className="flex items-center hover:text-[#83aeff] max-[741px]:[&_svg]:w-[19px]"
            href="#home"
            aria-label="Back to top"
          >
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
  if (demo) return <SampleDemo project={demo} />
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Background />
        <Skills>
          <div className="mb-[42px] short:min-h-24 max-[1161px]:gap-[2%] max-[1001px]:flex-col max-[1001px]:pt-[22px] max-[1001px]:pb-7 max-[1001px]:gap-[18px] max-[741px]:py-[26px]! max-[741px]:gap-[22px] flex min-h-[108px] items-center gap-[3.3%] border-0 border-y border-solid border-line">
            <h3 className="text-[13px] uppercase tracking-widest font-[750] text-[#5a677d] border-r border-[#d5dce8] py-[7px] pr-[3.3%] whitespace-nowrap max-[1161px]:pr-[2%] max-[1161px]:text-[12px] max-[1001px]:border-0 max-[1001px]:p-0!">
              Tech stack
            </h3>
            <ul className="flex flex-1 items-center justify-between max-[1001px]:w-full max-[741px]:flex-wrap max-[741px]:justify-center max-[741px]:gap-y-[22px]">
              {tech.map(([icon, name, color]) => (
                <li
                  key={name}
                  className="flex items-center gap-2 text-[clamp(14px,1.16vw,17px)] font-bold
                    tracking-[-.035em] transition-transform duration-[240ms] hover:-translate-y-1
                    [&_svg]:size-[1.8em] nth-3:[&_svg]:rounded-sm min-[1001px]:last:gap-0.5
                    max-[1161px]:gap-1.5 max-[1001px]:flex-col max-[1001px]:gap-[7px]
                    max-[1001px]:text-[13px] max-[1001px]:[&_svg]:size-[29px] max-[741px]:w-1/4
                    max-[741px]:text-[12px]"
                >
                  <Icon icon={icon} color={color} />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </Skills>

        <Certificates />

        <Contact>
          <Email />
        </Contact>
      </main>
      <Footer />
    </>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
