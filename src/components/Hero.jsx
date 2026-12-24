import { ui } from '../data/content'
import { useLang } from '../i18n/LanguageProvider'
import Mountains3D from './Mountains3D'
import { Arrow, Pin } from './Icons'
import { MotifBand } from './Motif'

export default function Hero() {
  const { lang } = useLang()
  const t = ui[lang]

  return (
    <section id="accueil" className="relative isolate overflow-hidden bg-bone pt-24 md:pt-28">
      <div className="pointer-events-none absolute inset-0 -z-10 paper opacity-70" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          <div className="animate-rise pb-4 pt-6 md:pt-10">
            <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-clay">
              <Pin className="h-4 w-4" />
              {t.hero.kicker}
            </p>
            <h1 className="mt-5 leading-[0.9]">
              <span className="display block text-[clamp(3.4rem,8.4vw,6.4rem)] text-ink">{t.hero.title}</span>
              <span className="mt-2 block display text-[clamp(1.35rem,3.1vw,2.35rem)] text-clay">{t.hero.titleAccent}</span>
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

          <div className="relative animate-rise" style={{ animationDelay: '140ms' }}>
            <div className="relative overflow-hidden rounded-[1.75rem] border border-ink/10 card-shadow">
              <Mountains3D className="h-[320px] w-full sm:h-[380px] lg:h-[460px]" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#f0e4d0]/90 to-transparent" />
              <div className="absolute bottom-4 start-4 rounded-full bg-bone/85 px-3 py-1.5 text-[11px] tracking-wide text-ink/70 backdrop-blur">
                {lang === 'ar' ? 'الأطلس المتوسط · 1351 م' : 'Haut Atlas · 1 351 m'}
              </div>
            </div>
            <div className="pointer-events-none absolute -bottom-3 -z-10 hidden h-24 w-[85%] rounded-[2rem] bg-clay/10 blur-2xl lg:block" aria-hidden="true" />
          </div>
        </div>

        <div className="mt-12 border-t border-ink/15 pb-10 pt-6 md:mt-16">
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
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 text-clay/20" aria-hidden="true">
        <MotifBand className="h-full w-full" />
      </div>
    </section>
  )
}
