import { LazyMotion } from 'motion/react'
import { CursorLayer } from './components/CursorLayer'
import { MobileNav } from './components/MobileNav'
import { PlanetProvider } from './components/PlanetProvider'
import { PlanetStage } from './components/PlanetStage'
import { PlanetaryNavigation } from './components/PlanetaryNavigation'
import { ScrollProgress } from './components/ScrollProgress'
import { SkipLink } from './components/SkipLink'
import { SpaceBackground } from './components/SpaceBackground'
import { TerritoryIndicator } from './components/TerritoryIndicator'
import { useAnalytics } from './hooks/useAnalytics'
import { LanguageProvider } from './i18n/LanguageProvider'
import { ArchiviaSection } from './sections/ArchiviaSection'
import { ContactusSection } from './sections/ContactusSection'
import { CyberiaSection } from './sections/CyberiaSection'
import { NexoraSection } from './sections/NexoraSection'
import { NexusSection } from './sections/NexusSection'
import { OriginSection } from './sections/OriginSection'
import { ProjectiaSection } from './sections/ProjectiaSection'

/**
 * One page, three planes:
 *   fixed scene  — space backdrop + the planet stage (decorative, aria-hidden)
 *   fixed HUD    — navigation, dot rail, territory card
 *   scrolling    — the seven territory sections, in planet order
 * Section order must match TERRITORIES (data/territories.ts): the scroll →
 * rotation keyframes are built from that order.
 *
 * <LazyMotion strict> loads the animation engine after first paint and makes
 * any accidental full 'motion.*' component throw in development, so the
 * bundle cannot silently grow back.
 */
const loadMotionFeatures = () => import('./animations/motionFeatures').then((module) => module.default)

export function App() {
  useAnalytics()
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <LanguageProvider>
        <PlanetProvider>
          <SkipLink />
          <SpaceBackground />
          <PlanetStage />
          <PlanetaryNavigation />
          <MobileNav />
          <ScrollProgress />
          <TerritoryIndicator />
          <CursorLayer />
          <main id="main" className="territories" tabIndex={-1}>
            <OriginSection />
            <NexusSection />
            <CyberiaSection />
            <ProjectiaSection />
            <NexoraSection />
            <ArchiviaSection />
            <ContactusSection />
          </main>
        </PlanetProvider>
      </LanguageProvider>
    </LazyMotion>
  )
}
