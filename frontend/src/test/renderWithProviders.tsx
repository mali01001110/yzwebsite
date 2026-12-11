import type { ReactElement } from 'react'
import { render } from '@testing-library/react'
import { motionValue } from 'motion/react'
import { vi } from 'vitest'
import { PlanetContext } from '../hooks/planetContext'
import type { PlanetContextValue } from '../hooks/planetContext'
import { LanguageProvider } from '../i18n/LanguageProvider'

/** Render inside the real LanguageProvider and a controllable planet context. */
export function renderWithProviders(ui: ReactElement, planet: Partial<PlanetContextValue> = {}) {
  const value: PlanetContextValue = {
    rotation: motionValue(0),
    progress: motionValue(0),
    activeIndex: 0,
    goTo: vi.fn(),
    ...planet,
  }
  const result = render(
    <LanguageProvider>
      <PlanetContext.Provider value={value}>{ui}</PlanetContext.Provider>
    </LanguageProvider>,
  )
  return { ...result, planet: value }
}
