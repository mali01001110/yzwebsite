import { useId } from 'react'
import { ExternalLink } from 'lucide-react'
import { siGithub } from 'simple-icons'
import { COVER_FALLBACK } from '../data/projects'
import type { Project } from '../data/projects'
import { useLanguage } from '../i18n/useLanguage'
import { assetOr, assetSize } from '../lib/assets'
import { BrandIcon } from './BrandIcon'
import { ButtonLink } from './Button'
import { Dialog } from './Dialog'

type Props = { project: Project; onClose: () => void }

/** Project detail overlay. A live-demo link appears only when one is on record. */
export function ProjectDialog({ project, onClose }: Props) {
  const { t } = useLanguage()
  const titleId = useId()
  const cover = assetOr(project.cover, COVER_FALLBACK)

  return (
    <Dialog labelledBy={titleId} onClose={onClose} className="dialog--project">
      <img className="dialog__cover" src={cover} alt="" {...assetSize(cover)} />
      <p className="dialog__eyebrow">{t(project.tagline)}</p>
      <h3 id={titleId} className="dialog__title">
        {project.name}
      </h3>
      <p className="dialog__text">{t(project.description)}</p>
      <ul className="chips" aria-label={t('Technologies')}>
        {project.stack.map((item) => (
          <li key={item} className="chip">
            {item}
          </li>
        ))}
      </ul>
      <div className="dialog__actions">
        <ButtonLink href={project.repoUrl} external icon={<BrandIcon icon={siGithub} size={18} />}>
          {t('Source on GitHub')}
        </ButtonLink>
        {project.liveUrl && (
          <ButtonLink href={project.liveUrl} external variant="ghost" icon={<ExternalLink size={18} />}>
            {t('Live demo')}
          </ButtonLink>
        )}
      </div>
    </Dialog>
  )
}
