import { ui } from '../data/content'
import { useLang } from '../i18n/LanguageProvider'
import HeroScene from './HeroScene'
import HeroSlider from './HeroSlider'
import { Arrow, Pin } from './Icons'
import { MotifBand } from './Motif'

export default function Hero() {
  const { lang } = useLang()
  const t = ui[lang]

  return (
    <section id="accueil" className="relative isolate overflow-hidden bg-bone pt-24 md:pt-28">
      <HeroScene />
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          <div className="animate-rise pb-4 pt-6 md:pt-10">
            <p className="flex items-start gap-2 text-[10px] uppercase tracking-[0.24em] text-clay sm:items-center sm:text-[11px] sm:tracking-[0.3em]">
              <Pin className="mt-px h-4 w-4 shrink-0 sm:mt-0" />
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
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-cream shadow-lg shadow-accent/25 transition hover:bg-accent-hover"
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
            <div className="relative h-[340px] overflow-hidden rounded-[1.75rem] border border-ink/10 card-shadow sm:h-[400px] lg:h-[480px]">
              <HeroSlider />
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
