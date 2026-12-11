import { AnimatePresence, m } from 'motion/react'
import { panelSwap, panelSwapReduced } from '../animations/sectionVariants'
import { SPRING } from '../animations/transitionPresets'
import { TERRITORIES, TERRITORY_COUNT } from '../data/territories'
import { usePlanet } from '../hooks/planetContext'
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference'
import { useLanguage } from '../i18n/useLanguage'
import { assetSize } from '../lib/assets'

/**
 * The floating territory card from the reference ("ORIGIN · Home · 01/07").
 * When the territory changes, the card's landmark crossfades to the new
 * region's close-up — the "coordinated views" of the same world, while the
 * planet behind it turns. Announced politely for screen readers.
 *
 * In ORIGIN it floats beside the planet, as in the reference. Everywhere else it
 * docks as a compact strip at the bottom right — floating mid-screen it would
 * sit exactly on the planet's centre, which is where the active landmark is.
 * The move between the two poses is a Motion layout animation.
 */
export function TerritoryIndicator() {
  const { activeIndex } = usePlanet()
  const { t } = useLanguage()
  const reducedMotion = useReducedMotionPreference()
  const territory = TERRITORIES[activeIndex] ?? TERRITORIES[0]
  if (!territory) return null
  const variants = reducedMotion ? panelSwapReduced : panelSwap
  const progress = (activeIndex + 1) / TERRITORY_COUNT
  const docked = activeIndex > 0

  return (
    <m.aside
      layout
      transition={reducedMotion ? { duration: 0 } : SPRING.gentle}
      className={`indicator${docked ? ' indicator--docked' : ''}`}
      aria-live="polite"
      aria-label={t('Current territory')}
    >
      <AnimatePresence mode="wait" initial={false}>
        <m.div key={territory.id} layout="position" className="indicator__body" variants={variants} initial="initial" animate="animate" exit="exit">
          <p className="indicator__name">{t(territory.name)}</p>
          <p className="indicator__label">{t(territory.label)}</p>
          <img
            className="indicator__image"
            src={territory.landmarkSmall}
            alt={t(territory.landmarkAlt)}
            {...assetSize(territory.landmarkSmall)}
            decoding="async"
          />
          <p className="indicator__blurb">{t(territory.blurb)}</p>
        </m.div>
      </AnimatePresence>
      <m.div layout="position" className="indicator__footer">
        <span className="indicator__count">
          {territory.code} / {String(TERRITORY_COUNT).padStart(2, '0')}
        </span>
        <span className="indicator__bar" aria-hidden="true">
          <m.span
            className="indicator__bar-fill"
            initial={false}
            animate={{ scaleX: progress }}
            transition={reducedMotion ? { duration: 0 } : SPRING.gentle}
          />
        </span>
      </m.div>
    </m.aside>
  )
}
