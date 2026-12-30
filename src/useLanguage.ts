import { useEffect, useState } from 'react'
import { content, type Lang } from './content'

const KEY = 'portfolio-lang'
const isLang = (v: string | null): v is Lang => v === 'en' || v === 'es'

/** English by default. `?lang=es` in the URL wins, then the visitor's last choice. */
function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (isLang(fromUrl)) return fromUrl
  try {
    const saved = localStorage.getItem(KEY)
    if (isLang(saved)) return saved
  } catch {
    // Storage can be blocked; the default still works.
  }
  return 'en'
}

export function useLanguage() {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = content[lang].pageTitle
  }, [lang])

  function choose(next: Lang) {
    setLang(next)
    try {
      localStorage.setItem(KEY, next)
    } catch {
      // Not remembered, but the switch still happens.
    }
    const url = new URL(window.location.href)
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', next)
      window.history.replaceState(null, '', url)
    }
  }

  return { lang, choose, t: content[lang] }
}
