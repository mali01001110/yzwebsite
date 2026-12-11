import { useReducedMotion } from 'motion/react'

/**
 * `prefers-reduced-motion` as a plain boolean. Motion's hook returns null
 * before it has read the media query; treating that as "no preference" is
 * correct because the first paint is static either way.
 */
export function useReducedMotionPreference(): boolean {
  return useReducedMotion() ?? false
}
