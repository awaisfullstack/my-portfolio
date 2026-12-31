import { Reveal } from '../../components/Reveal'
import { m } from 'motion/react'
import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { projects, type Project } from '../../content/projects'
import { section, tag } from '../../ui'
import { SectionTitle } from '../../components/SectionTitle'
import { ProjectDialog } from './ProjectDialog'

const backgrounds: Record<string, string> = {
  caisro: 'bg-[linear-gradient(145deg,#ece4ff,#b990ff)]',
  dashboard: 'bg-[linear-gradient(145deg,#d2f7f2,#67ccc2)]',
  scribe: 'bg-[linear-gradient(135deg,#fee3ff,#b399ee)]',
  relay: 'bg-[linear-gradient(135deg,#ffeec9,#ff9b76)]',
  atlas: 'bg-[linear-gradient(135deg,#c8f2ff,#7bb6ed)]',
  ledger: 'bg-[linear-gradient(135deg,#defacb,#86cfb0)]',
  studio: 'bg-[linear-gradient(135deg,#ffe6dc,#ea9393)]',
  pulse: 'bg-[linear-gradient(135deg,#c6d4ff,#a59ae9)]',
}
function ProjectArt({ project }: { project: Project }) {
  return (
    <span
      className={
        'max-[821px]:aspect-[1.68] grid w-full aspect-[1.43] items-end justify-items-center overflow-hidden rounded-[20px] ' +
        (backgrounds[project.id] ?? 'bg-[linear-gradient(135deg,#d9e8ff,#869ffd)]')
      }
      aria-hidden="true"
    >
      <img
        className="w-[88%] max-[821px]:w-[80%] shadow-[0_10px_30px_#1a254839] rounded-t-[9px]
          transition-transform duration-450 ease-[cubic-bezier(.2,.7,.25,1)] group-hover:scale-105
          group-hover:-translate-y-[3%]"
        src={project.images[0]}
        loading="lazy"
        width="1120"
        height="672"
        alt=""
      />
    </span>
  )
}

export function Projects({ id }: { id: string }) {
  const [selected, setSelected] = useState<Project>()
  return (
    <section className={section + ' pt-[clamp(50px,5vw,78px)]!'} id={id}>
      <SectionTitle label="Portfolio" title="Selected projects" />
      <div className="grid grid-cols-1 gap-x-[2.4%] gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={(index % 3) * 0.06} className="min-w-0">
            <m.button
              whileTap={{ scale: 0.98 }}
              className="card group h-full w-full flex flex-col min-w-0 text-left"
              onClick={() => setSelected(project)}
              aria-haspopup="dialog"
            >
              <ProjectArt project={project} />
              <span className="mt-[23px] mb-[7px] w-full text-[clamp(20px,1.7vw,26px)] font-[750] tracking-[-.04em] group-hover:text-brand max-[1001px]:text-[19px] max-[821px]:text-[24px] flex items-center justify-between gap-2">
                {project.name}{' '}
                {project.sample && (
                  <small className="mr-auto rounded-md bg-[#eef3fa] dark:bg-line px-2 py-1 text-[11px] font-bold tracking-normal text-muted">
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
            </m.button>
          </Reveal>
        ))}
      </div>
      {selected && <ProjectDialog project={selected} close={() => setSelected(undefined)} />}
    </section>
  )
}
