import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../test/renderWithProviders'
import { PlanetaryNavigation } from './PlanetaryNavigation'

describe('PlanetaryNavigation', () => {
  it('lists the seven territories as real anchor links', () => {
    renderWithProviders(<PlanetaryNavigation />)
    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    const links = within(nav).getAllByRole('link')
    expect(links).toHaveLength(7)
    expect(links[2]).toHaveAttribute('href', '#cyberia')
  })

  it('marks only the active territory with aria-current', () => {
    renderWithProviders(<PlanetaryNavigation />, { activeIndex: 3 })
    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    const current = within(nav)
      .getAllByRole('link')
      .filter((link) => link.getAttribute('aria-current') === 'location')
    expect(current).toHaveLength(1)
    expect(current[0]).toHaveTextContent('PROJECTIA')
  })

  it('navigates by scrolling (goTo), never by rotating the planet directly', async () => {
    const user = userEvent.setup()
    const { planet } = renderWithProviders(<PlanetaryNavigation />)
    await user.click(screen.getByRole('link', { name: /NEXORA/ }))
    expect(planet.goTo).toHaveBeenCalledWith('nexora')
  })

  it('switches language from the toggle', async () => {
    const user = userEvent.setup()
    renderWithProviders(<PlanetaryNavigation />)
    await user.click(screen.getByRole('button', { name: 'Switch language to French' }))
    expect(screen.getByRole('navigation', { name: 'Navigation principale' })).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('fr')
    await user.click(screen.getByRole('button', { name: 'Passer en anglais' }))
  })
})
