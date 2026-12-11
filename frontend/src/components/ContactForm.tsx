import { useId, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { CircleAlert, CircleCheck, LoaderCircle, Send } from 'lucide-react'
import { panelSwap, panelSwapReduced } from '../animations/sectionVariants'
import { useAnalytics } from '../hooks/useAnalytics'
import { useReducedMotionPreference } from '../hooks/useReducedMotionPreference'
import { useLanguage } from '../i18n/useLanguage'
import { CONTACT_LIMITS, submitContact, validateContact } from '../lib/contact'
import type { ContactErrors, ContactField, ContactPayload, SubmitResult } from '../lib/contact'
import { Button } from './Button'

type Status = 'idle' | 'sending' | 'success' | 'error'

const EMPTY: ContactPayload = { name: '', email: '', message: '' }

function failureMessage(result: Exclude<SubmitResult, { ok: true }>): string {
  switch (result.reason) {
    case 'throttled':
      return 'Too many messages in a short time. Please try again later, or email me directly.'
    case 'validation':
      return result.detail ?? 'Please check the form and try again.'
    case 'network':
    case 'server':
      return 'Transmission failed. Please try again, or email me directly.'
  }
}

/**
 * Contact form → POST /api/contact/. Validates on submit (and per field once a
 * field has been touched), so nobody is scolded while still typing. Errors are
 * tied to inputs with aria-describedby; the result is announced via a live
 * region and animated in with AnimatePresence.
 */
export function ContactForm() {
  const { t } = useLanguage()
  const { track } = useAnalytics()
  const reducedMotion = useReducedMotionPreference()
  const formId = useId()
  const [values, setValues] = useState<ContactPayload>(EMPTY)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [serverMessage, setServerMessage] = useState('')

  const fieldId = (field: ContactField) => `${formId}-${field}`
  const errorId = (field: ContactField) => `${formId}-${field}-error`

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = event.target.name as ContactField
    const next = { ...values, [field]: event.target.value }
    setValues(next)
    if (touched[field]) setErrors((previous) => ({ ...previous, [field]: validateContact(next)[field] }))
  }

  const handleBlur = (field: ContactField) => {
    setTouched((previous) => ({ ...previous, [field]: true }))
    setErrors((previous) => ({ ...previous, [field]: validateContact(values)[field] }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validation = validateContact(values)
    setErrors(validation)
    setTouched({ name: true, email: true, message: true })
    const firstInvalid = (Object.keys(validation) as ContactField[])[0]
    if (firstInvalid) {
      document.getElementById(fieldId(firstInvalid))?.focus()
      return
    }
    setStatus('sending')
    const result = await submitContact(values)
    if (result.ok) {
      setStatus('success')
      setValues(EMPTY)
      setTouched({})
      track('contact_submitted')
      return
    }
    setServerMessage(failureMessage(result))
    setStatus('error')
  }

  const renderField = (field: ContactField, label: string, multiline: boolean, extra: Record<string, string>) => {
    const error = errors[field]
    const shared = {
      id: fieldId(field),
      name: field,
      value: values[field],
      onChange: handleChange,
      onBlur: () => handleBlur(field),
      maxLength: CONTACT_LIMITS[field],
      required: true,
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error ? errorId(field) : undefined,
      className: `field__input${error ? ' has-error' : ''}`,
      ...extra,
    }
    return (
      <div className="field">
        <label className="field__label" htmlFor={fieldId(field)}>
          {t(label)}
        </label>
        {multiline ? <textarea rows={5} {...shared} /> : <input {...shared} />}
        {field === 'message' && (
          <span className="field__counter" aria-hidden="true">
            {values.message.length} / {CONTACT_LIMITS.message}
          </span>
        )}
        {error && (
          <p id={errorId(field)} className="field__error">
            <CircleAlert size={14} aria-hidden="true" />
            {t(error)}
          </p>
        )}
      </div>
    )
  }

  const variants = reducedMotion ? panelSwapReduced : panelSwap

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate aria-describedby={`${formId}-status`}>
      <div className="contact-form__row">
        {renderField('name', 'Name', false, { autoComplete: 'name', placeholder: t('Your name') })}
        {renderField('email', 'Email', false, { type: 'email', autoComplete: 'email', placeholder: t('you@domain.com') })}
      </div>
      {renderField('message', 'Message', true, { placeholder: t('Type your message…') })}

      <div className="contact-form__footer">
        <Button
          type="submit"
          disabled={status === 'sending'}
          icon={status === 'sending' ? <LoaderCircle size={18} className="spin" /> : <Send size={18} />}
        >
          {status === 'sending' ? t('Sending…') : t('Send message')}
        </Button>
        <div id={`${formId}-status`} className="contact-form__status" role="status" aria-live="polite">
          <AnimatePresence mode="wait">
            {status === 'success' && (
              <m.p key="success" className="notice notice--success" variants={variants} initial="initial" animate="animate" exit="exit">
                <CircleCheck size={18} aria-hidden="true" />
                {t('Transmission received. I will get back to you shortly.')}
              </m.p>
            )}
            {status === 'error' && (
              <m.p key="error" className="notice notice--error" variants={variants} initial="initial" animate="animate" exit="exit">
                <CircleAlert size={18} aria-hidden="true" />
                {t(serverMessage)}
              </m.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </form>
  )
}
