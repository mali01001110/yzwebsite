import { afterEach, describe, expect, it, vi } from 'vitest'
import { scrollToTerritory } from './navigation'

function mountSection(id: string) {
  document.body.innerHTML = `<section id="${id}"><h2 id="${id}-heading" tabindex="-1">Title</h2></section>`
  const section = document.getElementById(id) as HTMLElement
  const scrollIntoView = vi.fn()
  section.scrollIntoView = scrollIntoView
  return { scrollIntoView, heading: document.getElementById(`${id}-heading`) as HTMLElement }
}

afterEach(() => {
  document.body.innerHTML = ''
  window.history.replaceState(null, '', '/')
})

describe('scrollToTerritory', () => {
  it('scrolls smoothly and moves focus to the section heading', () => {
    const { scrollIntoView, heading } = mountSection('cyberia')
    scrollToTerritory('cyberia', false)
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' })
    expect(heading).toHaveFocus()
    expect(window.location.hash).toBe('#cyberia')
  })

  it('jumps instantly under prefers-reduced-motion', () => {
    const { scrollIntoView } = mountSection('nexora')
    scrollToTerritory('nexora', true)
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'auto', block: 'start' })
  })

  it('does nothing when the section is not in the page', () => {
    expect(() => scrollToTerritory('archivia', false)).not.toThrow()
    expect(window.location.hash).toBe('')
  })
})
