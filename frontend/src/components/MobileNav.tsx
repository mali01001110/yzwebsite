import { useEffect, useId, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { panelSwap, panelSwapReduced } from '../animations/sectionVariants'
import { SPRING, TRANSITION } from '../animations/transitionPresets'
import { TERRITORIES, sectionDomId } from '../data/territories'
import type { TerritoryId } from '../data/territories'
import { usePlanet } from '../hooks/planetContext'
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference'
import { useLanguage } from '../i18n/useLanguage'
import { LanguageToggle } from './LanguageToggle'

/**
 * Tablet/phone navigation (hidden on desktop by CSS): the reference's bottom
 * pill of territories, thumb-reachable and horizontally scrollable, plus a
 * full-list sheet behind a menu button. 44px targets throughout.
 */
export function MobileNav() {
  const { activeIndex, goTo } = usePlanet()
  const { t } = useLanguage()
  const reducedMotion = useReducedMotionPreference()
  const [isOpen, setIsOpen] = useState(false)
  const sheetId = useId()
  const pillRef = useRef<HTMLUListElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  // Keep the active territory visible inside the pill. Scrolls the pill only —
  // `scrollIntoView` here would also move the page.
  useEffect(() => {
    const list = pillRef.current
    const item = list?.children[activeIndex] as HTMLElement | undefined
    if (!list || !item) return
    const left = item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2
    list.scrollTo({ left, behavior: reducedMotion ? 'auto' : 'smooth' })
  }, [activeIndex, reducedMotion])

  useEffect(() => {
    if (!isOpen) return undefined
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setIsOpen(false)
      menuButtonRef.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  const navigate = (event: MouseEvent<HTMLAnchorElement>, id: TerritoryId) => {
    event.preventDefault()
    setIsOpen(false)
    goTo(id)
  }

  return (
    <>
      <button
        ref={menuButtonRef}
        type="button"
        className="mobile-menu-button"
        aria-expanded={isOpen}
        aria-controls={sheetId}
        aria-label={isOpen ? t('Close navigation') : t('Open navigation')}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <m.div
            key="sheet"
            id={sheetId}
            className="mobile-sheet"
            variants={reducedMotion ? panelSwapReduced : panelSwap}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <nav aria-label={t('Main navigation')}>
              <ol className="mobile-sheet__list">
                {TERRITORIES.map((territory, index) => (
                  <li key={territory.id}>
                    <a
                      className={`mobile-sheet__link${index === activeIndex ? ' is-active' : ''}`}
                      href={`#${sectionDomId(territory.id)}`}
                      aria-current={index === activeIndex ? 'location' : undefined}
                      onClick={(event) => navigate(event, territory.id)}
                    >
                      <span className="mobile-sheet__code">{territory.code}</span>
                      <span className="mobile-sheet__name">{t(territory.name)}</span>
                      <span className="mobile-sheet__label">{t(territory.label)}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <LanguageToggle />
          </m.div>
        )}
      </AnimatePresence>

      <nav className="pillnav" aria-label={t('Territory shortcuts')}>
        <ul ref={pillRef} className="pillnav__list">
          {TERRITORIES.map((territory, index) => {
            const isActive = index === activeIndex
            return (
              <li key={territory.id}>
                <a
                  className={`pillnav__link${isActive ? ' is-active' : ''}`}
                  href={`#${sectionDomId(territory.id)}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(event) => navigate(event, territory.id)}
                >
                  {t(territory.name)}
                  {isActive && (
                    <m.span
                      className="pillnav__indicator"
                      layoutId="pillnav-indicator"
                      transition={reducedMotion ? TRANSITION.reduced : SPRING.snappy}
                    />
                  )}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}
