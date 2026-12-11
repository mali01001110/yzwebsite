import { ASSET_SIZES } from '../data/assetManifest'
import type { AssetSize } from '../data/assetManifest'

/** Intrinsic size of a generated asset, or undefined if it is not in the manifest. */
export function assetSize(path: string): AssetSize | undefined {
  return (ASSET_SIZES as Record<string, AssetSize>)[path]
}

/**
 * `path` when the optimised file exists, otherwise `fallback`. Asking the
 * manifest instead of waiting for an <img> 404 means a not-yet-exported image
 * never costs a failed request or a flash of broken-image icon.
 */
export function assetOr(path: string, fallback: string): string {
  return assetSize(path) ? path : fallback
}
