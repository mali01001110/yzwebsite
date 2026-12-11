import { usePlanet } from '../hooks/planetContext'
import { MEDIA, useMediaQuery } from '../hooks/useMediaQuery'
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference'
import { CosmicDust } from './CosmicDust'
import { NebulaLayer } from './NebulaLayer'
import { StarField } from './StarField'

/**
 * The deep-space backdrop: midnight gradient, nebula plates, three star
 * layers and drifting dust. Fixed behind everything; purely decorative, so the
 * whole tree is hidden from assistive technology.
 *
 * Mobile gets a lighter sky (fewer stars, smaller plates, no dust) — a
 * deliberately simpler scene, not the desktop one scaled down.
 */
export function SpaceBackground() {
  const { progress } = usePlanet()
  const reducedMotion = useReducedMotionPreference()
  const mobile = useMediaQuery(MEDIA.mobile)
  const compact = useMediaQuery(MEDIA.compact)
  const parallax = !reducedMotion && !mobile

  return (
    <div className="space" aria-hidden="true">
      <div className="space__gradient" />
      <NebulaLayer progress={progress} parallax={parallax} compact={compact} />
      <StarField progress={progress} density={mobile ? 0.45 : 1} parallax={parallax} />
      {!compact && <CosmicDust count={22} />}
      <div className="space__vignette" />
    </div>
  )
}
