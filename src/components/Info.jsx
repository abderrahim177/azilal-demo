import { ui } from '../data/content'
import { useLang } from '../i18n/LanguageProvider'
import Reveal from './Reveal'
import SectionHead from './SectionHead'
import { Clock, Sun, Arrow, Pin } from './Icons'

export default function Info() {
  const { lang } = useLang()
  const t = ui[lang]

  return (
    <section id="info" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHead kicker={t.info.kicker} title={t.info.title} lead={t.info.lead} />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <Reveal className="h-full">
            <div className="h-full rounded-[1.5rem] border border-ink/10 bg-panel/55 p-6">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
                <Pin className="h-4 w-4 text-clay" />
                {t.info.accessTitle}
              </h3>
              <dl className="mt-4 divide-y divide-ink/10">
                {t.info.access.map(([route, time]) => (
                  <div key={route} className="flex items-baseline justify-between gap-3 py-2.5">
                    <dt className="text-sm text-ink/75">{route}</dt>
                    <dd className="text-end text-xs text-ink/50">{time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal delay={90} className="h-full">
            <div className="h-full rounded-[1.5rem] border border-ink/10 bg-panel/55 p-6">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
                <Sun className="h-4 w-4 text-saffron" />
                {t.info.whenTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {t.info.when.map(([season, text]) => (
                  <li key={season}>
                    <p className="text-sm font-medium text-clay">{season}</p>
                    <p className="text-xs text-ink/60">{text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={180} className="h-full">
            <div className="h-full rounded-[1.5rem] border border-ink/10 bg-panel/55 p-6">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
                <Clock className="h-4 w-4 text-olive" />
                {t.info.tipsTitle}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {t.info.tips.map((tip) => (
                  <li key={tip} className="flex gap-2.5 text-sm text-ink/75">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-clay/70" aria-hidden="true" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <div
            id="contact"
            className="mt-10 overflow-hidden rounded-[1.75rem] border border-clay/20 bg-gradient-to-br from-band to-band-deep p-8 text-cream md:p-12"
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <h3 className="display text-2xl md:text-3xl">{t.info.ctaTitle}</h3>
                <p className="mt-3 text-sm text-cream/80 md:text-base">{t.info.ctaText}</p>
              </div>
              <a
                href="#sites"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-cream px-6 py-3 text-sm font-medium text-band-deep transition hover:bg-white"
              >
                {t.hero.ctaSites}
                <Arrow className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
