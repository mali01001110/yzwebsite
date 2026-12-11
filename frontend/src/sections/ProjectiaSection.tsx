import { useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { siGithub } from 'simple-icons'
import { cardsContainer } from '../animations/sectionVariants'
import { PROJECTS } from '../data/projects'
import type { Project } from '../data/projects'
import { GITHUB_PROFILE } from '../data/social'
import { useLanguage } from '../i18n/useLanguage'
import { BrandIcon } from '../components/BrandIcon'
import { ButtonLink } from '../components/Button'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectDialog } from '../components/ProjectDialog'
import { TerritorySection } from '../components/TerritorySection'

/** TERRITORY 04 — PROJECTIA (projects). Cards stagger in; details open in a dialog. */
export function ProjectiaSection() {
  const { t } = useLanguage()
  const [openProject, setOpenProject] = useState<Project | null>(null)

  return (
    <TerritorySection
      territory="projectia"
      title="Projects"
      intro="Here are some of the projects I've been working on. Check out the repositories below on GitHub to explore the code."
      wide
    >
      <m.ul
        className="projects"
        variants={cardsContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
      >
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={setOpenProject} />
        ))}
      </m.ul>

      <div className="projects__more">
        <ButtonLink href={GITHUB_PROFILE} external variant="ghost" icon={<BrandIcon icon={siGithub} size={18} />}>
          {t('All repositories on GitHub')}
        </ButtonLink>
      </div>

      <AnimatePresence>
        {openProject && <ProjectDialog key={openProject.id} project={openProject} onClose={() => setOpenProject(null)} />}
      </AnimatePresence>
    </TerritorySection>
  )
}
