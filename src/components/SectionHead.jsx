import Reveal from './Reveal'

export default function SectionHead({ kicker, title, lead, align = 'start' }) {
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <Reveal>
        <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-clay">
          <span className="inline-block h-px w-6 bg-clay/60" aria-hidden="true" />
          {kicker}
        </p>
      </Reveal>
      <Reveal delay={90}>
        <h2 className="mt-4 display text-[clamp(1.9rem,4.4vw,3.2rem)] leading-[1.05] text-ink">{title}</h2>
      </Reveal>
      {lead && (
        <Reveal delay={160}>
          <p className="mt-5 text-ink/70 md:text-lg">{lead}</p>
        </Reveal>
      )}
    </div>
  )
}
