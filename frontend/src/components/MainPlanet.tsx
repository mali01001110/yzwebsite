import { m, useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'
import { TERRITORIES } from '../data/territories'
import { stripOffset, stripTop, TILE_RATIO } from '../lib/planetMath'
import { TerritoryMarker } from './TerritoryMarker'

type Props = {
  size: number
  rotation: MotionValue<number>
  activeIndex: number
  /** Mobile: drop the lights layer and use the half-size panorama. */
  lowDetail: boolean
  animate: boolean
  onSelectTerritory: (index: number) => void
}

/**
 * The planet. Strictly 2D: a circular mask over a horizontal strip of two
 * panorama tiles moved with `translateX`, plus static light.
 *
 * Layer order inside the disc, bottom to top:
 *   1. surface strip      — the panorama, moved by rotation
 *   2. lights strip       — city lights only, `screen`-blended, same offset
 *   3. shade              — terminator + limb darkening. LOAD-BEARING: without
 *                           it the strip reads as a porthole over a sliding
 *                           map instead of a turning sphere (CLAUDE.md §5)
 *   4. rim                — the thin lit atmosphere edge
 * The halo sits outside the mask so it can bloom into space.
 */
export function MainPlanet({ size, rotation, activeIndex, lowDetail, animate, onSelectTerritory }: Props) {
  const x = useTransform(rotation, (value) => stripOffset(value, size))
  if (size <= 0) return null

  const tile = Math.round(size * TILE_RATIO)
  const tileHeight = Math.round(tile / 2)
  // Pick the panorama by the pixels it will actually cover on this screen.
  const devicePixels = tile * (typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1)
  const surface = lowDetail || devicePixels < 1300 ? '/assets/planet/surface-1024.webp' : '/assets/planet/surface-2048.webp'
  const stripStyle = { x, width: tile * 2, height: tileHeight, top: stripTop(size) }

  return (
    <div className="planet" style={{ width: size, height: size }}>
      <div className="planet__halo" />
      <div className="planet__disc">
        <m.div className="planet__strip" style={stripStyle}>
          {[0, 1].map((copy) => (
            <img
              key={copy}
              src={surface}
              alt=""
              width={tile}
              height={tileHeight}
              fetchPriority={copy === 0 ? 'high' : 'auto'}
              decoding="async"
            />
          ))}
        </m.div>
        {!lowDetail && (
          <m.div className="planet__strip planet__strip--lights" style={stripStyle}>
            {[0, 1].map((copy) => (
              <img key={copy} src="/assets/planet/lights-2048.webp" alt="" width={tile} height={tileHeight} decoding="async" />
            ))}
          </m.div>
        )}
        <div className="planet__shade" />
        <div className="planet__rim" />
      </div>
      <div className="planet__markers">
        {TERRITORIES.map((territory, index) => (
          <TerritoryMarker
            key={territory.id}
            territory={territory}
            rotation={rotation}
            size={size}
            isActive={index === activeIndex}
            animate={animate}
            onSelect={() => onSelectTerritory(index)}
          />
        ))}
      </div>
    </div>
  )
}
