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
    const current = dialog.current!
    current.showModal()
    return () => current.close()
  }, [])
  return (
    <dialog
      className="w-[92%] max-w-[1160px] max-h-[88dvh] rounded-[22px] border-none p-0 text-inherit"
      ref={dialog}
      aria-labelledby={kind + '-title'}
      onClose={close}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close()
      }}
    >
      <div className="modal-layout">
        <button
          className="absolute z-10 right-4 top-4 rounded-full bg-[#eef3fa] p-2 hover:bg-[#dde8ff]"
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
