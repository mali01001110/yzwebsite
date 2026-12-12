import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { animate, m, useMotionValue } from 'motion/react'
import type { MotionValue } from 'motion/react'
import { starSpin, starTwinkle } from '../animations/cursorVariants'
import { CURSOR, SPRING, TRAIL } from '../animations/transitionPresets'
import { usePageVisible } from '../hooks/usePageVisible'
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference'

type CursorMode = 'hidden' | 'idle' | 'hover' | 'text'

/**
 * Text fields hand the pointer back to the native caret; interactive elements
 * grow the star. Keep TEXT_ENTRY in step with the cursor rules in
 * styles/components.css, which restore the native cursor over the same fields.
 */
const TEXT_ENTRY = 'input, textarea, select, [contenteditable]'
const INTERACTIVE = 'a[href], button, [role="button"], label, summary'
const HOVER_SCALE = 1.45
/** Successive sparkles drift a golden angle apart, so the trail scatters evenly without a random source. */
const GOLDEN_ANGLE_RAD = 2.39996
/** Four hair-thin tapered glints crossing the core (viewBox 0 0 32 32). */
const RAY_PATH = 'M16 0L16.7 16L16 32L15.3 16ZM0 16L16 15.3L32 16L16 16.7Z'

function modeFor(target: EventTarget | null): CursorMode {
  if (!(target instanceof Element)) return 'idle'
  if (target.closest(TEXT_ENTRY)) return 'text'
  if (target.closest(INTERACTIVE)) return 'hover'
  return 'idle'
}

function sparkleTransform(x: number, y: number, scale: number, rotate: number): string {
  return `translate(${x}px, ${y}px) scale(${scale}) rotate(${rotate}deg)`
}

/** Adds a class to <html> while mounted: the native cursor is hidden only once the star exists. */
function useRootClass(className: string) {
  useEffect(() => {
    const root = document.documentElement
    root.classList.add(className)
    return () => root.classList.remove(className)
  }, [className])
}

/**
 * Pins the star to the mouse by writing MotionValues straight from the event,
 * with no spring: a pointer that lags behind the hand feels broken. React state
 * changes only when the discrete mode does, never once per move.
 */
function usePointerTracking(
  x: MotionValue<number>,
  y: MotionValue<number>,
  onMove: (pointerX: number, pointerY: number) => void,
): CursorMode {
  const [mode, setMode] = useState<CursorMode>('hidden')
  const modeRef = useRef<CursorMode>('hidden')
  const onMoveRef = useRef(onMove)
  useEffect(() => {
    onMoveRef.current = onMove
  }, [onMove])

  useEffect(() => {
    const changeMode = (next: CursorMode) => {
      if (modeRef.current === next) return
      modeRef.current = next
      setMode(next)
    }
    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      x.set(event.clientX)
      y.set(event.clientY)
      const next = modeFor(event.target)
      changeMode(next)
      if (next !== 'text') onMoveRef.current(event.clientX, event.clientY)
    }
    // A null relatedTarget means the pointer left the window itself.
    const handleOut = (event: PointerEvent) => {
      if (event.relatedTarget === null) changeMode('hidden')
    }
    window.addEventListener('pointermove', handleMove, { passive: true })
    window.addEventListener('pointerout', handleOut)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerout', handleOut)
    }
  }, [x, y])

  return mode
}

/**
 * Recycles a fixed pool of sparkle elements. Each spawn restarts one element's
 * transform/opacity animation, so a fast flick costs no new DOM nodes and no
 * React renders.
 */
function useSparkleTrail(enabled: boolean) {
  const trailRef = useRef<HTMLDivElement>(null)
  const spawnCount = useRef(0)
  const lastSpawn = useRef<{ x: number; y: number } | null>(null)

  const spawn = useCallback(
    (pointerX: number, pointerY: number) => {
      if (!enabled) return
      const previous = lastSpawn.current
      if (previous && Math.hypot(pointerX - previous.x, pointerY - previous.y) < TRAIL.spawnDistance) return
      lastSpawn.current = { x: pointerX, y: pointerY }

      const count = spawnCount.current
      spawnCount.current = count + 1
      const sparkle = trailRef.current?.children[count % TRAIL.poolSize]
      if (!(sparkle instanceof HTMLElement)) return

      const angle = count * GOLDEN_ANGLE_RAD
      const driftX = pointerX + Math.cos(angle) * TRAIL.drift
      const driftY = pointerY + Math.sin(angle) * TRAIL.drift
      animate(
        sparkle,
        {
          transform: [sparkleTransform(pointerX, pointerY, 1, 0), sparkleTransform(driftX, driftY, 0, 90)],
          // Holds brightness through mid-life so the tail stays long, then fades.
          opacity: [1, 0.85, 0],
        },
        CURSOR.sparkle,
      )
    },
    [enabled],
  )

  return { trailRef, spawn }
}

/**
 * A round blue star (a glowing orb crossed by four glint rays) that replaces
 * the mouse pointer, sheds a sparkle trail as it moves, and twinkles at rest
 * while its rays turn. Mounted only for fine pointers (CursorLayer).
 * Decorative: the real cursor semantics stay with the elements underneath,
 * since the layer never takes pointer events.
 *
 * Reduced motion keeps a static star that still follows the mouse (tracking is
 * the pointer's job, not decoration) and drops the trail, spin and twinkle.
 */
export function StarCursor() {
  const reducedMotion = useReducedMotionPreference()
  const pageVisible = usePageVisible()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const { trailRef, spawn } = useSparkleTrail(!reducedMotion)
  const mode = usePointerTracking(x, y, spawn)
  const gradientId = useId()
  useRootClass('has-star-cursor')

  const shown = mode === 'idle' || mode === 'hover'
  const loops = shown && pageVisible && !reducedMotion

  return (
    <div className="star-cursor" data-mode={mode} aria-hidden="true">
      <div ref={trailRef} className="star-cursor__trail">
        {Array.from({ length: TRAIL.poolSize }, (_, index) => (
          <span key={index} className="star-cursor__sparkle" />
        ))}
      </div>
      <m.div
        className="star-cursor__pointer"
        style={{ x, y }}
        initial={false}
        animate={{ opacity: shown ? 1 : 0 }}
        transition={CURSOR.fade}
      >
        <m.div
          className="star-cursor__body"
          initial={false}
          animate={{ scale: mode === 'hover' ? HOVER_SCALE : 1 }}
          transition={reducedMotion ? CURSOR.snap : SPRING.snappy}
        >
          <m.span className="star-cursor__halo" variants={starTwinkle} initial="rest" animate={loops ? 'twinkle' : 'rest'} />
          <m.svg className="star-cursor__rays" viewBox="0 0 32 32" variants={starSpin} initial="rest" animate={loops ? 'spin' : 'rest'}>
            <path d={RAY_PATH} />
          </m.svg>
          {/* The orb is round, so only the rays spin; the core stays put. */}
          <svg className="star-cursor__core" viewBox="0 0 32 32">
            <defs>
              <radialGradient id={gradientId}>
                <stop offset="0%" className="star-cursor__stop star-cursor__stop--core" />
                <stop offset="45%" className="star-cursor__stop star-cursor__stop--mid" />
                <stop offset="100%" className="star-cursor__stop star-cursor__stop--edge" />
              </radialGradient>
            </defs>
            <circle cx="16" cy="16" r="6.5" fill={`url(#${gradientId})`} />
          </svg>
        </m.div>
      </m.div>
    </div>
  )
}
