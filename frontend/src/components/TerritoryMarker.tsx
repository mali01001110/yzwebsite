import { m, useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'
import { markerPing } from '../animations/planetVariants'
import type { Territory } from '../data/territories'
import { useLanguage } from '../i18n/useLanguage'
import { projectMarker } from '../lib/planetMath'

type Props = {
  territory: Territory
  rotation: MotionValue<number>
  size: number
  isActive: boolean
  animate: boolean
  onSelect: () => void
}

/**
 * A landmark pin glued to the planet surface. Its position is derived from the
 * same rotation value as the texture, through the same linear mapping, so the
 * pin never slides off its landmark (lib/planetMath.ts).
 *
 * Pins are a pointer shortcut only: they duplicate the top navigation, which
 * is the accessible route, so they are hidden from assistive tech and the tab
 * order instead of adding seven moving tab stops.
 */
export function TerritoryMarker({ territory, rotation, size, isActive, animate, onSelect }: Props) {
  const { t } = useLanguage()
  const { longitude, latitude } = territory
  const x = useTransform(rotation, (value) => projectMarker(longitude, latitude, value, size).x)
  const opacity = useTransform(rotation, (value) => projectMarker(longitude, latitude, value, size).opacity)
  const pointerEvents = useTransform(opacity, (value) => (value > 0.4 ? 'auto' : 'none'))
  const { y } = projectMarker(longitude, latitude, 0, size)

  return (
    <m.button
      type="button"
      className={`marker${isActive ? ' marker--active' : ''}`}
      style={{ x, y, opacity, pointerEvents }}
      onClick={onSelect}
      tabIndex={-1}
      aria-hidden="true"
    >
      <span className="marker__dot">
        <m.span
          className="marker__ping"
          variants={markerPing}
          initial="idle"
          animate={isActive && animate ? 'active' : 'idle'}
        />
      </span>
      <span className="marker__label">{t(territory.name)}</span>
    </m.button>
  )
}
