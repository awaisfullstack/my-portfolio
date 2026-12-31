import { useState, useEffect } from 'react'
import { Check, Copy, Mail, ArrowUpRight } from 'lucide-react'
import { github, linkedin, email } from '../content/profile'
import { section, panel, primary } from '../ui'
import { SectionTitle } from '../components/SectionTitle'

const field =
  'block w-full mt-[9px] rounded-[11px] border border-[#cdd8ec] bg-page dark:border-[#435573] p-3.5 font-[450] resize-y'

function Email() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  useEffect(() => {
    if (status === 'idle') return
    const timer = setTimeout(() => setStatus('idle'), 3000)
    return () => clearTimeout(timer)
  }, [status])
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }
  return (
    <div className="[&_svg]:w-[19px]">
      <div className="max-[1001px]:gap-2.5 max-[741px]:justify-center max-[541px]:justify-start max-[541px]:gap-1.5 flex items-center gap-[15px]">
        <a
          className="flex items-center gap-2 font-semibold max-[541px]:text-[14px]"
          href={'mailto:' + email}
        >
          <Mail />
          {email}
        </a>
        <button
          className="grid size-10 place-items-center rounded-full bg-[#eff4ff] dark:bg-line text-brand"
          aria-label="Copy email"
          onClick={copy}
        >
          {status === 'copied' ? <Check /> : <Copy />}
        </button>
      </div>
      <div className="my-1.5 text-muted text-[14px]" role="status">
        {status === 'copied' && 'Email copied'}
        {status === 'failed' && 'Select the email address to copy it manually.'}
      </div>
    </div>
  )
}

// Encode subject and body separately so characters like & stay in the message.
function buildDraftUrl(data: FormData) {
  const name = String(data.get('name'))
  const subject = encodeURIComponent('Portfolio inquiry from ' + name)
  const body = encodeURIComponent([data.get('message'), '', name, data.get('email')].join('\n'))
  return 'mailto:' + email + '?subject=' + subject + '&body=' + body
}

export function Contact({ id }: { id: string }) {
  const [draft, setDraft] = useState(false)
  return (
    <section id={id} className={section + ' grid items-start gap-10 lg:grid-cols-2'}>
      <div>
        <SectionTitle label="Contact" title="Let’s talk">
          Have a project or role in mind? Tell me what you’re building, your timeline and how I can help.
        </SectionTitle>
        <Email />
        <div className="mt-6 flex gap-5 font-semibold text-brand">
          <a href={github} className="flex items-center gap-1">
            GitHub <ArrowUpRight size={17} />
          </a>
          <a href={linkedin} className="flex items-center gap-1">
            LinkedIn <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
      <form
        className={panel + ' grid gap-5 bg-[#f6f9ff] [&_label]:font-bold [&_label]:text-[15px]'}
        onChange={() => setDraft(false)}
        onSubmit={(e) => {
          e.preventDefault()
          const url = buildDraftUrl(new FormData(e.currentTarget))
          setDraft(true)
          location.href = url
        }}
      >
        <label>
          Your name
          <input
            className={field}
            required
            pattern=".*\S.*"
            name="name"
            autoComplete="name"
            maxLength={80}
          />
        </label>
        <label>
          Email address
          <input className={field} required type="email" name="email" autoComplete="email" />
        </label>
        <label>
          Message
          <textarea
            className={field}
            required
            name="message"
            rows={5}
            maxLength={1200}
            placeholder="Tell me about your project or opportunity…"
          />
        </label>
        <button className={primary}>
          <Mail />
          Open email draft
        </button>
        <p className="text-sm">
          {draft
            ? 'If your mail app didn’t open, copy the message above and email me directly.'
            : 'Your email app will open so you can review and send the message.'}
        </p>
      </form>
    </section>
  )
}
