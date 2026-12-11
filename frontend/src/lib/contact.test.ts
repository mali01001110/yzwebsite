import { describe, expect, it, vi } from 'vitest'
import { CONTACT_LIMITS, submitContact, validateContact } from './contact'

const VALID = { name: 'Ada', email: 'ada@example.com', message: 'Hello there' }

function response(status: number, body?: unknown): Response {
  return new Response(body === undefined ? null : JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

describe('validateContact', () => {
  it('accepts a valid payload', () => {
    expect(validateContact(VALID)).toEqual({})
  })

  it('rejects blank and whitespace-only fields', () => {
    expect(validateContact({ name: '  ', email: '', message: '\n' })).toEqual({
      name: 'Please enter your name.',
      email: 'Please enter your email.',
      message: 'Please write a message.',
    })
  })

  it('rejects malformed emails', () => {
    expect(validateContact({ ...VALID, email: 'ada@' }).email).toBe('Please enter a valid email address.')
    expect(validateContact({ ...VALID, email: 'a da@x.io' }).email).toBe('Please enter a valid email address.')
  })

  it('enforces the server length limits exactly', () => {
    expect(validateContact({ ...VALID, name: 'x'.repeat(CONTACT_LIMITS.name) }).name).toBeUndefined()
    expect(validateContact({ ...VALID, name: 'x'.repeat(CONTACT_LIMITS.name + 1) }).name).toBe('Name is too long.')
    expect(validateContact({ ...VALID, message: 'x'.repeat(CONTACT_LIMITS.message + 1) }).message).toBe(
      'Message is too long.',
    )
  })
})

describe('submitContact', () => {
  it('posts trimmed JSON to the contact endpoint', async () => {
    const fetchMock = vi.fn().mockResolvedValue(response(201, { detail: 'ok' }))
    const result = await submitContact({ name: ' Ada ', email: ' ada@example.com ', message: ' Hi ' }, fetchMock)
    expect(result).toEqual({ ok: true })
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(url).toBe('/api/contact/')
    expect(init.method).toBe('POST')
    expect(JSON.parse(String(init.body))).toEqual({ name: 'Ada', email: 'ada@example.com', message: 'Hi' })
  })

  it('surfaces the first field error from a 400', async () => {
    const fetchMock = vi.fn().mockResolvedValue(response(400, { email: ['Enter a valid email address.'] }))
    expect(await submitContact(VALID, fetchMock)).toEqual({
      ok: false,
      reason: 'validation',
      detail: 'Enter a valid email address.',
    })
  })

  it('reports throttling on 429', async () => {
    const fetchMock = vi.fn().mockResolvedValue(response(429, { detail: 'Request was throttled.' }))
    expect(await submitContact(VALID, fetchMock)).toEqual({ ok: false, reason: 'throttled' })
  })

  it('never leaks server error details on 5xx', async () => {
    const fetchMock = vi.fn().mockResolvedValue(response(500, { detail: 'Traceback…' }))
    expect(await submitContact(VALID, fetchMock)).toEqual({ ok: false, reason: 'server' })
  })

  it('reports network failures', async () => {
    const fetchMock = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'))
    expect(await submitContact(VALID, fetchMock)).toEqual({ ok: false, reason: 'network' })
  })
})
