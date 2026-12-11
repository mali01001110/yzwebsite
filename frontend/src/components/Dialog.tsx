import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { m } from 'motion/react'
import { X } from 'lucide-react'
import { panelSwap, panelSwapReduced } from '../animations/sectionVariants'
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference'
import { useLanguage } from '../i18n/useLanguage'

type Props = {
  labelledBy: string
  onClose: () => void
  children: ReactNode
  className?: string
}

/**
 * Modal built on the native <dialog>: `showModal()` gives the focus trap,
 * the inert background and Escape handling for free (ECC fixing-accessibility).
 *
 * Mount it inside <AnimatePresence> and unmount to close: Escape is
 * intercepted so React stays the single source of truth, and focus returns to
 * whatever opened the dialog.
 */
export function Dialog({ labelledBy, onClose, children, className }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const { t } = useLanguage()
  const reducedMotion = useReducedMotionPreference()
  // Callers pass inline closures; reading the latest one through a ref keeps
  // the open/close effect below from re-running (and re-capturing the opener)
  // on every parent render.
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return undefined
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
    if (!dialog.open) dialog.showModal()
    document.documentElement.classList.add('has-modal')

    const onCancel = (event: Event) => {
      event.preventDefault()
      onCloseRef.current()
    }
    dialog.addEventListener('cancel', onCancel)
    return () => {
      dialog.removeEventListener('cancel', onCancel)
      document.documentElement.classList.remove('has-modal')
      opener?.focus({ preventScroll: true })
    }
  }, [])

  return (
    <dialog
      ref={ref}
      className={`dialog${className ? ` ${className}` : ''}`}
      aria-labelledby={labelledBy}
      onClick={(event) => {
        // A click on the backdrop lands on the <dialog> element itself.
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <m.div
        className="dialog__panel"
        variants={reducedMotion ? panelSwapReduced : panelSwap}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <button type="button" className="dialog__close" onClick={onClose} aria-label={t('Close')}>
          <X size={20} aria-hidden="true" />
        </button>
        {children}
      </m.div>
    </dialog>
  )
}
