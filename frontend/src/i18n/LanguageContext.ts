import { createContext } from 'react'

export type Language = 'en' | 'fr'

export type LanguageContextValue = {
  language: Language
  toggleLanguage: () => void
  /** Translate a literal English string. Unknown keys fall back to English. */
  t: (english: string) => string
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
