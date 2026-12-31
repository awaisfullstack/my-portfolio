import { Reveal } from '../components/Reveal'
import { useState } from 'react'
import { Award, ArrowUpRight } from 'lucide-react'
import { DetailDialog } from '../components/DetailDialog'
import { certificates, type Certificate } from '../content/certificates'
import { resume } from '../content/profile'
import { panel, iconBox, panelTitle, section, tag, primary, eyebrow, gallery } from '../ui'
import { SectionTitle } from '../components/SectionTitle'

export function Certificates({ id }: { id: string }) {
  const [selected, setSelected] = useState<Certificate>()

  return (
    <section id={id} className={section}>
      <SectionTitle label="Learning" title="Certificates">
        An apprenticeship in full stack development and training in web development, cloud and AI.
      </SectionTitle>
      <div className="grid gap-5 md:grid-cols-2">
        {certificates.map((certificate, index) => (
          <Reveal
            as="article"
            delay={(index % 3) * 0.06}
            key={certificate.name}
            className={
              panel +
              ' certificate group relative flex items-start gap-5 max-[541px]:flex-col max-[541px]:gap-3 ' +
              (certificate.featured
                ? 'bg-[linear-gradient(110deg,#edf4ff,#f9fbff)] dark:bg-[linear-gradient(110deg,#1c345e,#131e33)] md:col-span-2'
                : '')
            }
          >
            <div
              className={
                iconBox +
                (certificate.featured
                  ? ' bg-action text-white'
                  : ' bg-[#eff4ff] dark:bg-line text-brand')
              }
            >
              <Award />
            </div>
            <div>
              <p className="text-sm font-bold text-brand">{certificate.issuer}</p>
              <h3 className={panelTitle}>{certificate.name}</h3>
              <p>{certificate.topic}</p>
              <button
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand group-hover:underline underline-offset-4 after:absolute after:inset-0 after:rounded-[22px] after:content-['']"
                aria-label={'View details for ' + certificate.name}
                aria-haspopup="dialog"
                onClick={() => setSelected(certificate)}
              >
                View details <ArrowUpRight size={17} />
              </button>
            </div>
          </Reveal>
        ))}
      </div>
      {selected && (
        <DetailDialog kind="certificate" close={() => setSelected(undefined)}>
          <div className={gallery}>
            <a
              href={selected.image}
              target="_blank"
              rel="noreferrer"
              className="block text-center font-bold text-brand"
            >
              <img
                className="w-full max-h-[55dvh] object-contain drop-shadow-lg"
                src={selected.image}
                alt={selected.name + ' certificate preview'}
              />
              <span className="mt-5 inline-flex items-center gap-2 text-sm">
                Open full image <ArrowUpRight size={17} />
              </span>
            </a>
          </div>
          <article>
            <p className={eyebrow}>{selected.issuer}</p>
            <h2 id="certificate-title" className="text-[clamp(24px,3vw,36px)] leading-[1.2]">
              {selected.name}
            </h2>
            <p className="mb-4 font-semibold text-ink">{selected.topic}</p>
            <p>{selected.description}</p>
            <h3>Related skills</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {selected.skills.map((skill) => (
                <span className={tag} key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </article>
        </DetailDialog>
      )}
      <a className={primary + ' mt-8 w-fit'} href={resume} target="_blank" rel="noreferrer">
        View CV <ArrowUpRight />
      </a>
    </section>
  )
}
