import type { Variants } from 'motion/react'
import { STAGGER, TRANSITION } from './transitionPresets'

/**
 * Variants for content entering as its territory scrolls into view. Each has
 * a `reduced` twin: under prefers-reduced-motion nothing travels, it only fades.
 */
export const revealContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: STAGGER.items } },
}

export const revealItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: TRANSITION.enter },
}

export const revealItemReduced: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: TRANSITION.reduced },
}

export const cardsContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: STAGGER.cards } },
}

export const panelSwap: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: TRANSITION.enter },
  exit: { opacity: 0, y: -8, transition: TRANSITION.exit },
}

export const panelSwapReduced: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: TRANSITION.reduced },
  exit: { opacity: 0, transition: TRANSITION.reduced },
}
