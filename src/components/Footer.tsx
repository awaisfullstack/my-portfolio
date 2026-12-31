import { ArrowUp } from 'lucide-react'
import { wrap } from '../ui'
import { Socials } from './Socials'

export function Footer() {
  return (
    <footer className="bg-[#10172a] dark:bg-[#070c17] text-white">
      <div className={wrap}>
        <div className="max-[741px]:gap-3.5 max-[371px]:gap-2.5 flex items-center gap-[26px] border-0 border-t border-solid border-[#ffffff26] py-[25px]">
          <small className="mr-auto text-[#c7d3ef] text-[13.333px] max-[741px]:text-[11px]">
            © {new Date().getFullYear()} Muhammad Awais
          </small>
          <Socials footer />
          <a
            className="flex items-center hover:text-[#83aeff] max-[741px]:[&_svg]:w-[19px]"
            href="#home"
            aria-label="Back to top"
          >
            <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  )
}
