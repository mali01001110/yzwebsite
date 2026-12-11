#!/usr/bin/env node
/**
 * Turn raw generated artwork in `assets-src/` into the optimised files the
 * site serves from `public/assets/`, and regenerate `src/data/assetManifest.ts`
 * so every <img> can carry real width/height (no layout shift).
 *
 * Run from `frontend/`:  npm run assets
 *
 * Every step is deterministic, so re-running after replacing a source image is
 * always safe. Sources that do not exist yet are skipped with a warning rather
 * than failing the whole run — the art arrives in batches.
 */
import { existsSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SRC = path.join(ROOT, 'assets-src')
const OUT = path.join(ROOT, 'public', 'assets')
const MANIFEST = path.join(ROOT, 'src', 'data', 'assetManifest.ts')

const WEBP = { quality: 82, effort: 6 }
/** Fraction of the panorama width cross-faded to hide the 0°/360° seam. */
const SEAM_FRACTION = 0.06

const TERRITORY_IDS = ['origin', 'nexus', 'cyberia', 'projectia', 'nexora', 'archivia', 'contactus']
const PROJECT_SLUGS = [
  'ovg-library', 'pc-paradis', 'smartonedl', 'smartonenote', 'servo-jeu-web',
  'portfolio-y2k', 'yzwebsite', 'aetherium-celeste', 'lyons-gallery',
]

const manifest = {}

function findSource(relativeBase) {
  for (const extension of ['png', 'jpg', 'webp']) {
    const candidate = path.join(SRC, `${relativeBase}.${extension}`)
    if (existsSync(candidate)) return candidate
  }
  return null
}

async function write(pipeline, relativeOut) {
  const target = path.join(OUT, relativeOut)
  await mkdir(path.dirname(target), { recursive: true })
  const info = await pipeline.webp(WEBP).toFile(target)
  manifest[`/assets/${relativeOut.replaceAll('\\', '/')}`] = { width: info.width, height: info.height }
  console.log(`  ${relativeOut}  ${info.width}×${info.height}  ${(info.size / 1024).toFixed(0)} kB`)
  return info
}

/**
 * Make a panorama wrap. The leading strip is blended toward the trailing strip
 * that precedes it on the globe, then the trailing strip is dropped — so the
 * new right edge flows straight into the new left edge. The ~6% horizontal
 * squeeze this introduces is undone by the final resize and is far below what
 * the eye can see on a sphere.
 */
async function wrapSeam(input, width, height) {
  const { data, info } = await sharp(input)
    .resize(width, height, { fit: 'fill' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  const channels = info.channels
  const band = Math.round(width * SEAM_FRACTION)
  const keptWidth = width - band
  const out = Buffer.alloc(keptWidth * height * channels)

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < keptWidth; x += 1) {
      const target = (y * keptWidth + x) * channels
      const own = (y * width + x) * channels
      if (x >= band) {
        data.copy(out, target, own, own + channels)
        continue
      }
      // Smoothstep rather than linear: a linear ramp leaves a faint visible
      // edge where its slope changes abruptly at both ends of the band.
      const t = x / band
      const weight = t * t * (3 - 2 * t)
      const wrapped = (y * width + (keptWidth + x)) * channels
      for (let c = 0; c < channels; c += 1) {
        out[target + c] = Math.round(data[own + c] * weight + data[wrapped + c] * (1 - weight))
      }
    }
  }
  return sharp(out, { raw: { width: keptWidth, height, channels } }).resize(width, height, { fit: 'fill' })
}

/**
 * The city lights are already painted into the surface as saturated cyan. Pulling
 * them into their own black-backed layer lets the page brighten the active
 * territory's lights with a cheap `opacity` change under `mix-blend-mode:
 * screen`, instead of animating a filter over the whole planet.
 */
async function extractLights(surfacePipeline) {
  const { data, info } = await surfacePipeline.clone().raw().toBuffer({ resolveWithObject: true })
  const out = Buffer.alloc(data.length)
  for (let i = 0; i < data.length; i += info.channels) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    const cyanness = Math.min(g, b) - r
    if (cyanness > 40 && g > 120) {
      const strength = Math.min(1, (cyanness - 40) / 90)
      out[i] = Math.round(r * strength)
      out[i + 1] = Math.round(g * strength)
      out[i + 2] = Math.round(b * strength)
    }
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: info.channels } })
}

async function processPlanet() {
  const source = findSource('planet/surface-edit-sq')
  if (!source) return console.warn('! planet surface source missing — skipped')
  console.log('planet')
  const surface = await wrapSeam(source, 2048, 1024)
  const surfaceBuffer = await surface.png().toBuffer()
  await write(sharp(surfaceBuffer), 'planet/surface-2048.webp')
  await write(sharp(surfaceBuffer).resize(1024, 512), 'planet/surface-1024.webp')
  const lights = await extractLights(sharp(surfaceBuffer))
  await write(lights, 'planet/lights-2048.webp')
}

async function processSimple(group, names, width, height, mobileWidth) {
  console.log(group)
  for (const name of names) {
    const source = findSource(`${group}/${name}`)
    if (!source) {
      console.warn(`! ${group}/${name} source missing — skipped`)
      continue
    }
    await write(sharp(source).resize(width, height, { fit: 'cover' }), `${group}/${name}.webp`)
    if (mobileWidth) {
      const mobileHeight = Math.round((height / width) * mobileWidth)
      await write(sharp(source).resize(mobileWidth, mobileHeight, { fit: 'cover' }), `${group}/${name}-sm.webp`)
    }
  }
}

async function writeManifest() {
  const entries = Object.entries(manifest)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, { width, height }]) => `  '${key}': { width: ${width}, height: ${height} },`)
  const source = `/**
 * GENERATED by scripts/optimize-assets.mjs — do not edit by hand.
 * Intrinsic sizes of every optimised image, so <img> elements reserve their
 * box before the bytes arrive and the page never shifts (CLS).
 */
export type AssetSize = { width: number; height: number }

export const ASSET_SIZES = {
${entries.join('\n')}
} as const satisfies Record<string, AssetSize>

export type AssetPath = keyof typeof ASSET_SIZES
`
  await writeFile(MANIFEST, source)
  console.log(`manifest  ${entries.length} entries → src/data/assetManifest.ts`)
}

await processPlanet()
await processSimple('nebula', ['nebula-a', 'nebula-b'], 1920, 1080, 960)
await processSimple('territories', TERRITORY_IDS, 1200, 800, 600)
await processSimple('projects', PROJECT_SLUGS, 960, 600, null)
await writeManifest()
