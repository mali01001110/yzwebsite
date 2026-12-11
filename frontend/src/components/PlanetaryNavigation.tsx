import type { MouseEvent } from 'react'
import { m } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { SPRING } from '../animations/transitionPresets'
import { TERRITORIES, sectionDomId } from '../data/territories'
import type { TerritoryId } from '../data/territories'
import { usePlanet } from '../hooks/planetContext'
import { useLanguage } from '../i18n/useLanguage'
import { BrandMark } from './BrandMark'
import { LanguageToggle } from './LanguageToggle'

/**
 * Fixed top navigation: brand, the seven territories, language, CTA.
 * Links are real anchors (they work without JS and can be opened in a new
 * tab); the click handler only upgrades them to smooth scrolling + focus.
 * The active underline is one shared `layoutId`, so it glides between items.
 */
export function PlanetaryNavigation() {
  const { activeIndex, goTo } = usePlanet()
  const { t } = useLanguage()

  const handleNavigate = (event: MouseEvent<HTMLAnchorElement>, id: TerritoryId) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
    event.preventDefault()
    goTo(id)
  }

  return (
    <header className="topbar">
      <a className="topbar__brand" href="#origin" onClick={(event) => handleNavigate(event, 'origin')}>
        <BrandMark />
        <span className="topbar__brand-name">Yann Zakpa</span>
      </a>

      <nav className="topbar__nav" aria-label={t('Main navigation')}>
        <ul className="topbar__list">
          {TERRITORIES.map((territory, index) => {
            const isActive = index === activeIndex
            return (
              <li key={territory.id}>
                <a
                  className={`topbar__link${isActive ? ' is-active' : ''}`}
                  href={`#${sectionDomId(territory.id)}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(event) => handleNavigate(event, territory.id)}
                >
                  <span className="topbar__diamond" aria-hidden="true" />
                  <span className="topbar__link-name">{t(territory.name)}</span>
                  <span className="visually-hidden">{` — ${t(territory.label)}`}</span>
                  {isActive && (
                    <m.span className="topbar__underline" layoutId="topbar-underline" transition={SPRING.snappy} />
                  )}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="topbar__actions">
        <LanguageToggle />
        <m.a
          className="button button--ghost button--small topbar__cta"
          href="#nexus"
          onClick={(event) => handleNavigate(event, 'nexus')}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.96 }}
          transition={SPRING.snappy}
        >
          {t('Explore Universe')}
          <ArrowUpRight size={16} aria-hidden="true" />
        </m.a>
      </div>
    </header>
  )
}
