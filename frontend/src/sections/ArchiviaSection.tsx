import { useState } from 'react'
import type { ReactNode } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { Award, GraduationCap } from 'lucide-react'
import { cardsContainer } from '../animations/sectionVariants'
import { CERTIFICATIONS, EDUCATION } from '../data/certifications'
import type { Credential } from '../data/certifications'
import { useLanguage } from '../i18n/useLanguage'
import { CredentialCard } from '../components/CredentialCard'
import { ImageLightbox } from '../components/ImageLightbox'
import { TerritorySection } from '../components/TerritorySection'

type GroupProps = { title: string; icon: ReactNode; items: readonly Credential[]; onView: (item: Credential) => void }

function CredentialGroup({ title, icon, items, onView }: GroupProps) {
  const { t } = useLanguage()
  return (
    <div className="credential-group">
      <h3 className="credential-group__title">
        <span aria-hidden="true">{icon}</span>
        {t(title)}
      </h3>
      <m.ul
        className="credential-grid"
        variants={cardsContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {items.map((item) => (
          <CredentialCard key={item.id} credential={item} onView={onView} />
        ))}
      </m.ul>
    </div>
  )
}

/** TERRITORY 06 — ARCHIVIA (certifications + education), each backed by its scan. */
export function ArchiviaSection() {
  const { t } = useLanguage()
  const [viewing, setViewing] = useState<Credential | null>(null)

  return (
    <TerritorySection
      territory="archivia"
      title="Certifications & education"
      intro="Verified credentials and academic record, each with the original document."
      wide
    >
      <CredentialGroup title="Certifications" icon={<Award size={20} />} items={CERTIFICATIONS} onView={setViewing} />
      <CredentialGroup title="Education" icon={<GraduationCap size={20} />} items={EDUCATION} onView={setViewing} />

      <AnimatePresence>
        {viewing && (
          <ImageLightbox
            key={viewing.id}
            src={viewing.scan}
            title={t(viewing.title)}
            alt={`${t(viewing.description)} — ${viewing.issuer}, ${viewing.year}`}
            onClose={() => setViewing(null)}
          />
        )}
      </AnimatePresence>
    </TerritorySection>
  )
}
