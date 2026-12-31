import { Reveal } from '../components/Reveal'
import { SectionTitle } from '../components/SectionTitle'
import { BrandIcon } from '../components/BrandIcon'
import { skills, tech } from '../content/skills'
import { panel, iconBox, panelTitle, section, tag } from '../ui'

function TechStack() {
  return (
    <div className="mb-[42px] short:min-h-24 max-[1161px]:gap-[2%] max-[1001px]:flex-col max-[1001px]:pt-[22px] max-[1001px]:pb-7 max-[1001px]:gap-[18px] max-[741px]:py-[26px]! max-[741px]:gap-[22px] flex min-h-[108px] items-center gap-[3.3%] border-0 border-y border-solid border-line">
      <h3 className="text-[13px] uppercase tracking-widest font-[750] text-[#5a677d] dark:text-muted dark:border-line border-r border-[#d5dce8] py-[7px] pr-[3.3%] whitespace-nowrap max-[1161px]:pr-[2%] max-[1161px]:text-[12px] max-[1001px]:border-0 max-[1001px]:p-0!">
        Tech stack
      </h3>
      <ul className="flex flex-1 items-center justify-between max-[1001px]:w-full max-[741px]:flex-wrap max-[741px]:justify-center max-[741px]:gap-y-[22px]">
        {tech.map(([icon, name, color]) => (
          <li
            key={name}
            className="flex items-center gap-2 text-[clamp(14px,1.16vw,17px)] font-bold
                    tracking-[-.035em] transition-transform duration-[240ms] hover:-translate-y-1
                    [&_svg]:size-[1.8em] nth-3:[&_svg]:rounded-sm min-[1001px]:last:gap-0.5
                    max-[1161px]:gap-1.5 max-[1001px]:flex-col max-[1001px]:gap-[7px]
                    max-[1001px]:text-[13px] max-[1001px]:[&_svg]:size-[29px] max-[741px]:w-1/4
                    max-[741px]:text-[12px]"
          >
            <BrandIcon icon={icon} color={color} />
            {name}
          </li>
        ))}
      </ul>
    </div>
  )
}
export function Skills({ id }: { id: string }) {
  return (
    <section id={id} className={section}>
      <SectionTitle label="Toolkit" title="Skills">
        From responsive React interfaces to API design, authentication and database migrations.
      </SectionTitle>
      <TechStack />
      <div className="skill-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(({ name, icon: Icon, items, exploring }, index) => (
          <Reveal as="article" delay={(index % 3) * 0.06} key={name} className={panel}>
            <div className={iconBox + ' mb-5 bg-[#eff4ff] dark:bg-line text-brand'}>
              <Icon />
            </div>
            <h3 className={panelTitle}>{name}</h3>
            {exploring && <p className="text-sm font-semibold text-brand">Exploring</p>}
            <ul className="mt-4 flex list-none flex-wrap gap-2 p-0">
              {items.map((item) => (
                <li key={item}>
                  <span className={tag + ' inline-block'}>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
