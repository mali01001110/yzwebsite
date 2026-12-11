import { m } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { siGithub } from 'simple-icons'
import { revealItem, revealItemReduced } from '../animations/sectionVariants'
import { SPRING } from '../animations/transitionPresets'
import { COVER_FALLBACK } from '../data/projects'
import type { Project } from '../data/projects'
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference'
import { useLanguage } from '../i18n/useLanguage'
import { assetOr, assetSize } from '../lib/assets'
import { BrandIcon } from './BrandIcon'

type Props = { project: Project; onOpen: (project: Project) => void }

/**
 * A project card. The title is a button that opens the detail dialog; the
 * GitHub link is a separate real link. Keeping them as siblings (not a
 * card-sized button wrapping a link) avoids nested interactive elements.
 */
export function ProjectCard({ project, onOpen }: Props) {
  const { t } = useLanguage()
  const reducedMotion = useReducedMotionPreference()
  const cover = assetOr(project.cover, COVER_FALLBACK)

  return (
    <m.li
      className={`project-card${project.featured ? ' project-card--featured' : ''}`}
      variants={reducedMotion ? revealItemReduced : revealItem}
      whileHover={reducedMotion ? undefined : { y: -6 }}
      transition={SPRING.gentle}
    >
      <div className="project-card__media">
        <img src={cover} alt="" loading="lazy" decoding="async" {...assetSize(cover)} />
        {project.featured && <span className="project-card__badge">{t('Featured')}</span>}
      </div>
      <div className="project-card__body">
        <p className="project-card__tagline">{t(project.tagline)}</p>
        <h3 className="project-card__name">
          <button type="button" className="project-card__open" onClick={() => onOpen(project)}>
            {project.name}
            <ArrowUpRight size={18} aria-hidden="true" />
          </button>
        </h3>
        <p className="project-card__description">{t(project.description)}</p>
        <ul className="chips" aria-label={t('Technologies')}>
          {project.stack.map((item) => (
            <li key={item} className="chip">
              {item}
            </li>
          ))}
        </ul>
        <a className="project-card__repo" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
          <BrandIcon icon={siGithub} size={16} />
          {t('Source on GitHub')}
          <span className="visually-hidden">{` — ${project.name} (${t('opens in a new tab')})`}</span>
        </a>
      </div>
    </m.li>
  )
}
