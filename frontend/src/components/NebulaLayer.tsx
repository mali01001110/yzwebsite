import { m, useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'
import { assetSize } from '../lib/assets'

type Props = { progress: MotionValue<number>; parallax: boolean; compact: boolean }

/**
 * Two generated nebula plates. The bright one frames the composition from the
 * edges (as in the reference); the faint one adds depth in the middle. They
 * drift at different rates as the visitor scrolls — the cheapest convincing
 * parallax there is: two transforms on two images.
 */
export function NebulaLayer({ progress, parallax, compact }: Props) {
  const primary = compact ? '/assets/nebula/nebula-a-sm.webp' : '/assets/nebula/nebula-a.webp'
  const haze = compact ? '/assets/nebula/nebula-b-sm.webp' : '/assets/nebula/nebula-b.webp'
  const primaryY = useTransform(progress, [0, 1], ['0%', parallax ? '-6%' : '0%'])
  const hazeY = useTransform(progress, [0, 1], ['0%', parallax ? '-12%' : '0%'])
  const hazeX = useTransform(progress, [0, 1], ['0%', parallax ? '4%' : '0%'])

  return (
    <div className="nebula" aria-hidden="true">
      <m.img
        className="nebula__plate nebula__plate--haze"
        src={haze}
        alt=""
        {...assetSize(haze)}
        style={{ y: hazeY, x: hazeX }}
        decoding="async"
      />
      <m.img
        className="nebula__plate nebula__plate--primary"
        src={primary}
        alt=""
        {...assetSize(primary)}
        style={{ y: primaryY }}
        decoding="async"
      />
    </div>
  )
}
