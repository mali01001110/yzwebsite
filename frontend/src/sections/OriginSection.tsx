import type { MouseEvent } from 'react'
import { m } from 'motion/react'
import { ChevronDown, CodeXml, Mouse, Orbit } from 'lucide-react'
import { revealContainer, revealItem, revealItemReduced } from '../animations/sectionVariants'
import { DURATION, EASE } from '../animations/transitionPresets'
import { HERO, IDENTITY } from '../data/portfolio'
import { headingDomId, sectionDomId } from '../data/territories'
import type { TerritoryId } from '../data/territories'
import { usePlanet } from '../hooks/planetContext'
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference'
import { useLanguage } from '../i18n/useLanguage'
import { ButtonLink } from '../components/Button'

/**
 * TERRITORY 01 — ORIGIN (home). The reference hero: eyebrow, the gradient
 * headline, role, introduction, two CTAs and the scroll cue. Animates on load
 * (not on scroll) because it is the first thing on screen.
 */
export function OriginSection() {
  const { t } = useLanguage()
  const { goTo } = usePlanet()
  const reducedMotion = useReducedMotionPreference()
  const item = reducedMotion ? revealItemReduced : revealItem

  const jump = (event: MouseEvent<HTMLAnchorElement>, id: TerritoryId) => {
    event.preventDefault()
    goTo(id)
  }

  return (
    <section id={sectionDomId('origin')} className="territory territory--origin" aria-labelledby={headingDomId('origin')}>
      <m.div className="hero" variants={revealContainer} initial="hidden" animate="visible">
        <m.p className="hero__eyebrow" variants={item}>
          {t(HERO.eyebrow)}
        </m.p>
        <m.h1 id={headingDomId('origin')} className="hero__title" tabIndex={-1} variants={item}>
          {/* A proper name, so it skips translate(). The space keeps the accessible name "Yann Zakpa". */}
          <span className="hero__line">{IDENTITY.givenName}</span>{' '}
          <span className="hero__line">
            <span className="hero__accent">{IDENTITY.familyName}</span>
          </span>
        </m.h1>
        <m.p className="hero__role" variants={item}>
          {t(IDENTITY.title)}
        </m.p>
        <m.p className="hero__intro" variants={item}>
          {t(HERO.intro)}
        </m.p>
        <m.div className="hero__actions" variants={item}>
          <ButtonLink href="#nexus" icon={<Orbit size={20} />} onClick={(event) => jump(event, 'nexus')}>
            {t(HERO.primaryCta)}
          </ButtonLink>
          <ButtonLink href="#projectia" variant="ghost" icon={<CodeXml size={20} />} onClick={(event) => jump(event, 'projectia')}>
            {t(HERO.secondaryCta)}
          </ButtonLink>
        </m.div>
      </m.div>

      <a className="scroll-cue" href="#nexus" onClick={(event) => jump(event, 'nexus')}>
        <Mouse size={26} aria-hidden="true" />
        <span>{t(HERO.scrollCue)}</span>
        <m.span
          className="scroll-cue__chevron"
          aria-hidden="true"
          animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: DURATION.crawl * 1.6, ease: EASE.inOut, repeat: Infinity }}
        >
          <ChevronDown size={18} />
        </m.span>
      </a>

      <p className="status-badge">
        <span className="status-badge__pulse" aria-hidden="true" />
        <span className="status-badge__text">
          <span className="status-badge__label">{t(HERO.status)}</span>
          <span className="status-badge__value">{t(HERO.statusValue)}</span>
        </span>
      </p>
    </section>
  )
}
