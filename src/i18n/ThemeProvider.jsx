import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const KEY = 'azilal.theme'
const Ctx = createContext(null)

function storedTheme() {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'dark' || saved === 'light') return saved
  } catch (e) { /* mode privé */ }
  return null
}

function systemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function apply(theme) {
  const root = document.documentElement
  root.dataset.theme = theme
  root.style.colorScheme = theme
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#100d0b' : '#b24a2b')
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => storedTheme() || systemTheme())
  const [locked, setLocked] = useState(() => storedTheme() !== null)

  useEffect(() => {
    apply(theme)
  }, [theme])

  // Sans choix explicite, le thème suit le système, y compris s'il change en direct.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (event) => {
      if (!locked) setThemeState(event.matches ? 'dark' : 'light')
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [locked])

  const setTheme = useCallback((next) => {
    setLocked(true)
    setThemeState(next)
    try { localStorage.setItem(KEY, next) } catch (e) { /* ignore */ }
  }, [])

  const toggle = useCallback(() => {
    setLocked(true)
    setThemeState((current) => {
      const next = current === 'dark' ? 'light' : 'dark'
      try { localStorage.setItem(KEY, next) } catch (e) { /* ignore */ }
      return next
    })
  }, [])

  const value = useMemo(
    () => ({ theme, isDark: theme === 'dark', setTheme, toggle }),
    [theme, setTheme, toggle],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useTheme() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useTheme outside provider')
  return ctx
}
