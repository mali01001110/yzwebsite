import type { Variants } from 'motion/react'
import { EASE, DURATION } from './transitionPresets'

/** The planet's halo breathes very slowly; one cycle is ~8 seconds. */
export const haloBreath: Variants = {
  rest: { opacity: 0.85, scale: 1 },
  breathe: {
    opacity: [0.85, 1, 0.85],
    scale: [1, 1.015, 1],
    transition: { duration: DURATION.crawl * 8, ease: EASE.inOut, repeat: Infinity },
  },
}

/** Active territory marker: a soft repeating ping, never a bounce. */
export const markerPing: Variants = {
  idle: { scale: 1, opacity: 0 },
  active: {
    scale: [1, 2.4],
    opacity: [0.7, 0],
    transition: { duration: DURATION.crawl * 1.8, ease: EASE.smooth, repeat: Infinity },
  },
}
