import { useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { ChevronDown, FileText, Maximize2, Target, UserRound } from 'lucide-react'
import resumeScan from '../assets/resume.webp'
import { DURATION, EASE } from '../animations/transitionPresets'
import { ABOUT, COVER_LETTER, PROFILE_ROWS } from '../data/portfolio'
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference'
import { useLanguage } from '../i18n/useLanguage'
import { FloatingPanel } from '../components/FloatingPanel'
import { ImageLightbox } from '../components/ImageLightbox'
import { RevealGroup } from '../components/Reveal'
import { TerritorySection } from '../components/TerritorySection'

/** TERRITORY 02 — NEXUS (about): introduction, background, objectives, profile, resume, cover letter. */
export function NexusSection() {
  const { t } = useLanguage()
  const reducedMotion = useReducedMotionPreference()
  const [isResumeOpen, setResumeOpen] = useState(false)
  const [isLetterOpen, setLetterOpen] = useState(false)

  return (
    <TerritorySection
      territory="nexus"
      title="About me"
      intro="Trained IT professional and software developer."
    >
      <RevealGroup className="panel-grid">
        <FloatingPanel title={t('Background')} icon={<UserRound size={18} />}>
          <ul className="panel__list">
            {[...ABOUT.introduction.slice(1), ...ABOUT.background].map((line) => (
              <li key={line}>{t(line)}</li>
            ))}
          </ul>
        </FloatingPanel>

        <FloatingPanel title={t('Objectives')} icon={<Target size={18} />}>
          <ul className="panel__list">
            {ABOUT.objectives.map((line) => (
              <li key={line}>{t(line)}</li>
            ))}
          </ul>
        </FloatingPanel>

        <FloatingPanel title={t('Profile')} className="panel--wide">
          <dl className="profile">
            {PROFILE_ROWS.map((row) => (
              <div key={row.label} className="profile__row">
                <dt>{t(row.label)}</dt>
                <dd>{t(row.value)}</dd>
              </div>
            ))}
          </dl>
        </FloatingPanel>

        <FloatingPanel title={t('Resume')} icon={<FileText size={18} />}>
          <p className="panel__text">
            {t('Open the resume scan to view the complete education, certifications and professional experience details.')}
          </p>
          <button type="button" className="text-button" onClick={() => setResumeOpen(true)}>
            <Maximize2 size={16} aria-hidden="true" />
            {t('Open resume')}
          </button>
        </FloatingPanel>

        <FloatingPanel title={t('Cover letter')} icon={<FileText size={18} />}>
          <button
            type="button"
            className="text-button"
            aria-expanded={isLetterOpen}
            aria-controls="cover-letter-body"
            onClick={() => setLetterOpen((open) => !open)}
          >
            {isLetterOpen ? t('Hide letter') : t('Read letter')}
            <m.span
              aria-hidden="true"
              animate={{ rotate: isLetterOpen ? 180 : 0 }}
              transition={{ duration: reducedMotion ? 0 : DURATION.fast, ease: EASE.smooth }}
              className="text-button__chevron"
            >
              <ChevronDown size={16} />
            </m.span>
          </button>
          <AnimatePresence initial={false}>
            {isLetterOpen && (
              <m.div
                id="cover-letter-body"
                className="letter"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0.2 : DURATION.normal }}
              >
                {COVER_LETTER.map((line) => (
                  <p key={line}>{t(line)}</p>
                ))}
              </m.div>
            )}
          </AnimatePresence>
        </FloatingPanel>
      </RevealGroup>

      <AnimatePresence>
        {isResumeOpen && (
          <ImageLightbox
            src={resumeScan}
            title={t('Resume')}
            alt={t('Scanned image of resume showing work experience and skills')}
            onClose={() => setResumeOpen(false)}
          />
        )}
      </AnimatePresence>
    </TerritorySection>
  )
}
