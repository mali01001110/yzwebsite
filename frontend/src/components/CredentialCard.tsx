import { m } from 'motion/react'
import { Maximize2 } from 'lucide-react'
import { revealItem, revealItemReduced } from '../animations/sectionVariants'
import { SPRING } from '../animations/transitionPresets'
import type { Credential } from '../data/certifications'
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference'
import { useLanguage } from '../i18n/useLanguage'

type Props = { credential: Credential; onView: (credential: Credential) => void }

/** A certificate or diploma, with its scan one click away. Crystal sheen on hover (CSS). */
export function CredentialCard({ credential, onView }: Props) {
  const { t } = useLanguage()
  const reducedMotion = useReducedMotionPreference()
  return (
    <m.li
      className="credential"
      variants={reducedMotion ? revealItemReduced : revealItem}
      whileHover={reducedMotion ? undefined : { y: -4 }}
      transition={SPRING.gentle}
    >
      <span className="credential__code">{credential.code}</span>
      <h3 className="credential__title">{t(credential.title)}</h3>
      <p className="credential__description">{t(credential.description)}</p>
      <dl className="credential__meta">
        <div>
          <dt>{t('Issuer')}</dt>
          <dd>{credential.issuer}</dd>
        </div>
        <div>
          <dt>{t('Year')}</dt>
          <dd>{credential.year}</dd>
        </div>
      </dl>
      <button type="button" className="credential__view" onClick={() => onView(credential)}>
        <Maximize2 size={16} aria-hidden="true" />
        {t('View document')}
        <span className="visually-hidden">{` — ${t(credential.title)}`}</span>
      </button>
    </m.li>
  )
}
