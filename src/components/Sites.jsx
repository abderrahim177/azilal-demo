import { useState } from 'react'
import { ui, sites } from '../data/content'
import { useLang } from '../i18n/LanguageProvider'
import Reveal from './Reveal'
import SectionHead from './SectionHead'
import Modal from './Modal'
import { Arrow, Pin } from './Icons'

export default function Sites() {
  const { lang } = useLang()
  const t = ui[lang]
  const [active, setActive] = useState(null)
  const current = active ? active[lang] : null

  return (
    <section id="sites" className="relative bg-bone-deep/60 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHead kicker={t.sites.kicker} title={t.sites.title} lead={t.sites.lead} />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sites.map((site, i) => {
            const c = site[lang]
            return (
              <Reveal key={site.id} delay={i * 70}>
                <button
                  type="button"
                  onClick={() => setActive(site)}
                  className="group flex h-full w-full flex-col overflow-hidden rounded-[1.5rem] border border-ink/10 bg-panel/70 text-start card-shadow transition duration-500 hover:-translate-y-1 hover:border-clay/40"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden">
                    <img
                      src={site.img}
                      alt={c.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-[900ms] group-hover:scale-[1.07]"
                    />
                    <span className="absolute start-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-bone/90 text-xs font-semibold text-clay backdrop-blur">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col p-5">
                    <span className="display text-xl text-ink md:text-2xl">{c.name}</span>
                    <span className="mt-2 block text-sm text-ink/65">{c.tagline}</span>
                    <span className="mt-4 flex flex-wrap gap-2">
                      {c.chips.map(([label, value]) => (
                        <span key={label} className="rounded-full border border-ink/10 bg-panel/60 px-2.5 py-1 text-[11px] text-ink/70">
                          <span className="text-ink/45">{label} · </span>
                          {value}
                        </span>
                      ))}
                    </span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-clay">
                      {t.sites.open}
                      <Arrow className="h-4 w-4 transition group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                    </span>
                  </span>
                </button>
              </Reveal>
            )
          })}
        </div>
      </div>

      <Modal open={!!active} onClose={() => setActive(null)} label={current?.name} closeLabel={t.sites.close}>
        {current && (
          <article>
            <div className="relative aspect-[16/10] w-full overflow-hidden sm:rounded-t-[1.75rem]">
              <img src={active.img} alt={current.name} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-night/75 via-night/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
                <h3 className="display text-2xl text-cream md:text-4xl">{current.name}</h3>
                <p className="mt-1 text-sm text-cream/85">{current.tagline}</p>
              </div>
            </div>
            <div className="space-y-6 p-5 md:p-8">
              <div className="flex flex-wrap gap-2">
                {current.chips.map(([label, value]) => (
                  <span key={label} className="rounded-full bg-clay/10 px-3 py-1 text-xs text-clay">
                    <span className="opacity-60">{label} · </span>
                    {value}
                  </span>
                ))}
              </div>
              <p className="text-ink/80">{current.body}</p>

              <div>
                <h4 className="text-[11px] uppercase tracking-[0.24em] text-olive">{t.sites.highlights}</h4>
                <ul className="mt-3 space-y-2.5">
                  {current.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-sm text-ink/80">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-saffron" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-olive/20 bg-olive/[0.06] p-4">
                <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-olive">
                  <Pin className="h-4 w-4" />
                  {t.sites.access}
                </p>
                <p className="mt-2 text-sm text-ink/80">{current.access}</p>
              </div>

              {active.gallery && active.gallery.length > 0 && (
                <div className="grid grid-cols-2 gap-3">
                  {active.gallery.map((src, i) => (
                    <img key={i} src={src} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-xl object-cover" />
                  ))}
                </div>
              )}
            </div>
          </article>
        )}
      </Modal>
    </section>
  )
}
