import { Reveal } from './Reveal'
import type { ReactNode } from 'react'
import { label as labelStyle } from '../ui'

export function SectionTitle({
  label,
  title,
  children,
}: {
  label: string
  title: string
  children?: ReactNode
}) {
  return (
    <Reveal className="mb-10 max-[741px]:mb-7 [#about_&]:mb-6">
      <span
        className={
          labelStyle +
          ' text-[13px] max-[741px]:text-[11px] before:w-[25px] before:h-0.5 before:bg-current'
        }
      >
        {label}
      </span>
      <h2>
        {title}
        <b className="text-brand">.</b>
      </h2>
      {children && <p className="mt-4 max-w-[620px] text-[clamp(16px,1.35vw,19px)]">{children}</p>}
    </Reveal>
  )
}
