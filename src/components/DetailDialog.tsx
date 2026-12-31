import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

type Props = {
  kind: 'project' | 'certificate'
  close: () => void
  children: ReactNode
}

export function DetailDialog({ kind, close, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    // The native modal handles focus trapping, Escape and focus restoration.
    const current = dialog.current
    if (!current) return
    current.showModal()
    return () => current.close()
  }, [])
  return (
    <dialog
      className="m-auto bg-surface open:animate-[enter_.25s_ease-out] backdrop:bg-[#08143088]
        backdrop:backdrop-blur-[5px] w-[92%] max-w-[1160px] max-h-[88dvh] rounded-[22px] border-none
        p-0 text-inherit"
      ref={dialog}
      aria-labelledby={kind + '-title'}
      onClose={close}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close()
      }}
    >
      <div className="grid grid-cols-[1.15fr_1fr] max-h-[88dvh] overflow-auto overscroll-contain max-[901px]:block [&_article]:p-[clamp(24px,4vw,44px)] [&_article]:pt-[52px] max-[901px]:[&_article]:pt-[26px] [&_article]:text-[15px] [&_h2]:mb-3.5 [&_h3]:mt-6 [&_h3]:mb-2.5 [&_h3]:text-[19px]">
        <button
          className="absolute z-10 right-4 top-4 rounded-full bg-[#eef3fa] dark:bg-line p-2 hover:bg-[#dde8ff] dark:hover:bg-[#385073]"
          aria-label={'Close ' + kind}
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        {children}
      </div>
    </dialog>
  )
}
