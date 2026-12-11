import type { ReactNode } from 'react'
import { m } from 'motion/react'
import { revealContainer, revealItem, revealItemReduced } from '../animations/sectionVariants'
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference'

type GroupProps = { children: ReactNode; className?: string; as?: 'div' | 'ul' | 'ol' }

/**
 * Staggers its RevealItem children in once, when the group first scrolls into
 * view (`once: true` — content never re-hides as the visitor scrolls back).
 */
export function RevealGroup({ children, className, as = 'div' }: GroupProps) {
  const Component = m[as]
  return (
    <Component
      className={className}
      variants={revealContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      {children}
    </Component>
  )
}

type ItemProps = { children: ReactNode; className?: string; as?: 'div' | 'li' | 'p' | 'header' | 'article' }

export function RevealItem({ children, className, as = 'div' }: ItemProps) {
  const reducedMotion = useReducedMotionPreference()
  const Component = m[as]
  return (
    <Component className={className} variants={reducedMotion ? revealItemReduced : revealItem}>
      {children}
    </Component>
  )
}
