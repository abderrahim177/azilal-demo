import { useEffect, useState } from 'react'
import { ui } from '../data/content'
import { useLang } from '../i18n/LanguageProvider'
import LanguageSwitch from './LanguageSwitch'
import ThemeSwitch from './ThemeSwitch'
import { Menu, Close } from './Icons'
import { Tifinagh } from './Motif'

export default function Nav() {
  const { lang } = useLang()
  const t = ui[lang]
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const links = [
    ['#accueil', t.nav.home],
    ['#sites', t.nav.sites],
    ['#guides', t.nav.guides],
    ['#hotels', t.nav.hotels],
    ['#info', t.nav.info],
  ]

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass border-b border-ink/10 py-2' : 'py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 md:px-10">
        <a href="#accueil" className="group flex items-center gap-3" aria-label={t.brand}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-cream shadow-sm transition group-hover:bg-accent-hover">
            <Tifinagh className="h-5 w-5" />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block display text-xl text-ink">{t.brand}</span>
            <span className="block whitespace-nowrap text-[10px] uppercase tracking-[0.18em] text-ink/55">{t.brandSub}</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label={t.nav.home}>
          {links.map(([href, label]) => (
            <a key={href} href={href} className="text-sm text-ink/75 transition hover:text-clay">
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeSwitch labels={t.theme} />
          <div className="hidden sm:block">
            <LanguageSwitch />
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 bg-bone/80 text-ink lg:hidden"
            aria-label={t.nav.home}
            aria-expanded={open}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] bg-bone px-6 py-6 lg:hidden">
          <div className="flex items-center justify-between">
            <span className="display text-2xl">{t.brand}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid h-10 w-10 place-items-center rounded-full border border-ink/15"
              aria-label={t.sites.close}
            >
              <Close className="h-5 w-5" />
            </button>
          </div>
          <nav className="mt-10 flex flex-col gap-1" aria-label={t.brand}>
            {links.map(([href, label], i) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-ink/10 py-4 text-lg text-ink"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <span>{label}</span>
                <span className="text-xs text-ink/40">0{i + 1}</span>
              </a>
            ))}
          </nav>
          <div className="mt-8 flex items-center gap-3">
            <LanguageSwitch />
            <ThemeSwitch labels={t.theme} />
          </div>
        </div>
      )}
    </header>
  )
}
