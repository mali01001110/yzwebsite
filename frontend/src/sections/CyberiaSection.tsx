import { useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { cardsContainer, panelSwap, panelSwapReduced } from '../animations/sectionVariants'
import { SPRING, TRANSITION } from '../animations/transitionPresets'
import { SKILL_CATEGORIES } from '../data/skills'
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference'
import { useLanguage } from '../i18n/useLanguage'
import { RevealGroup, RevealItem } from '../components/Reveal'
import { SkillCard } from '../components/SkillCard'
import { TerritorySection } from '../components/TerritorySection'

/**
 * TERRITORY 03 — CYBERIA (skills). Category tabs follow the WAI-ARIA tabs
 * pattern: arrow keys move between tabs, only the selected tab is in the tab
 * order, and the panel is labelled by its tab.
 */
export function CyberiaSection() {
  const { t } = useLanguage()
  const reducedMotion = useReducedMotionPreference()
  const baseId = useId()
  const [selected, setSelected] = useState(0)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const category = SKILL_CATEGORIES[selected] ?? SKILL_CATEGORIES[0]
  if (!category) return null

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = SKILL_CATEGORIES.length - 1
    const moves: Record<string, number> = {
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    }
    const next = moves[event.key]
    if (next === undefined) return
    event.preventDefault()
    setSelected(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <TerritorySection
      territory="cyberia"
      title="Technical skills"
      intro="The languages, frameworks and tools I build and support systems with."
      wide
    >
      <RevealGroup className="skills">
        <RevealItem>
          <div className="tabs" role="tablist" aria-label={t('Skill categories')}>
            {SKILL_CATEGORIES.map((item, index) => {
              const isSelected = index === selected
              return (
                <button
                  key={item.id}
                  ref={(element) => {
                    tabRefs.current[index] = element
                  }}
                  id={`${baseId}-tab-${item.id}`}
                  type="button"
                  role="tab"
                  className={`tabs__tab${isSelected ? ' is-selected' : ''}`}
                  aria-selected={isSelected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setSelected(index)}
                  onKeyDown={onTabKeyDown}
                >
                  {isSelected && (
                    <m.span
                      className="tabs__pill"
                      layoutId={`${baseId}-pill`}
                      transition={reducedMotion ? TRANSITION.reduced : SPRING.snappy}
                    />
                  )}
                  <span className="tabs__label">{t(item.label)}</span>
                </button>
              )
            })}
          </div>
        </RevealItem>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${category.id}`}
          className="skills__panel"
          tabIndex={0}
        >
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={category.id}
              variants={reducedMotion ? panelSwapReduced : panelSwap}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <p className="skills__description">{t(category.description)}</p>
              <m.ul className="skills__grid" variants={cardsContainer} initial="hidden" animate="visible">
                {category.skills.map((skill) => (
                  <SkillCard key={skill.name} skill={skill} />
                ))}
              </m.ul>
            </m.div>
          </AnimatePresence>
        </div>
      </RevealGroup>
    </TerritorySection>
  )
}
