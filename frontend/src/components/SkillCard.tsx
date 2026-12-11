import { m } from 'motion/react'
import { revealItem, revealItemReduced } from '../animations/sectionVariants'
import { SPRING } from '../animations/transitionPresets'
import type { Skill } from '../data/skills'
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference'
import { useLanguage } from '../i18n/useLanguage'
import { BrandIcon } from './BrandIcon'

type Props = { skill: Skill }

/** One technology. Lifts on hover; the name is the content, the icon decoration. */
export function SkillCard({ skill }: Props) {
  const { t } = useLanguage()
  const reducedMotion = useReducedMotionPreference()
  const Glyph = skill.glyph
  return (
    <m.li
      className="skill-card"
      variants={reducedMotion ? revealItemReduced : revealItem}
      whileHover={reducedMotion ? undefined : { y: -4 }}
      transition={SPRING.snappy}
    >
      <span className="skill-card__icon">
        {skill.brand ? <BrandIcon icon={skill.brand} /> : Glyph ? <Glyph size={22} aria-hidden="true" /> : null}
      </span>
      <span className="skill-card__name">{t(skill.name)}</span>
    </m.li>
  )
}
