import { Braces, Terminal } from 'lucide-react'
import { siReact } from 'simple-icons'
import { BrandIcon } from '../components/BrandIcon'

// Individual translate and scale leave the floating keyframes free to rotate the tiles.
const depth = '[--dx:0] [--dy:0] [translate:calc(var(--dx)*1px)_calc(var(--dy)*1px)]'
const tile =
  depth +
  ' [--pop:1] [scale:var(--pop)] ' +
  'absolute grid place-items-center rounded-[26%] aspect-square animate-float [&_svg]:size-[66%] ' +
  'shadow-[inset_0_0_0_2px_#ffffff42,0_5px_1px_var(--edge),0_16px_25px_#26488326] ' +
  'max-[741px]:shadow-[inset_0_0_0_1px_#ffffff42,0_3px_1px_var(--edge),0_9px_19px_#26488322]'
export function Illustration() {
  return (
    <div
      className="short:max-w-[570px] short:justify-self-end
        max-[741px]:mt-[34px] max-[741px]:w-[min(98%,390px)] relative aspect-[560/500] w-full"
      aria-hidden="true"
    >
      <svg
        data-orbit
        data-depth="-18"
        className={depth + ' [&>path:first-child]:animate-orbit absolute size-full'}
        viewBox="0 0 560 500"
        fill="none"
      >
        <path
          d="M73 363Q49 336 26 260C-10 180 123 57 256 56S555 120 525 262Q515 310 493 338"
          stroke="#9dbbff"
          strokeWidth="1.4"
          strokeDasharray="5 7"
        />
        <g fill="#3269ff">
          <path d="M104 226q3 16 16 17-13 2-16 17-2-15-16-17 14-1 16-17M429 20q2 12 12 13-10 1-12 13-2-12-12-13 10-1 12-13" />
          <circle cx="162" cy="51" r="4" />
          <circle cx="27" cy="299" r="5" fill="#91b4ff" />
          <circle cx="522" cy="213" r="4" />
        </g>
        <path
          stroke="#759bff"
          strokeWidth="3"
          strokeLinecap="round"
          d="M505 287v16m-8-8h16M51 393v12m-6-6h12"
        />
      </svg>
      <img
        className="avatar absolute bottom-[3%] left-[14%] h-auto w-[77%]"
        src="/developer.webp"
        width="1254"
        height="1254"
        fetchPriority="high"
        alt=""
      />
      <div
        data-tile
        data-depth="36"
        className={
          tile +
          ' react w-[15%] left-[5%] top-[18%] -rotate-[13deg] [--edge:#dbe4f6] bg-[linear-gradient(150deg,white_50%,#eff6ff)]'
        }
      >
        <BrandIcon icon={siReact} color="#06bdef" />
      </div>
      <div
        data-tile
        data-depth="50"
        className={
          tile +
          ' w-[13%] right-[5%] top-[14%] rotate-[13deg] text-white [--edge:#1440bc] bg-[linear-gradient(145deg,#6198ff,#134dff_75%)] [animation-delay:-1.6s]'
        }
      >
        <Braces strokeWidth={2.5} />
      </div>
      <div
        data-tile
        data-depth="28"
        className={
          tile +
          ' w-[13%] right-0 bottom-[22%] rotate-[10deg] text-white [--edge:#050f21] bg-[linear-gradient(145deg,#424e66,#101624)] [animation-delay:-3.3s]'
        }
      >
        <Terminal strokeWidth={2.6} />
      </div>
    </div>
  )
}
