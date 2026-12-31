import type { ReactNode } from 'react'
import { m, useReducedMotion } from 'motion/react'
import { useInView } from 'react-intersection-observer'

type RevealProps = {
  as?: 'article' | 'div'
  children: ReactNode
  className?: string
  delay?: number
}

export function Reveal({ as = 'div', children, className, delay = 0 }: RevealProps) {
  const reduced = useReducedMotion()
  const { ref, inView } = useInView({
    triggerOnce: true,
    fallbackInView: true,
    skip: Boolean(reduced),
  })
  const Element = m[as]

  return (
    <Element
      ref={ref}
      className={`print:opacity-100! print:transform-none! focus-within:opacity-100! ${className ?? ''}`}
      initial={false}
      animate={reduced || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={
        reduced || !inView ? { duration: 0 } : { duration: 0.44, delay, ease: [0.22, 1, 0.36, 1] }
      }
    >
      {children}
    </Element>
  )
}
