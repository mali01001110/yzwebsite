import { createContext, useContext } from 'react'
import type { MotionValue } from 'motion/react'
import type { TerritoryId } from '../data/territories'

export type PlanetContextValue = {
  /** Degrees of longitude currently facing the viewer. The ONLY rotation source. */
  rotation: MotionValue<number>
  /** 0→1 progress through the whole page, for progress indicators. */
  progress: MotionValue<number>
  /** Index of the territory whose section owns the focus line. */
  activeIndex: number
  goTo: (id: TerritoryId) => void
}

export const PlanetContext = createContext<PlanetContextValue | null>(null)

export function usePlanet(): PlanetContextValue {
  const context = useContext(PlanetContext)
  if (!context) throw new Error('usePlanet must be used within a PlanetProvider')
  return context
}
