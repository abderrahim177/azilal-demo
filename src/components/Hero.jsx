import { ui } from '../data/content'
import { useLang } from '../i18n/LanguageProvider'
import Mountains3D from './Mountains3D'
import { Arrow, Pin } from './Icons'
import { MotifBand } from './Motif'

export default function Hero() {
  const { lang } = useLang()
  const t = ui[lang]

  return (
    <section id="accueil" className="relative isolate min-h-[100svh] overflow-hidden bg-gradient-to-b from-[#f9f4ea] via-[#f5ecdd] to-[#efe2cd]">
      <Mountains3D className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[72%] bg-gradient-to-t from-bone via-bone/90 to-transparent" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_50%_100%,rgba(247,241,230,0.95)_0%,rgba(247,241,230,0.55)_45%,rgba(247,241,230,0)_75%)]" />

      <div className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-10 pt-32 md:px-10 md:pb-16">
        <div className="animate-rise max-w-3xl">
          <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-clay">
            <Pin className="h-4 w-4" />
            {t.hero.kicker}
          </p>
          <h1 className="mt-5 leading-[0.86]">
            <span className="display block text-[clamp(3.6rem,13vw,9rem)] text-ink">{t.hero.title}</span>
            <span className="mt-2 block display text-[clamp(1.5rem,4.6vw,3.1rem)] text-clay">{t.hero.titleAccent}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base text-ink/75 md:text-lg">{t.hero.lead}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#sites"
              className="group inline-flex items-center gap-2 rounded-full bg-clay px-6 py-3 text-sm font-medium text-bone shadow-lg shadow-clay/25 transition hover:bg-clay-deep"
            >
              {t.hero.ctaSites}
              <Arrow className="h-4 w-4 transition group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
            </a>
            <a
              href="#guides"
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-bone/70 px-6 py-3 text-sm font-medium text-ink backdrop-blur transition hover:border-clay hover:text-clay"
            >
              {t.hero.ctaGuides}
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-ink/15 pt-6 md:mt-16">
          <dl className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {t.hero.stats.map(([value, label], i) => (
              <div key={label} className="animate-rise" style={{ animationDelay: `${180 + i * 90}ms` }}>
                <dt className="display text-2xl text-ink md:text-3xl">{value}</dt>
                <dd className="mt-1 text-xs text-ink/60 md:text-sm">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 text-clay/25">
        <MotifBand className="h-full w-full" />
      </div>
    </section>
  )
}
