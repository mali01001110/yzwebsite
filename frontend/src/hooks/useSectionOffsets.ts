import { useLayoutEffect, useState } from 'react'

export type SectionLayout = {
  tops: number[]
  heights: number[]
  viewportHeight: number
}

function measure(ids: readonly string[]): SectionLayout {
  const scrollTop = window.scrollY
  const tops: number[] = []
  const heights: number[] = []
  ids.forEach((id, index) => {
    const element = document.getElementById(id)
    if (!element) {
      // Unmounted section: keep the arrays monotonic so the keyframes stay valid.
      tops.push((tops[index - 1] ?? 0) + 1)
      heights.push(1)
      return
    }
    const rect = element.getBoundingClientRect()
    tops.push(rect.top + scrollTop)
    heights.push(rect.height)
  })
  return { tops, heights, viewportHeight: window.innerHeight }
}

/**
 * Document offsets of the territory sections. Re-measured when the page
 * resizes (fonts loading, images arriving, viewport changes) — React state
 * changes a handful of times per visit, never per scroll frame.
 */
export function useSectionOffsets(ids: readonly string[]): SectionLayout {
  const [layout, setLayout] = useState<SectionLayout>(() => ({
    tops: ids.map((_, index) => index),
    heights: ids.map(() => 1),
    viewportHeight: 1,
  }))

  useLayoutEffect(() => {
    const update = () => setLayout(measure(ids))
    update()
    const observer = new ResizeObserver(update)
    observer.observe(document.body)
    window.addEventListener('resize', update)
    void document.fonts?.ready.then(update)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [ids])

  return layout
}
