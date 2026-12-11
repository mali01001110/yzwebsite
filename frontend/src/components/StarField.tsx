import { useMemo } from 'react'
import { m, useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'

type Layer = { count: number; size: number; depth: number; className: string }

const LAYERS: readonly Layer[] = [
  { count: 260, size: 1, depth: 30, className: 'starfield__layer starfield__layer--far' },
  { count: 110, size: 1.5, depth: 70, className: 'starfield__layer starfield__layer--mid' },
  { count: 40, size: 2, depth: 130, className: 'starfield__layer starfield__layer--near' },
]

/** Deterministic PRNG (mulberry32): the sky is identical on every visit and every render. */
function seededRandom(seed: number): () => number {
  let state = seed
  return () => {
    state |= 0
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * One element per layer, with every star a `box-shadow`. Hundreds of stars
 * cost three composited layers instead of hundreds of DOM nodes. Positions are
 * in vw/vh over a field taller than the viewport, so parallax never reveals
 * an empty edge.
 */
function buildShadows(count: number, seed: number): string {
  const random = seededRandom(seed)
  const stars: string[] = []
  for (let index = 0; index < count; index += 1) {
    const x = (random() * 100).toFixed(2)
    const y = (random() * 160).toFixed(2)
    // Mostly white, about one in five lavender — never cyan or blue: those
    // are reserved for interface accents.
    const tint = random() < 0.2 ? 'rgba(var(--rgb-lavender), 0.9)' : 'rgba(var(--rgb-ink), 0.85)'
    stars.push(`${x}vw ${y}vh 0 0 ${tint}`)
  }
  return stars.join(', ')
}

type Props = {
  progress: MotionValue<number>
  density: number
  parallax: boolean
}

function StarLayer({ layer, index, progress, density, parallax }: Props & { layer: Layer; index: number }) {
  const shadows = useMemo(
    () => buildShadows(Math.round(layer.count * density), 7919 * (index + 1)),
    [layer.count, density, index],
  )
  const y = useTransform(progress, [0, 1], [0, parallax ? -layer.depth : 0])
  return (
    <m.div
      className={layer.className}
      style={{ y, width: layer.size, height: layer.size, boxShadow: shadows }}
    />
  )
}

export function StarField({ progress, density, parallax }: Props) {
  return (
    <div className="starfield" aria-hidden="true">
      {LAYERS.map((layer, index) => (
        <StarLayer
          key={layer.className}
          layer={layer}
          index={index}
          progress={progress}
          density={density}
          parallax={parallax}
        />
      ))}
    </div>
  )
}
