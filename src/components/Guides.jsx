import { useState } from 'react'
import { ui, guides } from '../data/content'
import { useLang } from '../i18n/LanguageProvider'
import Reveal from './Reveal'
import SectionHead from './SectionHead'
import Modal from './Modal'
import { Arrow, Calendar, Globe, Clock, Pin } from './Icons'
import BookingForm from './BookingForm'

export default function Guides() {
  const { lang } = useLang()
  const t = ui[lang]
  const [active, setActive] = useState(null)
  const [booking, setBooking] = useState(false)
  const current = active ? active[lang] : null
  const unitLabel = (item) => (item.unit === 'person' ? t.guides.perPerson : t.guides.perGroup)

  return (
    <section id="guides" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHead kicker={t.guides.kicker} title={t.guides.title} lead={t.guides.lead} />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide, i) => {
            const c = guide[lang]
            return (
              <Reveal key={guide.id} delay={i * 60}>
                <button
                  type="button"
                  onClick={() => setActive(guide)}
                  className="group flex h-full w-full flex-col overflow-hidden rounded-[1.5rem] border border-ink/10 bg-panel/55 p-5 text-start backdrop-blur transition duration-500 hover:-translate-y-1 hover:border-olive/40 hover:bg-panel/80"
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-olive/10 text-olive">
                      <Pin className="h-6 w-6" />
                    </span>
                    <span className="text-end">
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-ink/45">{t.guides.from}</span>
                      <span className="block text-sm font-semibold text-clay">{guide.price[lang]}</span>
                      <span className="block text-[10px] text-ink/45">{unitLabel(guide)}</span>
                    </span>
                  </span>
                  <span className="mt-4 display text-xl text-ink">{c.name}</span>
                  <span className="mt-1 block text-sm text-ink/60">{c.role}</span>

                  <span className="mt-4 block space-y-1.5 text-xs text-ink/60">
                    <span className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-ink/35" />
                      {c.languages}
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-ink/35" />
                      {c.duration}
                    </span>
                  </span>

                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-olive">
                    {t.guides.open}
                    <Arrow className="h-4 w-4 transition group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                  </span>
                </button>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={80}>
          <p className="mt-8 max-w-3xl rounded-2xl border border-ink/10 bg-panel/50 p-4 text-xs leading-relaxed text-ink/55">
            {t.guides.note}
          </p>
        </Reveal>
      </div>

      <Modal open={!!active} onClose={() => { setActive(null); setBooking(false) }} label={current?.name} closeLabel={t.sites.close}>
        {current && booking && (
          <BookingForm
            kind="guide"
            target={active}
            t={t}
            lang={lang}
            onBack={() => setBooking(false)}
            onClose={() => { setActive(null); setBooking(false) }}
          />
        )}
        {current && !booking && (
          <article>
            <div className="relative aspect-[16/9] w-full overflow-hidden sm:rounded-t-[1.75rem]">
              <img src={active.img} alt={current.name} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-night/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
                <p className="text-[11px] uppercase tracking-[0.24em] text-cream/70">{current.role}</p>
                <h3 className="mt-1 display text-2xl text-cream md:text-3xl">{current.name}</h3>
              </div>
            </div>

            <div className="space-y-6 p-5 md:p-8">
              <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  [t.guides.languages, current.languages],
                  [t.guides.duration, current.duration],
                  [t.guides.area, current.area],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl border border-ink/10 bg-panel/60 p-3">
                    <dt className="text-[10px] uppercase tracking-[0.18em] text-ink/45">{label}</dt>
                    <dd className="mt-1 text-sm text-ink/85">{value}</dd>
                  </div>
                ))}
              </dl>

              <p className="text-ink/80">{current.body}</p>

              <div>
                <h4 className="text-[11px] uppercase tracking-[0.24em] text-olive">{t.guides.itinerary}</h4>
                <ol className="mt-3 space-y-2">
                  {current.itinerary.map((step, i) => (
                    <li key={step} className="flex gap-3 text-sm text-ink/80">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-clay/10 text-[11px] font-semibold text-clay">
                        {i + 1}
                      </span>
                      <span className="pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-olive/20 bg-olive/[0.06] p-4">
                  <h4 className="text-[11px] uppercase tracking-[0.2em] text-olive">{t.guides.included}</h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-ink/80">
                    {current.included.map((x) => (
                      <li key={x} className="flex gap-2">
                        <span className="text-olive">✓</span>
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-ink/10 bg-panel/50 p-4">
                  <h4 className="text-[11px] uppercase tracking-[0.2em] text-ink/50">{t.guides.notIncluded}</h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-ink/70">
                    {current.notIncluded.map((x) => (
                      <li key={x} className="flex gap-2">
                        <span className="text-ink/30">—</span>
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h4 className="text-[11px] uppercase tracking-[0.24em] text-clay">{t.guides.prices}</h4>
                <dl className="mt-3 divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-panel/60">
                  {current.prices.map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between gap-4 px-4 py-2.5">
                      <dt className="text-sm text-ink/70">{label}</dt>
                      <dd className="text-sm font-medium text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setBooking(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-cream shadow-lg shadow-accent/20 transition hover:bg-accent-hover"
                >
                  <Calendar className="h-4 w-4" />
                  {t.booking.openGuide}
                </button>
                <a
                  href="#contact"
                  onClick={() => setActive(null)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-clay transition hover:underline"
                >
                  {t.guides.request}
                  <Arrow className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </article>
        )}
      </Modal>
    </section>
  )
}
