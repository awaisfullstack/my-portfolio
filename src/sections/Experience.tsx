import { useRef } from 'react'
import { m, useScroll } from 'motion/react'
import { Reveal } from '../components/Reveal'
import { roles } from '../content/experience'
import { SectionTitle } from '../components/SectionTitle'
import { section } from '../ui'

export function Experience({ id }: { id: string }) {
  const timeline = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: timeline, offset: ['start 75%', 'end 65%'] })
  return (
    <section
      id={id}
      className={
        section +
        ' grid grid-cols-[35%_1fr] gap-[5%] max-[1161px]:grid-cols-[30%_1fr] max-[1001px]:grid-cols-1 max-[1001px]:gap-0 max-[741px]:[&_p]:text-[15px]'
      }
    >
      <SectionTitle label="Career" title="Experience" />
      <div ref={timeline} className="relative max-[1001px]:pl-1.5">
        <m.div
          aria-hidden
          style={{ scaleY: scrollYProgress }}
          className="absolute left-0 max-[1001px]:left-1.5 top-3 bottom-0 w-0.5 origin-top bg-linear-to-b from-brand via-brand to-transparent motion-reduce:hidden"
        />
        {roles.map((role, index) => (
          <Reveal
            as="article"
            delay={(index % 3) * 0.06}
            key={role.company}
            className="relative pb-10 pl-8 border-l border-[#cfdbf0] dark:border-line last:pb-0 last:border-0
                before:absolute before:top-[9px] before:-left-1.5 before:size-[11px]
                before:rounded-full before:bg-brand before:ring-[6px] before:ring-[#e8efff] dark:before:ring-surface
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
          </Reveal>
        ))}
      </div>
    </section>
  )
}
