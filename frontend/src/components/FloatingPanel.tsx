import type { ReactNode } from 'react'
import { RevealItem } from './Reveal'

type Props = {
  title?: string
  icon?: ReactNode
  children: ReactNode
  className?: string
  as?: 'div' | 'article'
}

/**
 * The translucent glass panel the whole interface is built from: dark violet
 * glass, a purple hairline border, a cyan accent tick and chamfered corners.
 * Panels float over the planet, so they always reveal as part of a group.
 */
export function FloatingPanel({ title, icon, children, className, as = 'article' }: Props) {
  return (
    <RevealItem as={as} className={`panel${className ? ` ${className}` : ''}`}>
      {title && (
        <h3 className="panel__title">
          {icon && <span className="panel__icon" aria-hidden="true">{icon}</span>}
          {title}
        </h3>
      )}
      {children}
    </RevealItem>
  )
}
