import { Suspense, lazy } from 'react'
import { MEDIA, useMediaQuery } from '../hooks/useMediaQuery'

// Its own chunk: touch visitors never download it, and on desktop it arrives
// after first paint, like the Motion features in App.tsx.
const StarCursor = lazy(() => import('./StarCursor').then((module) => ({ default: module.StarCursor })))

/** Mounts the star cursor for a mouse or trackpad only; touch and pen keep their native behaviour. */
export function CursorLayer() {
  const finePointer = useMediaQuery(MEDIA.finePointer)
  if (!finePointer) return null
  return (
    <Suspense fallback={null}>
      <StarCursor />
    </Suspense>
  )
}
