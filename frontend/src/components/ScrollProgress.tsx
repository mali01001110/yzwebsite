import type { MouseEvent } from 'react'
import { m, useSpring } from 'motion/react'
import { SPRING } from '../animations/transitionPresets'
import { TERRITORIES, sectionDomId } from '../data/territories'
import { usePlanet } from '../hooks/planetContext'
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference'
import { useLanguage } from '../i18n/useLanguage'

/**
 * The right-hand dot rail: one stop per territory, with a cyan progress line
 * scaled by scroll progress (a transform, so it never triggers layout).
 */
export function ScrollProgress() {
  const { activeIndex, progress, goTo } = usePlanet()
  const { t } = useLanguage()
  const reducedMotion = useReducedMotionPreference()
  const smoothProgress = useSpring(progress, SPRING.planet)
  const scaleY = reducedMotion ? progress : smoothProgress

  return (
    <nav className="rail" aria-label={t('Exploration progress')}>
      <div className="rail__track" aria-hidden="true">
        <m.div className="rail__fill" style={{ scaleY }} />
      </div>
      <ol className="rail__list">
        {TERRITORIES.map((territory, index) => {
          const isActive = index === activeIndex
          return (
            <li key={territory.id}>
              <a
                className={`rail__stop${isActive ? ' is-active' : ''}${index < activeIndex ? ' is-visited' : ''}`}
                href={`#${sectionDomId(territory.id)}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(event: MouseEvent<HTMLAnchorElement>) => {
                  event.preventDefault()
                  goTo(territory.id)
                }}
              >
                <span className="rail__dot" aria-hidden="true" />
                <span className="rail__tooltip">
                  {territory.code} · {t(territory.name)}
                </span>
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
