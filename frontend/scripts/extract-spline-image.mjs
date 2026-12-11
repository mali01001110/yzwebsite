#!/usr/bin/env node
/**
 * Extract an AI-generated image from a Spline `2d_export_html` result.
 *
 * Spline's MCP exposes no download URL for its generated assets. The only path
 * to the pixels is `export_html({ inline_images: true })`, which embeds them as
 * a base64 data URI — megabytes of text that must never pass through an
 * agent's context. The harness persists such a result to a JSON file; this
 * script reads that file and writes the decoded image to `assets-src/`, from
 * where `optimize-assets.mjs` takes over.
 *
 * Usage:
 *   node scripts/extract-spline-image.mjs <tool-result.json> <output-name>
 *
 * `<output-name>` is a path relative to `assets-src/` without extension, e.g.
 * `nebula/nebula-a`. The extension is taken from the data URI's MIME type.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const ASSETS_SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'assets-src')
const DATA_URI = /data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/=]+)/
const SAFE_NAME = /^[a-z0-9][a-z0-9/_-]*$/

function fail(message) {
  console.error(`extract-spline-image: ${message}`)
  process.exit(1)
}

async function main() {
  const [inputFile, outputName] = process.argv.slice(2)
  if (!inputFile || !outputName) fail('usage: <tool-result.json> <output-name>')
  // The name becomes a filesystem path: refuse anything that could escape assets-src.
  if (!SAFE_NAME.test(outputName) || outputName.includes('..')) fail(`unsafe output name "${outputName}"`)

  const raw = await readFile(inputFile, 'utf8')
  const match = raw.match(DATA_URI)
  if (!match) fail('no inline image data URI found — was export_html called with inline_images: true?')

  const [, format, base64] = match
  const extension = format === 'jpeg' ? 'jpg' : format
  const target = path.join(ASSETS_SRC, `${outputName}.${extension}`)
  const bytes = Buffer.from(base64, 'base64')

  await mkdir(path.dirname(target), { recursive: true })
  await writeFile(target, bytes)
  console.log(`${path.relative(process.cwd(), target)}  ${(bytes.length / 1024).toFixed(0)} kB`)
}

main().catch((error) => fail(error.message))
