import { useMemo } from 'react'
import type { CSSProperties } from 'react'

type Props = { count: number }

/**
 * A few slow-floating motes. Pure CSS keyframes (animations.css): decorative,
 * cheap, and switched off by the reduced-motion media query with no JS.
 */
export function CosmicDust({ count }: Props) {
  const motes = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => {
        // Golden-angle spacing scatters motes evenly without a random source.
        const angle = index * 137.508
        return {
          left: `${(angle * 0.37) % 100}%`,
          top: `${(angle * 0.61) % 100}%`,
          delay: `${-(index * 1.7) % 18}s`,
          duration: `${16 + (index % 5) * 3}s`,
        }
      }),
    [count],
  )

  return (
    <div className="dust" aria-hidden="true">
      {motes.map((mote, index) => (
        <span
          key={index}
          className="dust__mote"
          style={{ left: mote.left, top: mote.top, animationDelay: mote.delay, animationDuration: mote.duration } as CSSProperties}
        />
      ))}
    </div>
  )
}
