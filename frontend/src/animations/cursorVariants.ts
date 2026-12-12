import type { Variants } from 'motion/react'
import { CURSOR } from './transitionPresets'

/** The glint rays turn slowly while the page is visible and motion is allowed. */
export const starSpin: Variants = {
  rest: { rotate: 0, transition: CURSOR.snap },
  spin: { rotate: [0, 360], transition: CURSOR.spin },
}

/** The halo behind the star breathes, so a still pointer still twinkles. */
export const starTwinkle: Variants = {
  rest: { opacity: 0.8, scale: 1, transition: CURSOR.snap },
  twinkle: { opacity: [0.55, 1, 0.55], scale: [0.85, 1.15, 0.85], transition: CURSOR.twinkle },
}
