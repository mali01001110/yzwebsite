import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { TRANSLATIONS } from '../data/translations'
import { LanguageContext } from './LanguageContext'
import type { Language } from './LanguageContext'

/** Same key as the previous site, so returning visitors keep their language. */
const STORAGE_KEY = 'yz.language'

const DOCUMENT_TITLE: Record<Language, string> = {
  en: 'Yann Zakpa — Full-Stack Web Developer & IT Professional',
  fr: 'Yann Zakpa — Développeur web full-stack & professionnel de l’informatique',
}

function readLanguage(): Language {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'fr' ? 'fr' : 'en'
  } catch {
    return 'en'
  }
}

type Props = { children: ReactNode }

export function LanguageProvider({ children }: Props) {
  const [language, setLanguage] = useState<Language>(readLanguage)

  useEffect(() => {
    document.documentElement.lang = language
    document.title = DOCUMENT_TITLE[language]
    try {
      window.localStorage.setItem(STORAGE_KEY, language)
    } catch {
      // Storage can be unavailable (private mode); the choice still holds for this visit.
    }
  }, [language])

  const toggleLanguage = useCallback(() => {
    setLanguage((current) => (current === 'en' ? 'fr' : 'en'))
  }, [])

  const t = useCallback(
    (english: string) => (language === 'fr' ? (TRANSLATIONS[english] ?? english) : english),
    [language],
  )

  const value = useMemo(() => ({ language, toggleLanguage, t }), [language, toggleLanguage, t])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
