import { describe, expect, it } from 'vitest'
import {
  TILE_RATIO,
  projectMarker,
  rotationKeyframes,
  stripOffset,
  stripTop,
  territoryIndexAt,
  wrapDegrees,
} from './planetMath'

const DISC = 600
const TILE = DISC * TILE_RATIO

describe('wrapDegrees', () => {
  it.each([
    [0, 0],
    [179, 179],
    [180, -180],
    [-181, 179],
    [540, -180],
    [-725, -5],
  ])('wraps %d to %d', (input, expected) => {
    expect(wrapDegrees(input)).toBeCloseTo(expected)
  })
})

describe('stripOffset', () => {
  it('always lands in (-tile, 0], which a two-tile strip covers', () => {
    for (let rotation = -720; rotation <= 720; rotation += 7.3) {
      const offset = stripOffset(rotation, DISC)
      expect(offset).toBeLessThanOrEqual(0)
      expect(offset).toBeGreaterThan(-TILE)
      // The strip (two tiles wide) must still cover the whole disc.
      expect(offset + 2 * TILE).toBeGreaterThanOrEqual(DISC)
    }
  })

  it('puts the requested longitude at the disc centre', () => {
    const rotation = 109.4
    const offset = stripOffset(rotation, DISC)
    const longitudeX = offset + (rotation / 360) * TILE
    // Either copy of the tile may be the one under the centre.
    const atCentre = [longitudeX, longitudeX + TILE].some((x) => Math.abs(x - DISC / 2) < 1e-6)
    expect(atCentre).toBe(true)
  })

  it('is periodic over a full turn — no seam jump when wrapping 360°', () => {
    expect(stripOffset(10, DISC)).toBeCloseTo(stripOffset(370, DISC))
  })
})

describe('stripTop', () => {
  it('centres the equator vertically', () => {
    const top = stripTop(DISC)
    const tileHeight = TILE / 2
    expect(top + tileHeight / 2).toBeCloseTo(DISC / 2)
  })
})

describe('projectMarker', () => {
  it('places the facing territory at the centre, fully visible', () => {
    const marker = projectMarker(54.7, 0, 54.7, DISC)
    expect(marker.x).toBeCloseTo(0)
    expect(marker.y).toBeCloseTo(0)
    expect(marker.opacity).toBe(1)
  })

  it('moves with the texture: same linear mapping as the strip', () => {
    const marker = projectMarker(30, 0, 0, DISC)
    expect(marker.x).toBeCloseTo((30 / 360) * TILE)
  })

  it('puts northern latitudes above the equator', () => {
    expect(projectMarker(0, 34, 0, DISC).y).toBeLessThan(0)
    expect(projectMarker(0, -40, 0, DISC).y).toBeGreaterThan(0)
  })

  it('hides markers before they reach the limb or the far side', () => {
    expect(projectMarker(90, 0, 0, DISC).opacity).toBe(0)
    expect(projectMarker(180, 0, 0, DISC).opacity).toBe(0)
  })

  it('takes the short way round the globe', () => {
    // 350° seen from 10° is 20° to the west, not 340° to the east.
    expect(projectMarker(350, 0, 10, DISC).x).toBeCloseTo((-20 / 360) * TILE)
  })
})

describe('rotationKeyframes', () => {
  const tops = [0, 900, 1800, 3600]
  const heights = [900, 900, 1800, 900]
  const longitudes = [0, 50, 100, 150]

  it('produces strictly increasing input positions', () => {
    const { input } = rotationKeyframes(tops, heights, 900, longitudes)
    for (let index = 1; index < input.length; index += 1) {
      expect(input[index]).toBeGreaterThan(input[index - 1] ?? -Infinity)
    }
  })

  it('holds each longitude for a stretch (two keyframes per territory)', () => {
    const { output } = rotationKeyframes(tops, heights, 900, longitudes)
    expect(output).toEqual([0, 0, 50, 50, 100, 100, 150, 150])
  })

  it('stays valid when sections are not measured yet (all zero)', () => {
    const { input } = rotationKeyframes([0, 0, 0], [0, 0, 0], 0, [0, 1, 2])
    expect(new Set(input).size).toBe(input.length)
  })
})

describe('territoryIndexAt', () => {
  const tops = [0, 900, 1800]

  it('returns the section crossing the focus line', () => {
    expect(territoryIndexAt(0, tops, 900)).toBe(0)
    expect(territoryIndexAt(600, tops, 900)).toBe(1)
    expect(territoryIndexAt(5000, tops, 900)).toBe(2)
  })
})
