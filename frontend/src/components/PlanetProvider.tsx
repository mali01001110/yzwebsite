import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { transform, useMotionValue, useMotionValueEvent, useScroll, useSpring } from 'motion/react'
import { SPRING } from '../animations/transitionPresets'
import { LONGITUDES, TERRITORIES, sectionDomId } from '../data/territories'
import type { TerritoryId } from '../data/territories'
import { PlanetContext } from '../hooks/planetContext'
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference'
import { useSectionOffsets } from '../hooks/useSectionOffsets'
import { rotationKeyframes, territoryIndexAt } from '../lib/planetMath'
import { scrollToTerritory } from '../lib/navigation'

const SECTION_IDS = TERRITORIES.map((territory) => sectionDomId(territory.id))
const FIRST_LONGITUDE = LONGITUDES[0] ?? 0

type Props = { children: ReactNode }

/**
 * Owns the scroll → planet mapping for the whole page.
 *
 * Scroll position drives a target rotation through piecewise-linear keyframes
 * (hold on each territory, turn between them); a heavily damped spring follows
 * the target so the planet glides rather than ticks. All of that lives in
 * MotionValues — the only React state is the active territory index, which
 * changes at most seven times per pass down the page.
 */
export function PlanetProvider({ children }: Props) {
  const reducedMotion = useReducedMotionPreference()
  const layout = useSectionOffsets(SECTION_IDS)
  const { scrollY, scrollYProgress } = useScroll()

  const keyframes = useMemo(
    () => rotationKeyframes(layout.tops, layout.heights, layout.viewportHeight, LONGITUDES),
    [layout],
  )

  const target = useMotionValue(FIRST_LONGITUDE)
  const smooth = useSpring(target, SPRING.planet)
  /** Reduced motion: the planet snaps from territory to territory, no in-between. */
  const stepped = useMotionValue(FIRST_LONGITUDE)

  const [activeIndex, setActiveIndex] = useState(0)
  const activeRef = useRef(0)

  const sync = useCallback(
    (y: number) => {
      target.set(transform(y, keyframes.input, keyframes.output, { clamp: true }))
      const index = territoryIndexAt(y, layout.tops, layout.viewportHeight)
      if (index !== activeRef.current) {
        activeRef.current = index
        setActiveIndex(index)
        stepped.set(LONGITUDES[index] ?? FIRST_LONGITUDE)
      }
    },
    [keyframes, layout, target, stepped],
  )

  useMotionValueEvent(scrollY, 'change', sync)

  // Layout changes (resize, fonts, images) move the keyframes under a still
  // page — re-sync without waiting for the next scroll event.
  useEffect(() => {
    sync(scrollY.get())
  }, [sync, scrollY])

  // Honour a deep link (#cyberia) once the sections exist.
  useEffect(() => {
    const hash = window.location.hash.slice(1)
    const match = TERRITORIES.find((territory) => sectionDomId(territory.id) === hash)
    if (match) scrollToTerritory(match.id, true)
  }, [])

  const goTo = useCallback((id: TerritoryId) => scrollToTerritory(id, reducedMotion), [reducedMotion])

  const value = useMemo(
    () => ({
      rotation: reducedMotion ? stepped : smooth,
      progress: scrollYProgress,
      activeIndex,
      goTo,
    }),
    [reducedMotion, stepped, smooth, scrollYProgress, activeIndex, goTo],
  )

  return <PlanetContext.Provider value={value}>{children}</PlanetContext.Provider>
}
