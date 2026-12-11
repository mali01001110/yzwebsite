import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '../test/renderWithProviders'
import { ContactForm } from './ContactForm'

function mockFetch(status: number, body: unknown) {
  const fetchMock = vi.fn().mockResolvedValue(
    new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } }),
  )
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('Name'), 'Ada Lovelace')
  await user.type(screen.getByLabelText('Email'), 'ada@example.com')
  await user.type(screen.getByLabelText('Message'), 'I would like to talk about a project.')
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('ContactForm', () => {
  it('blocks an empty submission, flags every field and focuses the first', async () => {
    const user = userEvent.setup()
    const fetchMock = mockFetch(201, {})
    renderWithProviders(<ContactForm />)
    await user.click(screen.getByRole('button', { name: 'Send message' }))
    expect(fetchMock).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Name')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByText('Please enter your email.')).toBeInTheDocument()
    expect(screen.getByLabelText('Name')).toHaveFocus()
  })

  it('submits and announces success, then clears the form', async () => {
    const user = userEvent.setup()
    const fetchMock = mockFetch(201, { detail: 'Message received.' })
    renderWithProviders(<ContactForm />)
    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: 'Send message' }))
    expect(await screen.findByText('Transmission received. I will get back to you shortly.')).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(screen.getByLabelText('Name')).toHaveValue('')
  })

  it('shows a throttling message on 429', async () => {
    const user = userEvent.setup()
    mockFetch(429, { detail: 'Request was throttled.' })
    renderWithProviders(<ContactForm />)
    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: 'Send message' }))
    await waitFor(() =>
      expect(screen.getByRole('status')).toHaveTextContent(/Too many messages in a short time/),
    )
  })

  it('shows the server validation message on 400', async () => {
    const user = userEvent.setup()
    mockFetch(400, { email: ['Enter a valid email address.'] })
    renderWithProviders(<ContactForm />)
    await fillValidForm(user)
    await user.click(screen.getByRole('button', { name: 'Send message' }))
    expect(await screen.findByText('Enter a valid email address.')).toBeInTheDocument()
  })
})
