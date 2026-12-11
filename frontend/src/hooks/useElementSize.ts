import { useLayoutEffect, useState } from 'react'
import type { RefObject } from 'react'

export type ElementSize = { width: number; height: number }

/**
 * Size of an element, updated only when it actually resizes — never per frame.
 * The planet needs its pixel diameter to convert degrees into strip offsets.
 */
export function useElementSize(ref: RefObject<HTMLElement | null>): ElementSize {
  const [size, setSize] = useState<ElementSize>({ width: 0, height: 0 })

  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return undefined
    const update = () => {
      // Layout size, not getBoundingClientRect: the planet's ancestors are
      // scaled by transforms, and the strip maths needs the untransformed box.
      const width = element.offsetWidth
      const height = element.offsetHeight
      setSize((previous) =>
        previous.width === width && previous.height === height ? previous : { width, height },
      )
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])

  return size
}
