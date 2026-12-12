import { useRef } from 'react'
import { m, useScroll, useSpring } from 'motion/react'
import { Briefcase } from 'lucide-react'
import { SPRING } from '../animations/transitionPresets'
import { EXPERIENCE } from '../data/experience'
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference'
import { useLanguage } from '../i18n/useLanguage'
import { RevealGroup, RevealItem } from '../components/Reveal'
import { TerritorySection } from '../components/TerritorySection'

/**
 * TERRITORY 05 — NEXORA (experience). A vertical timeline whose spine draws
 * itself (SVG pathLength) as the section scrolls through the viewport.
 */
export function NexoraSection() {
  const { t } = useLanguage()
  const reducedMotion = useReducedMotionPreference()
  const timelineRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 85%', 'end 55%'] })
  const drawn = useSpring(scrollYProgress, SPRING.planet)

  return (
    <TerritorySection territory="nexora" title="Experience" intro="Roles held, in the order they happened.">
      <div ref={timelineRef} className="timeline">
        <svg className="timeline__spine" viewBox="0 0 2 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M1 0 V100" className="timeline__spine-track" />
          <m.path d="M1 0 V100" className="timeline__spine-line" style={{ pathLength: reducedMotion ? 1 : drawn }} />
        </svg>
        <RevealGroup as="ol" className="timeline__list">
          {EXPERIENCE.map((entry) => (
            <RevealItem as="li" key={entry.id} className="timeline__item">
              <span className={`timeline__node${entry.current ? ' is-current' : ''}`} aria-hidden="true">
                <Briefcase size={16} />
              </span>
              <article className="panel timeline__card">
                <p className="timeline__period">
                  {t(entry.period)}
                  {entry.current && <span className="timeline__now">{t('Current')}</span>}
                </p>
                <h3 className="timeline__role">{t(entry.role)}</h3>
                <p className="timeline__company">
                  {t(entry.company)}
                  {entry.location && ` · ${entry.location}`}
                </p>
                {entry.summary && <p className="timeline__summary">{t(entry.summary)}</p>}
                <ul className="chips" aria-label={t('Focus areas')}>
                  {entry.tags.map((tag) => (
                    <li key={tag} className="chip">
                      {t(tag)}
                    </li>
                  ))}
                </ul>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </TerritorySection>
  )
}
