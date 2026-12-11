import { useLanguage } from '../i18n/useLanguage'
import { SOCIAL_PROFILES } from '../data/social'
import { ChannelIcon } from './ChannelIcon'

export function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="footer">
      <p className="footer__line">
        © {new Date().getFullYear()} Yann Zakpa — {t('Built by')} mali01001110
      </p>
      <ul className="footer__social">
        {SOCIAL_PROFILES.map((profile) => (
          <li key={profile.kind}>
            <a href={profile.href} target="_blank" rel="noopener noreferrer" aria-label={`${profile.label} (${t('opens in a new tab')})`}>
              <ChannelIcon kind={profile.kind} size={18} />
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
