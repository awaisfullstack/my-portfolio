import { ThemeToggle } from '../../components/ThemeToggle'
import type { Project } from '../../content/projects'
import { eyebrow } from '../../ui'
import { Gallery } from './Gallery'

// A standalone demo link until a real project URL is available.
export function SampleDemo({ project }: { project: Project }) {
  return (
    <main className="mx-auto w-[86%] max-w-5xl py-10 max-[1161px]:w-[89%] max-[741px]:max-w-[530px]">
      <div className="flex items-center justify-between">
        <a href="/#projects" className="font-semibold text-brand">
          ← All projects
        </a>
        <ThemeToggle />
      </div>
      <div className="my-8">
        <p className={eyebrow}>Sample demo</p>
        <h1 className="my-4 text-4xl font-extrabold tracking-tight">{project.name}</h1>
        <p>{project.subtitle}</p>
      </div>
      <Gallery project={project} />
    </main>
  )
}
