import { useRef } from 'react'
import { m } from 'motion/react'
import { SPRING, TRANSITION } from '../animations/transitionPresets'
import { TERRITORIES } from '../data/territories'
import type { PlanetPlacement } from '../data/territories'
import { usePlanet } from '../hooks/planetContext'
import { useElementSize } from '../hooks/useElementSize'
import { MEDIA, useMediaQuery } from '../hooks/useMediaQuery'
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference'
import { MainPlanet } from './MainPlanet'

/**
 * Tablet and phone placements. On small screens the planet parks near the top
 * and sits behind the content at reduced opacity — content first, planet as
 * atmosphere — instead of shrinking the desktop composition.
 */
const COMPACT_HOME: PlanetPlacement = { x: 0, y: -14, scale: 1, opacity: 0.95 }
const COMPACT_CONTENT: PlanetPlacement = { x: 18, y: -26, scale: 0.9, opacity: 0.42 }

function placementFor(index: number, compact: boolean): PlanetPlacement {
  if (compact) return index === 0 ? COMPACT_HOME : COMPACT_CONTENT
  return TERRITORIES[index]?.placement ?? COMPACT_HOME
}

/** Thin orbital ellipses from the reference composition. Decorative. */
function Orbits() {
  return (
    <svg className="orbits" viewBox="0 0 1000 1000" aria-hidden="true">
      <ellipse cx="500" cy="560" rx="560" ry="150" transform="rotate(-12 500 560)" />
      <ellipse cx="500" cy="560" rx="690" ry="205" transform="rotate(-12 500 560)" />
    </svg>
  )
}

/**
 * The fixed planetary scene: planet and orbits. The planet glides to a
 * per-territory placement when the active territory changes — a discrete
 * animation between seven resting poses, so it uses a spring on transform and
 * opacity only, never layout properties.
 */
export function PlanetStage() {
  const { rotation, activeIndex, goTo } = usePlanet()
  const reducedMotion = useReducedMotionPreference()
  const compact = useMediaQuery(MEDIA.compact)
  const mobile = useMediaQuery(MEDIA.mobile)
  const anchorRef = useRef<HTMLDivElement>(null)
  const { width } = useElementSize(anchorRef)
  const placement = placementFor(activeIndex, compact)

  return (
    <div className="stage" aria-hidden="true">
      <m.div
        className="stage__body"
        initial={false}
        animate={{
          x: `${placement.x}vw`,
          y: `${placement.y}vh`,
          scale: placement.scale,
          opacity: placement.opacity,
        }}
        transition={reducedMotion ? TRANSITION.reduced : SPRING.gentle}
      >
        <div ref={anchorRef} className="stage__anchor">
          {!mobile && <Orbits />}
          <MainPlanet
            size={width}
            rotation={rotation}
            activeIndex={activeIndex}
            lowDetail={mobile}
            animate={!reducedMotion}
            onSelectTerritory={(index) => {
              const territory = TERRITORIES[index]
              if (territory) goTo(territory.id)
            }}
          />
        </div>
      </m.div>
    </div>
  )
}
