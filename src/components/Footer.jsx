import { ui, photoCredits } from '../data/content'
import { useLang } from '../i18n/LanguageProvider'
import LanguageSwitch from './LanguageSwitch'
import { MotifBand, Tifinagh } from './Motif'

export default function Footer() {
  const { lang } = useLang()
  const t = ui[lang]
  const links = [
    ['#accueil', t.nav.home],
    ['#sites', t.nav.sites],
    ['#guides', t.nav.guides],
    ['#hotels', t.nav.hotels],
    ['#info', t.nav.info],
  ]

  return (
    <footer className="relative overflow-hidden bg-ink text-bone/80">
      <div className="text-clay/40">
        <MotifBand className="h-3 w-full" />
      </div>
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-clay text-bone">
                <Tifinagh className="h-5 w-5" />
              </span>
              <div>
                <p className="display text-xl text-bone">{t.brand}</p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-bone/45">{t.brandSub}</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm text-bone/60">{t.footer.tagline}</p>
            <div className="mt-6">
              <LanguageSwitch tone="dark" />
            </div>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-saffron">{t.footer.nav}</p>
            <ul className="mt-4 space-y-2">
              {links.map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="text-sm text-bone/70 transition hover:text-bone">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-saffron">{t.footer.credits}</p>
            <p className="mt-3 text-xs text-bone/50">{t.footer.creditsNote}</p>
            <details className="group mt-3">
              <summary className="cursor-pointer text-xs text-bone/60 underline decoration-bone/20 underline-offset-4 hover:text-bone">
                Wikimedia Commons
              </summary>
              <ul className="mt-3 space-y-1 text-[11px] text-bone/45">
                {photoCredits.map(([title, author, license]) => (
                  <li key={title}>
                    {title} — {author} ({license})
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-bone/10 pt-6 text-xs text-bone/45 md:flex-row md:items-center md:justify-between">
          <p>{t.footer.demo}</p>
          <p className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rotate-45 bg-clay" aria-hidden="true" />
            {t.footer.made} · {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  )
}
