import { useState } from 'react'
import { ui, hotels } from '../data/content'
import { useLang } from '../i18n/LanguageProvider'
import Reveal from './Reveal'
import Modal from './Modal'
import { Arrow, Calendar, Pin } from './Icons'
import BookingForm from './BookingForm'

export default function Hotels() {
  const { lang } = useLang()
  const t = ui[lang]
  const [active, setActive] = useState(null)
  const [booking, setBooking] = useState(false)
  const current = active ? active[lang] : null
  const unitLabel = (item) => (item.unit === 'person' ? t.hotels.person : t.hotels.night)

  return (
    <section id="hotels" className="relative bg-olive-deep py-20 text-cream md:py-28">
      <div className="pointer-events-none absolute inset-0 opacity-[0.08]" aria-hidden="true">
        <div className="h-full w-full bg-[radial-gradient(circle_at_20%_20%,#d9a03a_0,transparent_45%),radial-gradient(circle_at_80%_60%,#b24a2b_0,transparent_45%)]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <div className="max-w-3xl">
          <Reveal>
            <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-saffron">
              <span className="inline-block h-px w-6 bg-saffron/70" aria-hidden="true" />
              {t.hotels.kicker}
            </p>
          </Reveal>
          <Reveal delay={90}>
            <h2 className="mt-4 display text-[clamp(1.9rem,4.4vw,3.2rem)] leading-[1.05] text-cream">{t.hotels.title}</h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 text-cream/70 md:text-lg">{t.hotels.lead}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {hotels.map((hotel, i) => {
            const c = hotel[lang]
            return (
              <Reveal key={hotel.id} delay={i * 60}>
                <button
                  type="button"
                  onClick={() => setActive(hotel)}
                  className="group flex h-full w-full flex-col overflow-hidden rounded-[1.5rem] border border-cream/15 bg-cream/[0.06] text-start backdrop-blur transition duration-500 hover:-translate-y-1 hover:border-saffron/50 hover:bg-cream/10"
                >
                  <span className="relative block aspect-[16/10] overflow-hidden">
                    <img
                      src={hotel.img}
                      alt={c.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover opacity-90 transition duration-[900ms] group-hover:scale-[1.06] group-hover:opacity-100"
                    />
                  </span>
                  <span className="flex flex-1 flex-col p-5">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-saffron/80">{c.type}</span>
                    <span className="mt-1 display text-xl text-cream">{c.name}</span>
                    <span className="mt-2 flex items-center gap-1.5 text-xs text-cream/60">
                      <Pin className="h-3.5 w-3.5" />
                      {c.place}
                    </span>
                    <span className="mt-4 flex items-baseline gap-1.5">
                      <span className="text-sm font-semibold text-saffron">{hotel.price[lang]}</span>
                      <span className="text-[11px] text-cream/50">/ {unitLabel(hotel)}</span>
                    </span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm text-cream/80">
                      {t.hotels.open}
                      <Arrow className="h-4 w-4 transition group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                    </span>
                  </span>
                </button>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={80}>
          <p className="mt-8 max-w-3xl text-xs leading-relaxed text-cream/45">{t.hotels.note}</p>
        </Reveal>
      </div>

      <Modal open={!!active} onClose={() => { setActive(null); setBooking(false) }} label={current?.name} closeLabel={t.sites.close}>
        {current && booking && (
          <BookingForm
            kind="hotel"
            target={active}
            t={t}
            lang={lang}
            onBack={() => setBooking(false)}
            onClose={() => { setActive(null); setBooking(false) }}
          />
        )}
        {current && !booking && (
          <article className="bg-bone text-ink">
            <div className="relative aspect-[16/9] w-full overflow-hidden sm:rounded-t-[1.75rem]">
              <img src={active.img} alt={current.name} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-night/75 via-night/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
                <p className="text-[11px] uppercase tracking-[0.24em] text-cream/70">{current.type}</p>
                <h3 className="mt-1 display text-2xl text-cream md:text-3xl">{current.name}</h3>
              </div>
            </div>
            <div className="space-y-6 p-5 md:p-8">
              <p className="flex items-center gap-2 text-sm text-ink/60">
                <Pin className="h-4 w-4 text-clay" />
                {current.place}
              </p>
              <p className="text-ink/80">{current.body}</p>

              <div>
                <h4 className="text-[11px] uppercase tracking-[0.24em] text-olive">{t.hotels.amenities}</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {current.amenities.map((a) => (
                    <span key={a} className="rounded-full border border-ink/10 bg-panel/70 px-3 py-1 text-xs text-ink/70">
                      {a}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-[11px] uppercase tracking-[0.24em] text-clay">{t.hotels.prices}</h4>
                <dl className="mt-3 divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-panel/70">
                  {current.prices.map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between gap-4 px-4 py-2.5">
                      <dt className="text-sm text-ink/70">{label}</dt>
                      <dd className="text-sm font-medium text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm">
                <span className="text-ink/60">
                  {t.hotels.contact}: <span dir="ltr" className="text-ink">{current.contact}</span>
                </span>
                {current.site && (
                  <a
                    href={current.site}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-4 py-2 text-xs font-medium text-ink transition hover:border-clay hover:text-clay"
                  >
                    {t.hotels.website}
                    <Arrow className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => setBooking(true)}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-cream shadow-lg shadow-accent/20 transition hover:bg-accent-hover"
              >
                <Calendar className="h-4 w-4" />
                {t.booking.openHotel}
              </button>
            </div>
          </article>
        )}
      </Modal>
    </section>
  )
}
