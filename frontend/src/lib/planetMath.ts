/**
 * Pure geometry for the 2D planet. No React, no DOM — so every rule that makes
 * the illusion work is unit-tested in isolation (planetMath.test.ts).
 *
 * Model: the planet is a disc of diameter D showing a horizontal strip of the
 * equirectangular panorama. The panorama tile is `TILE_RATIO × D` wide (and
 * half that tall), so the disc shows ~360/TILE_RATIO degrees of longitude at
 * once. Rotating the planet is translating that strip; a static shading layer
 * on top turns the translation into the look of a turning sphere.
 */

/**
 * Panorama tile width as a multiple of the disc diameter. A real sphere's
 * surface moves at πR/90 px per degree at its centre (TILE_RATIO = π). 2.1 is a
 * deliberate compromise: the disc shows ~170° of longitude and almost the full
 * latitude range, so whole continents read as a globe rather than a zoomed-in
 * map, while the limb shading hides the edge smear.
 */
export const TILE_RATIO = 2.1

/** Fraction of the viewport, measured from the top, that counts as "here". */
export const FOCUS_LINE = 0.45

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

/** Wrap any angle into [-180, 180). */
export function wrapDegrees(degrees: number): number {
  return ((((degrees + 180) % 360) + 360) % 360) - 180
}

/**
 * Horizontal translation of the panorama strip that puts `rotation` (degrees
 * of longitude) at the centre of a disc of diameter `discSize`. The result is
 * always in (-tile, 0], which a strip of two tiles covers completely.
 */
export function stripOffset(rotation: number, discSize: number): number {
  const tile = discSize * TILE_RATIO
  const raw = discSize / 2 - (rotation / 360) * tile
  const wrapped = raw - tile * Math.ceil(raw / tile)
  return wrapped === 0 ? 0 : wrapped
}

/** Vertical translation that centres the equator in the disc. */
export function stripTop(discSize: number): number {
  return discSize / 2 - (discSize * TILE_RATIO) / 4
}

export type MarkerProjection = {
  /** Offset from the disc centre, px. */
  x: number
  y: number
  /** 1 at the centre of the visible face, fading to 0 before the limb. */
  opacity: number
}

/**
 * Where a surface point appears on the disc. Uses the SAME linear mapping as
 * the texture strip (not true orthographic projection), so a marker stays
 * glued to the landmark it labels wherever the planet is turned.
 */
export function projectMarker(
  longitude: number,
  latitude: number,
  rotation: number,
  discSize: number,
): MarkerProjection {
  const tile = discSize * TILE_RATIO
  const x = (wrapDegrees(longitude - rotation) / 360) * tile
  const y = -(latitude / 180) * (tile / 2)
  const radius = discSize / 2
  const distance = Math.hypot(x, y) / radius
  // Fully visible inside 70% of the radius, gone by 95%: markers must never
  // sit on the dark limb, where they would float off the visible surface.
  const opacity = clamp((0.95 - distance) / 0.25, 0, 1)
  return { x, y, opacity }
}

/**
 * Keyframes mapping scroll position to rotation. Each territory holds its
 * longitude while its section crosses the focus line, and the planet turns
 * between territories during the gap. Returns strictly increasing input
 * positions, as `useTransform` requires.
 *
 * `sectionTops` are document offsets of each territory section;
 * `sectionHeights` their heights.
 */
export function rotationKeyframes(
  sectionTops: readonly number[],
  sectionHeights: readonly number[],
  viewportHeight: number,
  longitudes: readonly number[],
): { input: number[]; output: number[] } {
  const input: number[] = []
  const output: number[] = []
  const focus = viewportHeight * FOCUS_LINE
  let last = -Infinity

  sectionTops.forEach((top, index) => {
    const height = sectionHeights[index] ?? viewportHeight
    const longitude = longitudes[index] ?? 0
    // Arrive a little after the section reaches the focus line, leave a little
    // before it does — the turn happens across the boundary between sections.
    const arrive = Math.max(top - focus + height * 0.12, last + 1)
    const leave = Math.max(top - focus + height * 0.78, arrive + 1)
    input.push(arrive, leave)
    output.push(longitude, longitude)
    last = leave
  })

  return { input, output }
}

/** Index of the territory whose section currently owns the focus line. */
export function territoryIndexAt(
  scrollY: number,
  sectionTops: readonly number[],
  viewportHeight: number,
): number {
  const focus = scrollY + viewportHeight * FOCUS_LINE
  let active = 0
  sectionTops.forEach((top, index) => {
    if (top <= focus) active = index
  })
  return active
}
