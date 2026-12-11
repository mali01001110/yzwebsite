import { useCallback, useEffect } from 'react'
import { apiUrl } from '../lib/apiUrl'

/**
 * Served by Django from the analytics app's static files. Loaded at runtime
 * rather than bundled so a tracking change never requires rebuilding and
 * recommitting `dist`. The beacon itself records the initial pageview and
 * follows history/hash changes (analytics/static/analytics/beacon.js), so this
 * hook only has to load it and expose its API. See ADR 0001.
 */
const BEACON_SRC = apiUrl('/static/analytics/beacon.js')

type AnalyticsMethod = 'track' | 'trackPageview' | 'identify'
type AnalyticsApi = Partial<Record<AnalyticsMethod, (...args: unknown[]) => void>>

declare global {
  interface Window {
    analytics?: AnalyticsApi
  }
}

/** Calls made before the script loads are replayed once it does. */
const pendingCalls: Array<[AnalyticsMethod, unknown[]]> = []
let loadPromise: Promise<void> | null = null

function loadBeacon(): Promise<void> {
  if (loadPromise) return loadPromise
  loadPromise = new Promise((resolve) => {
    if (window.analytics) {
      resolve()
      return
    }
    const script = document.createElement('script')
    script.src = BEACON_SRC
    script.async = true
    script.addEventListener('load', () => {
      // The beacon installs a no-op API on DNT/GPC, so this is safe to replay.
      pendingCalls.splice(0).forEach(([method, args]) => window.analytics?.[method]?.(...args))
      resolve()
    })
    // A blocked script must not leave callers waiting forever.
    script.addEventListener('error', () => resolve())
    document.head.appendChild(script)
  })
  return loadPromise
}

function call(method: AnalyticsMethod, ...args: unknown[]): void {
  const handler = window.analytics?.[method]
  if (handler) handler(...args)
  else pendingCalls.push([method, args])
}

export function useAnalytics() {
  useEffect(() => {
    void loadBeacon()
  }, [])

  const track = useCallback((name: string, props?: Record<string, unknown>) => call('track', name, props), [])
  return { track }
}
