import { m, useScroll } from 'motion/react'
import { useState, useRef } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { wrap, headerAction } from '../ui'
import { useActiveSection } from '../hooks/useActiveSection'
import { ThemeToggle } from './ThemeToggle'
import { Socials } from './Socials'

type HeaderProps = { navigation: readonly { id: string; label: string }[] }

export function Header({ navigation }: HeaderProps) {
  const [open, setOpen] = useState(false)
  const active = useActiveSection()
  const { scrollYProgress } = useScroll()
  const menu = useRef<HTMLButtonElement>(null)
  return (
    <header
      className="sticky top-0 z-5 border-0 border-b border-solid border-line bg-page/94 backdrop-blur-[18px]"
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false)
          menu.current?.focus()
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <div
        className={wrap + ' relative flex h-(--bar) items-center justify-between'}
        onClick={(e) => {
          if (e.target instanceof Element && e.target.closest('a')) setOpen(false)
        }}
      >
        <a
          className="brand max-[741px]:text-[22px] flex items-center text-[26px] font-extrabold tracking-[-.06em]"
          href="#home"
          aria-label="Awais home"
        >
          <img className="mr-[9px] w-[39px] max-[741px]:mr-1.5 max-[741px]:w-8" src="/mark.svg" alt="" />
          Awais<span className="text-brand">.</span>
        </a>
        <div className="max-[1161px]:gap-3 max-[741px]:gap-2 max-[360px]:gap-1 order-1 flex items-center gap-4">
          <Socials />
          <ThemeToggle />
          <a className={headerAction} href="#contact">
            Let’s talk <ArrowUpRight size={18} />
          </a>
          <button
            className="hidden max-[901px]:block max-[901px]:p-2 max-[901px]:-mr-2"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="menu"
            ref={menu}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav
          id="menu"
          className={
            'flex items-center gap-[clamp(14px,1.4vw,24px)] min-[901px]:max-[1001px]:gap-3 text-[15px] font-semibold ' +
            'min-[901px]:max-[1151px]:text-[14px] max-[901px]:absolute max-[901px]:right-0 ' +
            'max-[901px]:top-full max-[901px]:flex-col max-[901px]:items-start max-[901px]:gap-1 ' +
            'max-[901px]:rounded-2xl max-[901px]:bg-surface max-[901px]:px-8 max-[901px]:py-5 ' +
            'max-[901px]:shadow-[0_12px_30px_#172d501e] max-[741px]:-inset-x-[6%] max-[741px]:ml-0 ' +
            'max-[741px]:gap-1.5 max-[741px]:rounded-t-none max-[741px]:px-[6%] max-[741px]:pt-3.5 ' +
            'max-[741px]:pb-[26px] max-[741px]:shadow-[0_14px_22px_#121f3817] ' +
            (open ? '' : 'max-[901px]:hidden')
          }
          aria-label="Main"
        >
          {navigation.map(({ id, label }) => (
            <a
              key={id}
              className="relative py-3 text-[#425069] dark:text-muted dark:hover:text-brand dark:aria-[current]:text-brand hover:text-brand aria-[current]:text-brand
                after:absolute after:inset-x-[20%] after:bottom-0.5 after:h-0.5 after:rounded-md
                after:bg-brand after:scale-x-0 after:transition-transform after:duration-250
                aria-[current]:after:scale-x-100"
              href={'#' + id}
              aria-current={active === id ? 'location' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
      <m.div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand motion-reduce:hidden"
        style={{ scaleX: scrollYProgress }}
      />
    </header>
  )
}
