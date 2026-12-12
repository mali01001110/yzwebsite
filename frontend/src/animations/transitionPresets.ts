import type { Transition } from 'motion/react'

/**
 * The single source of motion timing (ECC motion-foundations). Components
 * never write a duration, easing or spring inline: they pick a preset here, so
 * the whole site keeps one motion language and can be retuned in one place.
 */
export const DURATION = {
  instant: 0.08,
  fast: 0.18,
  normal: 0.35,
  slow: 0.6,
  crawl: 1.0,
} as const

export const EASE = {
  /** Decelerating — the default for anything entering. */
  smooth: [0.22, 1, 0.36, 1],
  /** Symmetric — for things that move between two resting places. */
  inOut: [0.65, 0, 0.35, 1],
  linear: [0, 0, 1, 1],
} as const satisfies Record<string, [number, number, number, number]>

export const SPRING = {
  /** Buttons, pills, active indicators. */
  snappy: { type: 'spring', stiffness: 420, damping: 34, mass: 0.8 },
  /** Panels and cards settling into place. */
  gentle: { type: 'spring', stiffness: 160, damping: 26 },
  /**
   * The planet following the scroll position. Heavily damped on purpose: a
   * body this large must never overshoot or wobble when the visitor stops.
   */
  planet: { stiffness: 55, damping: 22, mass: 1.1, restDelta: 0.01 },
} as const

export const STAGGER = {
  /** ECC motion-patterns: 50–100ms between siblings. */
  items: 0.07,
  cards: 0.09,
} as const

/** The star cursor (components/StarCursor.tsx). */
export const CURSOR = {
  /** One full turn every six seconds: alive, never busy. */
  spin: { duration: DURATION.crawl * 6, ease: EASE.linear, repeat: Infinity },
  twinkle: { duration: DURATION.crawl * 1.6, ease: EASE.inOut, repeat: Infinity },
  /** Long enough that the trail reads as a tail, not a flicker. */
  sparkle: { duration: DURATION.crawl * 1.4, ease: EASE.smooth },
  /** Showing and hiding the star (entering a text field, leaving the window). */
  fade: { duration: DURATION.fast, ease: EASE.smooth },
  /** Reduced motion: state changes land at once, with no spring. */
  snap: { duration: 0 },
} as const satisfies Record<string, Transition>

/**
 * Trail geometry, in CSS pixels. A fixed pool is recycled, so a fast flick
 * never creates DOM nodes; the spawn distance keeps the trail empty at rest.
 */
export const TRAIL = {
  poolSize: 36,
  spawnDistance: 10,
  drift: 26,
} as const

export const TRANSITION = {
  enter: { duration: DURATION.slow, ease: EASE.smooth },
  /** Exits are shorter than entrances (make-interfaces-feel-better). */
  exit: { duration: DURATION.fast, ease: EASE.inOut },
  fade: { duration: DURATION.normal, ease: EASE.smooth },
  /** The only transition allowed under prefers-reduced-motion. */
  reduced: { duration: 0.2, ease: EASE.linear },
} as const satisfies Record<string, Transition>
