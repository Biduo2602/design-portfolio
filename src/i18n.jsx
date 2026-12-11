import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const LANGS = ['en', 'vi']
const LangContext = createContext(null)

// Priority: ?lang= in the URL (so a Vietnamese link can be shared) → last choice → English.
function initialLang() {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (LANGS.includes(fromUrl)) return fromUrl
  const saved = localStorage.getItem('lang')
  return LANGS.includes(saved) ? saved : 'en'
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    localStorage.setItem('lang', lang)
  }, [lang])

  // t() accepts a plain string or an { en, vi } object.
  const t = useCallback(
    (value) => (value && typeof value === 'object' && !Array.isArray(value) ? value[lang] ?? value.en : value),
    [lang],
  )

  const toggle = useCallback(() => setLang((l) => (l === 'en' ? 'vi' : 'en')), [])

  return <LangContext.Provider value={{ lang, t, toggle }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)

// Renders **bold** markers from content strings as <strong>.
export function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part,
  )
}
