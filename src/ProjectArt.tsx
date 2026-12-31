import { useState } from 'react'
import { PlayCircle } from 'lucide-react'
import type { Project } from './data'

export function ProjectArt({ project }: { project: Project }) {
  return (
    <span
      className={
        'art grid w-full aspect-[1.43] items-end justify-items-center overflow-hidden rounded-[20px] ' +
        project.id
      }
      aria-hidden="true"
    >
      <img src={project.images[0]} loading="lazy" width="1120" height="672" alt="" />
    </span>
  )
}

export function Gallery({ project }: { project: Project }) {
  const [index, select] = useState(0)
  const video = index === project.images.length
  return (
    <div className="gallery">
      {video ? (
        <video
          aria-label={project.name + ' preview'}
          className="media"
          src={project.video}
          controls
          playsInline
          autoPlay
          muted
        />
      ) : (
        <img
          className="media"
          src={project.images[index]}
          alt={project.name + ' interface, view ' + (index + 1)}
        />
      )}
      <div className="mt-4 flex flex-wrap gap-3">
        {project.images.map((src, i) => (
          <button
            key={src}
            aria-label={'Show image ' + (i + 1)}
            aria-pressed={index === i}
            onClick={() => select(i)}
          >
            <img src={src} alt="" className="size-full rounded-lg object-cover" />
          </button>
        ))}
        <button
          aria-label="Show video"
          aria-pressed={video}
          onClick={() => select(project.images.length)}
        >
          <PlayCircle />
          Video
        </button>
      </div>
    </div>
  )
}

// A standalone demo link until a real project URL is available.
export function SampleDemo({ project }: { project: Project }) {
  return (
    <main className="wrap mx-auto max-w-5xl py-10">
      <a href="/#projects" className="font-semibold text-brand">
        ← All projects
      </a>
      <div className="my-8">
        <p className="eyebrow">Sample demo</p>
        <h1 className="my-4 text-4xl tracking-tight">{project.name}</h1>
        <p>{project.subtitle}</p>
      </div>
      <Gallery project={project} />
    </main>
  )
}
