import { useId } from 'react'

export function MotifBand({ className = '' }) {
  const raw = useId()
  const id = `motif-${raw.replace(/[:]/g, '')}`
  return (
    <svg className={className} viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={id} width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M6 0.5 11.5 6 6 11.5 0.5 6Z" fill="none" stroke="currentColor" strokeWidth="0.9" />
          <circle cx="6" cy="6" r="1.1" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="120" height="12" fill={`url(#${id})`} />
    </svg>
  )
}

export function Divider() {
  return (
    <div className="mx-auto flex max-w-7xl items-center gap-4 px-6 md:px-10" aria-hidden="true">
      <span className="h-px flex-1 bg-ink/10" />
      <MotifBand className="h-3 w-32 text-clay/50" />
      <span className="h-px flex-1 bg-ink/10" />
    </div>
  )
}

export function Tifinagh({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path d="M6 20 12 4l6 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M8.6 14h6.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}
