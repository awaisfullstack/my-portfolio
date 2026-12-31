import { useEffect, useState } from 'react'

export function useActiveSection() {
  const [active, setActive] = useState('')
  useEffect(() => {
    // Legacy page redirects can set the hash before React mounts the sections.
    if (location.hash)
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    const sections = Array.from(document.querySelectorAll('main section[id]'))
    const first = sections[0]
    const last = sections.at(-1)
    if (!first || !last) return
    const updateActive = () => {
      let current = first.id
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= innerHeight * 0.36) current = section.id
      })
      // The final section may be too short to reach the activation threshold.
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
      setActive(atBottom ? last.id : current)
    }
    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])
  return active
}
