import { useLanguage } from '../i18n/useLanguage'

/** EN/FR switch. A real button with a spoken label naming the destination language. */
export function LanguageToggle() {
  const { language, toggleLanguage, t } = useLanguage()
  const label = language === 'en' ? t('Switch language to French') : t('Switch language to English')
  return (
    <button type="button" className="lang-toggle" onClick={toggleLanguage} aria-label={label} title={label}>
      <span className={language === 'en' ? 'lang-toggle__option is-current' : 'lang-toggle__option'}>EN</span>
      <span className="lang-toggle__divider" aria-hidden="true">/</span>
      <span className={language === 'fr' ? 'lang-toggle__option is-current' : 'lang-toggle__option'}>FR</span>
    </button>
  )
}
