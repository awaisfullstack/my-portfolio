import type { SimpleIcon } from 'simple-icons'

export function BrandIcon({ icon, color = 'currentColor' }: { icon: SimpleIcon; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d={icon.path} />
    </svg>
  )
}
