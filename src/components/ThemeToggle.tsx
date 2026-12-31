import { m } from 'motion/react'
import { Moon, Sun } from 'lucide-react'
import { useState } from 'react'

export function ThemeToggle() {
  // index.html applies the initial theme before React loads.
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode'

  function toggleTheme() {
    const nextDark = !dark
    document.documentElement.classList.toggle('dark', nextDark)
    document.documentElement.style.colorScheme = nextDark ? 'dark' : 'light'
    setDark(nextDark)
    try {
      localStorage.setItem('portfolio-theme', nextDark ? 'dark' : 'light')
    } catch {
      // Storage can be blocked. The switch still works for the current page.
    }
  }

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={toggleTheme}
      className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-surface
        text-ink hover:border-brand hover:text-brand active:scale-95 max-[741px]:size-9"
    >
      <m.span
        key={String(dark)}
        initial={{ rotate: -55, scale: 0.7 }}
        animate={{ rotate: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 340, damping: 19 }}
      >
        {dark ? <Sun size={19} aria-hidden /> : <Moon size={19} aria-hidden />}
      </m.span>
    </button>
  )
}
