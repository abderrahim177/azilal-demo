import { ui, images } from '../data/content'
import { useLang } from '../i18n/LanguageProvider'
import Reveal from './Reveal'
import SectionHead from './SectionHead'

export default function About() {
  const { lang } = useLang()
  const t = ui[lang]

  return (
    <section id="ville" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <SectionHead kicker={t.about.kicker} title={t.about.title} lead={t.about.lead} />
            <div className="mt-8 space-y-5 text-ink/75">
              <Reveal delay={60}>
                <p>{t.about.p1}</p>
              </Reveal>
              <Reveal delay={120}>
                <p>{t.about.p2}</p>
              </Reveal>
            </div>
            <Reveal delay={180}>
              <blockquote className="mt-9 border-s-2 border-clay/60 ps-5">
                <p className="display text-xl text-ink/85 md:text-2xl">{t.about.quote}</p>
                <footer className="mt-2 text-xs uppercase tracking-[0.2em] text-ink/50">{t.about.quoteAuthor}</footer>
              </blockquote>
            </Reveal>
          </div>

          <div className="relative">
            <Reveal>
              <div className="overflow-hidden rounded-[1.75rem] border border-ink/10 card-shadow">
                <img
                  src={images.tabant}
                  alt={lang === 'ar' ? 'تابانت، وادي آيت بوغومز' : 'Tabant, vallée d’Aït Bouguemez'}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={120}>
              <dl className="mt-6 grid gap-4 rounded-[1.5rem] border border-ink/10 bg-panel/50 p-5 backdrop-blur sm:grid-cols-2">
                <div className="sm:col-span-2 text-[11px] uppercase tracking-[0.24em] text-olive">{t.about.factsTitle}</div>
                {t.about.facts.map(([label, value]) => (
                  <div key={label} className="border-t border-ink/10 pt-2">
                    <dt className="text-[11px] uppercase tracking-wider text-ink/45">{label}</dt>
                    <dd className="text-sm text-ink/85">{value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
