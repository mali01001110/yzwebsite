import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TRAIL } from '../animations/transitionPresets'
import { CursorLayer } from './CursorLayer'
import { StarCursor } from './StarCursor'

const mocks = vi.hoisted(() => ({ animate: vi.fn(), reducedMotion: false }))

vi.mock('motion/react', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  animate: mocks.animate,
}))

vi.mock('../hooks/useReducedMotionPreference', () => ({
  useReducedMotionPreference: () => mocks.reducedMotion,
}))

function renderCursor() {
  const result = render(
    <>
      <p>Plain text</p>
      <button type="button">Launch</button>
      <input aria-label="Name" />
      <StarCursor />
    </>,
  )
  const root = result.container.querySelector('.star-cursor')
  if (!root) throw new Error('StarCursor did not render its root')
  return { ...result, root }
}

function moveOver(target: Element, clientX: number, pointerType = 'mouse') {
  fireEvent.pointerMove(target, { pointerType, clientX, clientY: 40 })
}

describe('StarCursor', () => {
  beforeEach(() => {
    mocks.animate.mockClear()
    mocks.reducedMotion = false
  })

  it('hides the native cursor only while mounted', () => {
    const { unmount } = renderCursor()
    expect(document.documentElement).toHaveClass('has-star-cursor')
    unmount()
    expect(document.documentElement).not.toHaveClass('has-star-cursor')
  })

  it('is decorative: hidden from assistive tech and never focusable', () => {
    const { root } = renderCursor()
    expect(root).toHaveAttribute('aria-hidden', 'true')
    expect(root.querySelectorAll('a, button, input, [tabindex]')).toHaveLength(0)
  })

  it('stays hidden until the mouse moves, then follows what is underneath', () => {
    const { root } = renderCursor()
    expect(root).toHaveAttribute('data-mode', 'hidden')

    moveOver(screen.getByText('Plain text'), 10)
    expect(root).toHaveAttribute('data-mode', 'idle')

    moveOver(screen.getByRole('button', { name: 'Launch' }), 20)
    expect(root).toHaveAttribute('data-mode', 'hover')

    moveOver(screen.getByRole('textbox', { name: 'Name' }), 30)
    expect(root).toHaveAttribute('data-mode', 'text')
  })

  it('hides when the pointer leaves the window', () => {
    const { root } = renderCursor()
    const text = screen.getByText('Plain text')
    moveOver(text, 10)
    fireEvent.pointerOut(text, { relatedTarget: null })
    expect(root).toHaveAttribute('data-mode', 'hidden')
  })

  it('ignores touch input entirely', () => {
    const { root } = renderCursor()
    moveOver(screen.getByText('Plain text'), 10, 'touch')
    expect(root).toHaveAttribute('data-mode', 'hidden')
    expect(mocks.animate).not.toHaveBeenCalled()
  })

  it('sheds a sparkle only after the pointer has travelled the spawn distance', () => {
    renderCursor()
    const text = screen.getByText('Plain text')
    moveOver(text, 100)
    expect(mocks.animate).toHaveBeenCalledTimes(1)

    moveOver(text, 100 + TRAIL.spawnDistance - 1)
    expect(mocks.animate).toHaveBeenCalledTimes(1)

    moveOver(text, 100 + TRAIL.spawnDistance)
    expect(mocks.animate).toHaveBeenCalledTimes(2)
  })

  it('leaves no trail over text fields', () => {
    renderCursor()
    moveOver(screen.getByRole('textbox', { name: 'Name' }), 100)
    expect(mocks.animate).not.toHaveBeenCalled()
  })

  it('under reduced motion, still tracks the pointer but drops the trail', () => {
    mocks.reducedMotion = true
    const { root } = renderCursor()
    moveOver(screen.getByRole('button', { name: 'Launch' }), 100)
    expect(root).toHaveAttribute('data-mode', 'hover')
    expect(mocks.animate).not.toHaveBeenCalled()
  })
})

describe('CursorLayer', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders nothing for touch devices', () => {
    const { container } = render(<CursorLayer />)
    expect(container).toBeEmptyDOMElement()
  })

  it('mounts the star for a fine pointer', async () => {
    vi.spyOn(window, 'matchMedia').mockImplementation(
      (query: string) =>
        ({
          matches: true,
          media: query,
          onchange: null,
          addEventListener: () => {},
          removeEventListener: () => {},
          addListener: () => {},
          removeListener: () => {},
          dispatchEvent: () => false,
        }) as MediaQueryList,
    )
    const { container } = render(<CursorLayer />)
    await waitFor(() => expect(container.querySelector('.star-cursor')).toBeInTheDocument())
  })
})
