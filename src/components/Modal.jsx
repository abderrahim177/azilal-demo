import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Close } from './Icons'

export default function Modal({ open, onClose, children, label, closeLabel = 'Fermer' }) {
  const panelRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const id = window.setTimeout(() => panelRef.current?.focus(), 40)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
      window.clearTimeout(id)
    }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={label}>
      <div className="absolute inset-0 bg-night/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        tabIndex={-1}
        className="modal-panel relative z-10 max-h-[92svh] w-full overflow-y-auto overscroll-contain rounded-t-[1.75rem] bg-bone shadow-2xl outline-none sm:max-w-3xl sm:rounded-[1.75rem]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute end-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full bg-bone/90 text-ink shadow-sm backdrop-blur transition hover:bg-accent hover:text-cream"
        >
          <Close className="h-5 w-5" />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  )
}
