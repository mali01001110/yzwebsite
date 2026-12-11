import { headingDomId, sectionDomId } from '../data/territories'
import type { TerritoryId } from '../data/territories'

/**
 * Bring a territory into view. Scrolling is the only thing that turns the
 * planet, so navigation never touches rotation: it scrolls, and the scroll
 * mapping does the rest (CLAUDE.md §5 — a second writer shows up as jitter).
 *
 * Focus moves to the section heading so keyboard and screen-reader users land
 * where sighted users are looking. `preventScroll` stops the focus call from
 * cancelling the smooth scroll.
 */
export function scrollToTerritory(id: TerritoryId, reducedMotion: boolean): void {
  const section = document.getElementById(sectionDomId(id))
  if (!section) return
  section.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
  document.getElementById(headingDomId(id))?.focus({ preventScroll: true })
  // Shareable deep links; the analytics beacon also records the change.
  window.history.replaceState(null, '', `#${sectionDomId(id)}`)
}
