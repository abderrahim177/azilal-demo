import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const KEY = 'azilal.langue'
const Ctx = createContext(null)

function initialLang() {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'ar' || saved === 'fr') return saved
  } catch (e) { /* private mode */ }
  const nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'fr'
  return nav.toLowerCase().startsWith('ar') ? 'ar' : 'fr'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    try { localStorage.setItem(KEY, lang) } catch (e) { /* ignore */ }
  }, [lang])

  const value = useMemo(
    () => ({ lang, setLang, isAr: lang === 'ar', dir: lang === 'ar' ? 'rtl' : 'ltr', pick: (fr, ar) => (lang === 'ar' ? ar : fr) }),
    [lang],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useLang() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useLang outside provider')
  return ctx
}
