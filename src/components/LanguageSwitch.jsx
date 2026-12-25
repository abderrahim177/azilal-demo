import { useLang } from '../i18n/LanguageProvider'

export default function LanguageSwitch({ tone = 'light', className = '' }) {
  const { lang, setLang } = useLang()
  const base =
    'relative inline-flex items-center rounded-full border p-1 text-[13px] font-medium transition'
  const skin =
    tone === 'dark'
      ? 'border-cream/25 bg-cream/10 text-cream'
      : 'border-ink/15 bg-bone/70 text-ink'
  return (
    <div className={`${base} ${skin} ${className}`} role="group" aria-label="FR / AR">
      <button
        type="button"
        onClick={() => setLang('fr')}
        aria-pressed={lang === 'fr'}
        className={`rounded-full px-3 py-1 transition ${lang === 'fr' ? 'bg-accent text-cream shadow-sm' : 'hover:text-clay'}`}
      >
        FR
      </button>
      <button
        type="button"
        onClick={() => setLang('ar')}
        aria-pressed={lang === 'ar'}
        lang="ar"
        className={`rounded-full px-3 py-1 transition ${lang === 'ar' ? 'bg-accent text-cream shadow-sm' : 'hover:text-clay'}`}
      >
        العربية
      </button>
    </div>
  )
}
