import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../../content/projects'
import { eyebrow, primary, tag } from '../../ui'
import { DetailDialog } from '../../components/DetailDialog'
import { Gallery } from './Gallery'

export function ProjectDialog({ project, close }: { project: Project; close: () => void }) {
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
