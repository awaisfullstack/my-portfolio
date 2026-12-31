import { m, useReducedMotion } from 'motion/react'
import { gallery } from '../../ui'
import type { Project } from '../../content/projects'
import { useState } from 'react'
import { PlayCircle } from 'lucide-react'

const media =
  'media w-full aspect-[5/3] object-contain rounded-xl shadow-[0_10px_30px_#142d5521] bg-white min-[901px]:[dialog_&]:max-h-[55dvh]'
const thumbnail =
  'flex items-center justify-center gap-1 w-[26%] max-w-[100px] aspect-[1.6] text-[13px] font-bold ' +
  'bg-surface rounded-[9px] aria-pressed:outline-3 aria-pressed:outline-brand ' +
  'aria-pressed:outline-offset-2 max-[541px]:w-[29%] max-[541px]:text-[12px] max-[541px]:[&_svg]:w-4'

export function Gallery({ project }: { project: Project }) {
  const reduced = useReducedMotion()
  const [selection, select] = useState<number | 'video'>(0)
  return (
    <div className={gallery}>
      {selection === 'video' ? (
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
        <m.img
          key={selection}
          initial={reduced ? false : { opacity: 0.4, scale: 0.975 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className={media}
          src={project.images[selection]}
          alt={project.name + ' interface, view ' + (selection + 1)}
        />
      )}
      <div className="mt-4 flex flex-wrap gap-3">
        {project.images.map((src, i) => (
          <button
            className={thumbnail}
            key={src}
            aria-label={'Show image ' + (i + 1)}
            aria-pressed={selection === i}
            onClick={() => select(i)}
          >
            <img src={src} alt="" className="size-full rounded-lg object-cover" />
          </button>
        ))}
        <button
          className={thumbnail}
          aria-label="Show video"
          aria-pressed={selection === 'video'}
          onClick={() => select('video')}
        >
          <PlayCircle />
          Video
        </button>
      </div>
    </div>
  )
}
