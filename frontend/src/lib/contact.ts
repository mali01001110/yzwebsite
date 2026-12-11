import { apiUrl } from './apiUrl'

/**
 * Contact form rules. The limits mirror the Django serializer
 * (api/models.py, enforced via api/serializers.py) exactly: the client checks first for instant feedback,
 * the server remains the authority.
 */
export const CONTACT_LIMITS = { name: 80, email: 120, message: 2000 } as const
export const CONTACT_ENDPOINT = '/api/contact/'

export type ContactField = keyof typeof CONTACT_LIMITS
export type ContactPayload = Record<ContactField, string>
export type ContactErrors = Partial<Record<ContactField, string>>

/** Pragmatic, not RFC 5322: one @, a dot in the domain, no whitespace. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function normalizeContact(payload: ContactPayload): ContactPayload {
  return {
    name: payload.name.trim(),
    email: payload.email.trim(),
    message: payload.message.trim(),
  }
}

/** Returns English message keys; the form translates them for display. */
export function validateContact(payload: ContactPayload): ContactErrors {
  const { name, email, message } = normalizeContact(payload)
  const errors: ContactErrors = {}
  if (!name) errors.name = 'Please enter your name.'
  else if (name.length > CONTACT_LIMITS.name) errors.name = 'Name is too long.'
  if (!email) errors.email = 'Please enter your email.'
  else if (email.length > CONTACT_LIMITS.email) errors.email = 'Email is too long.'
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Please enter a valid email address.'
  if (!message) errors.message = 'Please write a message.'
  else if (message.length > CONTACT_LIMITS.message) errors.message = 'Message is too long.'
  return errors
}

export type SubmitResult =
  | { ok: true }
  | { ok: false; reason: 'validation'; detail?: string }
  | { ok: false; reason: 'throttled' }
  | { ok: false; reason: 'network' }
  | { ok: false; reason: 'server' }

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

/**
 * First human-readable message in a DRF error body: `{detail}` or
 * `{field: ["msg"]}`. Shown only for 400s, which carry validation text the
 * server deliberately wrote for visitors; anything else gets a generic line.
 */
function firstServerMessage(body: unknown): string | undefined {
  if (!isRecord(body)) return undefined
  if (typeof body.detail === 'string') return body.detail
  for (const value of Object.values(body)) {
    if (Array.isArray(value) && typeof value[0] === 'string') return value[0]
  }
  return undefined
}

export async function submitContact(
  payload: ContactPayload,
  fetchImpl: typeof fetch = fetch,
): Promise<SubmitResult> {
  let response: Response
  try {
    response = await fetchImpl(apiUrl(CONTACT_ENDPOINT), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(normalizeContact(payload)),
    })
  } catch {
    return { ok: false, reason: 'network' }
  }

  if (response.ok) return { ok: true }
  if (response.status === 429) return { ok: false, reason: 'throttled' }
  if (response.status === 400) {
    const body: unknown = await response.json().catch(() => undefined)
    return { ok: false, reason: 'validation', detail: firstServerMessage(body) }
  }
  return { ok: false, reason: 'server' }
}
