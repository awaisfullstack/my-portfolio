import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import type { PointerEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../../content/projects'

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
export function ProjectArt({ project }: { project: Project }) {
  const reduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const spring = { stiffness: 250, damping: 26 }
  const tiltX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), spring)
  const tiltY = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), spring)
  const badgeX = useSpring(
    useTransform(x, (value) => value * 52),
    spring,
  )
  const badgeY = useSpring(
    useTransform(y, (value) => value * 42),
    spring,
  )

  // Measure the stationary frame so the tilt doesn't feed back into pointer coordinates.
  function track(event: PointerEvent<HTMLSpanElement>) {
    if (reduced || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - rect.left) / rect.width - 0.5)
    y.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  return (
    <span
      aria-hidden
      className="relative block w-full aspect-[1.43] max-[821px]:aspect-[1.68] [perspective:900px]"
      onPointerMove={track}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      <m.span
        style={{ rotateX: tiltX, rotateY: tiltY }}
        className={
          'absolute inset-0 grid items-end justify-items-center overflow-hidden rounded-[20px] ' +
          (backgrounds[project.id] ?? 'bg-[linear-gradient(135deg,#d9e8ff,#869ffd)]')
        }
      >
        <img
          className="w-[88%] max-[821px]:w-[80%] shadow-[0_10px_30px_#1a254839] rounded-t-[9px]
          transition-transform duration-450 ease-[cubic-bezier(.2,.7,.25,1)] motion-safe:group-hover:scale-105
          motion-safe:group-hover:-translate-y-[3%]"
          src={project.images[0]}
          loading="lazy"
          width="1120"
          height="672"
          alt=""
        />
        <span className="absolute inset-0 bg-linear-to-tr from-transparent via-white/30 to-transparent -translate-x-full motion-safe:group-hover:translate-x-full transition-transform duration-700" />
      </m.span>
      <m.span
        style={{ x: badgeX, y: badgeY }}
        className="pointer-events-none absolute inset-0 grid place-items-center"
      >
        <span className="flex items-center gap-1 rounded-full bg-[#10172a]/95 px-4 py-2.5 text-sm font-bold text-white shadow-xl opacity-0 motion-safe:scale-75 transition duration-300 [@media(hover:hover)]:group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100">
          View project <ArrowUpRight size={17} />
        </span>
      </m.span>
    </span>
  )
}
