import { useTheme } from '../i18n/ThemeProvider'
import { Moon, Sun } from './Icons'

export default function ThemeSwitch({ tone = 'light', className = '', labels = {} }) {
  const { isDark, toggle } = useTheme()
  const label = isDark
    ? labels.toLight || 'Passer au thème clair'
    : labels.toDark || 'Passer au thème sombre'
  const skin = tone === 'dark'
    ? 'border-cream/25 bg-cream/10 text-cream hover:border-saffron hover:text-saffron'
    : 'border-ink/15 bg-bone/70 text-ink hover:border-clay hover:text-clay'

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      aria-pressed={isDark}
      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border backdrop-blur transition ${skin} ${className}`}
    >
      <span className="sr-only">{label}</span>
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  )
}
