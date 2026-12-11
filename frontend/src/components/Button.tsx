import type { MouseEventHandler, ReactNode } from 'react'
import { m } from 'motion/react'
import { SPRING } from '../animations/transitionPresets'

type Variant = 'primary' | 'ghost'

type CommonProps = {
  children: ReactNode
  variant?: Variant
  icon?: ReactNode
  className?: string
}

type LinkProps = CommonProps & {
  href: string
  external?: boolean
  onClick?: MouseEventHandler<HTMLAnchorElement>
}

type ActionProps = CommonProps & {
  onClick?: MouseEventHandler<HTMLButtonElement>
  type?: 'button' | 'submit'
  disabled?: boolean
}

const hover = { y: -2 }
const tap = { scale: 0.96 }

function classes(variant: Variant, className?: string): string {
  return `button button--${variant}${className ? ` ${className}` : ''}`
}

/** A link styled as a button — for anything that navigates. */
export function ButtonLink({ children, variant = 'primary', icon, className, href, external, onClick }: LinkProps) {
  return (
    <m.a
      className={classes(variant, className)}
      href={href}
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      whileHover={hover}
      whileTap={tap}
      transition={SPRING.snappy}
    >
      {icon && <span className="button__icon" aria-hidden="true">{icon}</span>}
      <span>{children}</span>
    </m.a>
  )
}

/** A real <button> — for anything that acts in place. */
export function Button({ children, variant = 'primary', icon, className, onClick, type = 'button', disabled }: ActionProps) {
  return (
    <m.button
      className={classes(variant, className)}
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? undefined : hover}
      whileTap={disabled ? undefined : tap}
      transition={SPRING.snappy}
    >
      {icon && <span className="button__icon" aria-hidden="true">{icon}</span>}
      <span>{children}</span>
    </m.button>
  )
}
