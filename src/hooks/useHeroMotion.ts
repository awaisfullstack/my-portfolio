import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'

gsap.registerPlugin(useGSAP)

export function useHeroMotion() {
  const hero = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const section = hero.current
      if (!section) return
      const media = gsap.matchMedia()
      media.add(
        '(prefers-reduced-motion: no-preference)',
        () => {
          // Timings overlap so the portrait and signature resolve together.
          gsap
            .timeline({ defaults: { ease: 'power3.out', duration: 0.65 } })
            .from('[data-status]', { opacity: 0, x: -18 }, 0)
            .from(
              '[data-letter]',
              { yPercent: 105, rotate: 7, opacity: 0, stagger: 0.028, ease: 'power4.out' },
              0.06,
            )
            .from(
              '.avatar',
              { opacity: 0, scale: 0.86, y: 32, duration: 0.92, ease: 'back.out(1.35)' },
              0.1,
            )
            .from(
              '[data-orbit]',
              { opacity: 0, scale: 0.65, rotation: -24, transformOrigin: '50% 50%', duration: 1.1 },
              0.2,
            )
            .from('[data-intro]', { opacity: 0, y: 22, stagger: 0.085 }, 0.36)
            .from('[data-tile]', { opacity: 0, '--pop': 0.35, stagger: 0.1, ease: 'back.out(2)' }, 0.44)
            .from('h1 path', { strokeDashoffset: 300, duration: 0.58, ease: 'power2.inOut' }, 0.5)
        },
        section,
      )

      media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        // Only move the decorative layers. The avatar and text stay anchored.
        const layers = gsap.utils.toArray<HTMLElement>('[data-depth]', section).map((node) => ({
          depth: Number(node.dataset.depth),
          x: gsap.quickTo(node, '--dx', { duration: 0.65, ease: 'power3.out' }),
          y: gsap.quickTo(node, '--dy', { duration: 0.65, ease: 'power3.out' }),
        }))
        const move = (event?: PointerEvent) => {
          const bounds = section.getBoundingClientRect()
          const x = event ? (event.clientX - bounds.left) / bounds.width - 0.5 : 0
          const y = event ? (event.clientY - bounds.top) / bounds.height - 0.5 : 0
          for (const layer of layers) {
            layer.x(x * layer.depth)
            layer.y(y * layer.depth)
          }
        }
        const reset = () => move()
        section.addEventListener('pointermove', move)
        section.addEventListener('pointerleave', reset)
        return () => {
          section.removeEventListener('pointermove', move)
          section.removeEventListener('pointerleave', reset)
        }
      })
      return () => media.revert()
    },
    { scope: hero },
  )
  return hero
}
