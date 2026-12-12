import { useCallback, useSyncExternalStore } from 'react'

/** Live result of a CSS media query. */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    [query],
  )
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  )
}

/** Breakpoints, mirrored in the CSS media queries (styles/layout.css). */
export const MEDIA = {
  mobile: '(max-width: 640px)',
  compact: '(max-width: 1024px)',
  /** A mouse or trackpad: the only devices that get the star cursor. */
  finePointer: '(hover: hover) and (pointer: fine)',
} as const
