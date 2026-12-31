import { gallery, eyebrow } from './ui'
import { useState } from 'react'
import { PlayCircle } from 'lucide-react'
import type { Project } from './data'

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
const media =
  'media w-full aspect-[5/3] object-contain rounded-xl shadow-[0_10px_30px_#142d5521] bg-white min-[901px]:[dialog_&]:max-h-[55dvh]'
const thumbnail =
  'flex items-center justify-center gap-1 w-[26%] max-w-[100px] aspect-[1.6] text-[13px] font-bold ' +
  'bg-white rounded-[9px] aria-pressed:outline-3 aria-pressed:outline-brand ' +
  'aria-pressed:outline-offset-2 max-[541px]:w-[29%] max-[541px]:text-[12px] max-[541px]:[&_svg]:w-4'

export function ProjectArt({ project }: { project: Project }) {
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

export function Gallery({ project }: { project: Project }) {
  const [index, select] = useState(0)
  const video = index === project.images.length
  return (
    <div className={gallery}>
      {video ? (
        <video
          aria-label={project.name + ' preview'}
          className={media}
          src={project.video}
          controls
          playsInline
          autoPlay
          muted
        />
      ) : (
        <img
          className={media}
          src={project.images[index]}
          alt={project.name + ' interface, view ' + (index + 1)}
        />
      )}
      <div className="mt-4 flex flex-wrap gap-3">
        {project.images.map((src, i) => (
          <button
            className={thumbnail}
            key={src}
            aria-label={'Show image ' + (i + 1)}
            aria-pressed={index === i}
            onClick={() => select(i)}
          >
            <img src={src} alt="" className="size-full rounded-lg object-cover" />
          </button>
        ))}
        <button
          className={thumbnail}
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
    <main className="mx-auto w-[86%] max-w-5xl py-10 max-[1161px]:w-[89%] max-[741px]:max-w-[530px]">
      <a href="/#projects" className="font-semibold text-brand">
        ← All projects
      </a>
      <div className="my-8">
        <p className={eyebrow}>Sample demo</p>
        <h1 className="my-4 text-4xl font-extrabold tracking-tight">{project.name}</h1>
        <p>{project.subtitle}</p>
      </div>
      <Gallery project={project} />
    </main>
  )
}
