import type { SimpleIcon } from 'simple-icons'

type Props = { icon: SimpleIcon; size?: number }

/**
 * A Simple Icons brand mark, drawn in `currentColor`: the site's palette, not
 * the brand's — twenty brand colours side by side would break "purple
 * dominates". Decorative: the skill name is always written beside it.
 */
export function BrandIcon({ icon, size = 22 }: Props) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false" fill="currentColor">
      <path d={icon.path} />
    </svg>
  )
}
