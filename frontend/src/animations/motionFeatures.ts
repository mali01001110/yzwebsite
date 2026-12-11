import { domMax } from 'motion/react'

/**
 * Motion's animation features, loaded lazily by <LazyMotion> in App.tsx.
 * `domMax` (not `domAnimation`) because the site uses layout animations —
 * `layoutId` underlines and the docking territory card. Splitting this out
 * keeps ~25 kB gzip of animation engine off the critical path: the page paints
 * first, then the features arrive and enable animation.
 */
export default domMax
