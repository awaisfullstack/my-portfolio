import { useHeroMotion } from '../hooks/useHeroMotion'
import { ArrowDown, CodeXml, Download } from 'lucide-react'
import { resume } from '../content/profile'
import { wrap, primary, secondary } from '../ui'
import { Illustration } from './Illustration'

function NameLine({ text }: { text: string }) {
  return (
    <span className="inline-block whitespace-nowrap align-bottom [clip-path:inset(-10%_-10%_-5%)]">
      {Array.from(text, (letter, index) => (
        <span data-letter className="inline-block" key={index}>
          {letter}
        </span>
      ))}
    </span>
  )
}

export function Hero({ id }: { id: string }) {
  const hero = useHeroMotion()
  return (
    <section ref={hero} id={id} className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10
          dark:bg-[radial-gradient(ellipse_44%_65%_at_76%_47%,#1b3b7d,#112345_54%,transparent)]
          dark:max-[741px]:bg-[radial-gradient(ellipse_70%_31%_at_50%_75%,#1b3b7d,transparent)]
          bg-[radial-gradient(ellipse_44%_65%_at_76%_47%,#dae8ff_0%,#eff5ff_54%,transparent_100%)]
          max-[741px]:bg-[radial-gradient(ellipse_70%_31%_at_50%_75%,#d4e6ff,transparent)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10
          bg-[linear-gradient(#93b2ea33_1px,transparent_1px),linear-gradient(90deg,#93b2ea33_1px,transparent_1px)]
          bg-size-[50px_50px]
          [mask-image:radial-gradient(ellipse_33%_68%_at_74%_51%,transparent_43%,#0009_69%,transparent)]
          max-[741px]:bg-size-[34px_34px]
          max-[741px]:[mask-image:radial-gradient(ellipse_70%_28%_at_50%_75%,transparent_37%,#0009_70%,transparent)]"
      />
      <div
        className={
          wrap +
          ' grid grid-cols-2 items-center pt-[clamp(62px,5.6vw,94px)] pb-[clamp(64px,5.8vw,98px)] ' +
          'short:py-[42px] max-[741px]:flex max-[741px]:flex-col max-[741px]:pt-[46px] ' +
          'max-[741px]:pb-8 max-[741px]:text-center'
        }
      >
        <div className="max-[741px]:w-full">
          <div
            data-status
            className="max-[741px]:mx-auto max-[741px]:text-[12px] max-[741px]:px-3 max-[741px]:py-1.5 flex w-fit items-center gap-2.5 rounded-full border border-solid border-[#c8efdc] bg-[#f2fcf7] px-3.5 py-[7px] text-[13px] font-[650] text-[#146442] dark:text-emerald-300 dark:bg-emerald-400/10 dark:border-emerald-400/25"
          >
            <i className="size-2 rounded-full bg-[#16bd74] shadow-[0_0_0_4px_#16bd741b] animate-status" />
            Available for work
          </div>
          <h1
            aria-label="Muhammad Awais"
            className="mt-[22px] mb-9 -ml-[.045em] text-[clamp(64px,7.15vw,100px)] font-extrabold leading-[1.035] tracking-[-.073em] max-[821px]:text-[7.65vw] max-[741px]:text-[min(14.7vw,80px)] max-[741px]:mt-[18px] max-[741px]:mb-[25px] max-[741px]:ml-0 max-[741px]:leading-[1.06]"
          >
            <NameLine text="Muhammad" />
            <br />
            <span className="relative inline-block text-brand">
              <NameLine text="Awais." />
              <svg
                className="absolute w-[101%] left-[1%] top-full overflow-visible"
                viewBox="0 0 290 22"
                fill="none"
                aria-hidden="true"
              >
                <path
                  className="[stroke-dasharray:300]"
                  d="M4 18Q136 -5 285 11"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p
            data-intro
            className="text-ink text-[clamp(23px,2.05vw,30px)] leading-[1.4] max-[821px]:text-[21px] max-[741px]:text-[clamp(20px,5.35vw,25px)] max-[741px]:justify-center max-[741px]:gap-2 flex items-center gap-3 font-bold tracking-[-.042em]"
          >
            <CodeXml className="text-brand size-[1.1em]" strokeWidth={2.5} />
            Full Stack Developer
          </p>
          <p
            data-intro
            className="text-[clamp(16px,1.28vw,19px)] max-w-[27em] mt-3.5 leading-[1.7] font-[450] max-[1161px]:max-w-[95%] max-[821px]:text-[15px] max-[741px]:mt-3 max-[741px]:mx-auto max-[741px]:max-w-[25em] max-[741px]:text-balance max-[741px]:leading-[1.65]"
          >
            I build fast, accessible web applications with React, Next.js, and Node.js, from the
            interface to the API.
          </p>
          <div
            data-intro
            className="max-[1001px]:gap-2.5 max-[741px]:justify-center max-[741px]:mt-6 max-[371px]:gap-2 mt-[30px] flex items-center gap-[15px]"
          >
            <a className={primary + ' shadow-[0_6px_16px_#215cff25]'} href="#projects">
              View projects <ArrowDown />
            </a>
            <a className={secondary} href={resume} download>
              Download CV <Download />
            </a>
          </div>
        </div>
        <Illustration />
      </div>
    </section>
  )
}
