import { Reveal } from '../../components/Reveal'
import { m } from 'motion/react'
import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { projects, type Project } from '../../content/projects'
import { section, tag } from '../../ui'
import { SectionTitle } from '../../components/SectionTitle'
import { ProjectArt } from './ProjectArt'
import { ProjectDialog } from './ProjectDialog'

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
