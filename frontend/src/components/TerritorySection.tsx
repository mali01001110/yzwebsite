import type { ReactNode } from 'react'
import { headingDomId, sectionDomId, territoryById } from '../data/territories'
import type { TerritoryId } from '../data/territories'
import { useLanguage } from '../i18n/useLanguage'
import { RevealGroup, RevealItem } from './Reveal'

type Props = {
  territory: TerritoryId
  title: string
  intro?: string
  /** Wider content column, for grids (projects, skills). */
  wide?: boolean
  children: ReactNode
}

/**
 * The frame every territory section shares: anchor id, territory eyebrow,
 * focusable heading (navigation moves focus here), optional intro. Sections
 * only supply their content, so all seven read as regions of one world.
 */
export function TerritorySection({ territory, title, intro, wide = false, children }: Props) {
  const { t } = useLanguage()
  const data = territoryById(territory)
  const headingId = headingDomId(territory)

  return (
    <section id={sectionDomId(territory)} className={`territory territory--${territory}`} aria-labelledby={headingId}>
      <div className={`territory__content${wide ? ' territory__content--wide' : ''}`}>
        <RevealGroup className="territory__header">
          <RevealItem as="p" className="territory__eyebrow">
            <span className="territory__code">{data.code}</span>
            <span>{t(data.name)}</span>
            <span className="territory__eyebrow-sep" aria-hidden="true" />
            <span className="territory__eyebrow-label">{t(data.label)}</span>
          </RevealItem>
          <RevealItem as="header">
            <h2 id={headingId} className="territory__title" tabIndex={-1}>
              {t(title)}
            </h2>
          </RevealItem>
          {intro && (
            <RevealItem as="p" className="territory__intro">
              {t(intro)}
            </RevealItem>
          )}
        </RevealGroup>
        {children}
      </div>
    </section>
  )
}
