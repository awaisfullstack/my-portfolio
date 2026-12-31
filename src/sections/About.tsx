import { Reveal } from '../components/Reveal'
import { GraduationCap, ArrowUpRight } from 'lucide-react'
import { SectionTitle } from '../components/SectionTitle'
import { section } from '../ui'

export function About({ id }: { id: string }) {
  return (
    <section
      id={id}
      className={
        section +
        ' grid grid-cols-2 gap-[10%] max-[1001px]:grid-cols-1 max-[1001px]:gap-0 max-[741px]:[&_p]:text-[15px]'
      }
    >
      <div>
        <SectionTitle label="Background" title="About me" />
        <p>
          I’m Awais, a full stack developer. I started out turning design files into React components.
          Today I also build the APIs, permissions and database models behind those screens.
        </p>
        <p className="mt-3.5">
          On WorkSync, I connected both sides of a search feature. The interface waits for a pause in
          typing before sending a request, and the API returns a filtered page of results.
        </p>
      </div>
      <Reveal className="max-[1001px]:mt-[26px] max-[741px]:py-6 max-[741px]:px-[18px] self-center rounded-3xl bg-[#f5f8ff] dark:bg-surface p-[34px]">
        <div className="relative pl-10 max-[741px]:pl-8">
          <GraduationCap className="absolute top-px left-0 text-brand max-[741px]:size-5" />
          <h3 className="text-[18px] mb-1">BS in Information Technology</h3>
          <p className="text-[15px]">University of the Punjab, Lahore · 2021–2025</p>
          <a href="#certificates" className="mt-4 inline-flex items-center gap-2 font-bold text-brand">
            View certificates <ArrowUpRight size={18} />
          </a>
        </div>
      </Reveal>
    </section>
  )
}
