import { siGithub } from 'simple-icons'
import { github, linkedin } from '../content/profile'
import { BrandIcon } from './BrandIcon'

export function Socials({ footer = false }: { footer?: boolean }) {
  return (
    <div
      className={
        'flex items-center gap-[18px] [&_a]:py-[5px] [&_a:hover]:-translate-y-[3px] [&_svg]:size-[22px] ' +
        (footer
          ? 'max-[741px]:gap-[13px] max-[741px]:[&_svg]:w-[19px] [&_a:hover]:text-[#83aeff]'
          : 'max-[1151px]:hidden [&_a:hover]:text-brand')
      }
    >
      <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub">
        <BrandIcon icon={siGithub} />
      </a>
      <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M4 1h16a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3Zm1 8v10h3V9zm1.5-5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM10 9v10h3v-5.3c0-2.8 3.5-3 3.5-.1V19h3v-6.3c0-4.8-5.1-4.8-6.5-2.4V9Z"
          />
        </svg>
      </a>
    </div>
  )
}
