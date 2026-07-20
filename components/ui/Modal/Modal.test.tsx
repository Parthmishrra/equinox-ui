import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Modal } from './Modal'

describe('Modal', () => {
  it('renders its children when open', () => {
    render(
      <Modal isOpen={true} onClose={vi.fn()} title="Confirm Action">
        <p>Are you sure you want to continue?</p>
      </Modal>
    )

    // Query by role first — mirrors how a screen reader user "sees" the
    // page, and implicitly asserts our role="dialog" wiring is correct.
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByText('Are you sure you want to continue?')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Confirm Action' })).toBeInTheDocument()
  })

  it('does not render when isOpen is false', () => {
    render(
      <Modal isOpen={false} onClose={vi.fn()} title="Confirm Action">
        <p>Hidden content</p>
      </Modal>
    )

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('calls onClose when the close button is clicked', async () => {
    const handleClose = vi.fn()
    const user = userEvent.setup()

    render(
      <Modal isOpen={true} onClose={handleClose} title="Confirm Action">
        <p>Content</p>
      </Modal>
    )

    // getByRole with an accessible name — this test would FAIL if we ever
    // removed the aria-label from the close button, which is a nice
    // guardrail against accidental accessibility regressions.
    await user.click(screen.getByRole('button', { name: 'Close dialog' }))

    expect(handleClose).toHaveBeenCalledTimes(1)
  })

  it('calls onClose when the Escape key is pressed', async () => {
    const handleClose = vi.fn()
    const user = userEvent.setup()

    render(
      <Modal isOpen={true} onClose={handleClose} title="Confirm Action">
        <p>Content</p>
      </Modal>
    )

    await user.keyboard('{Escape}')

    expect(handleClose).toHaveBeenCalledTimes(1)
  })

  it('calls onClose when the backdrop is clicked, but not when dialog content is clicked', async () => {
    const handleClose = vi.fn()
    const user = userEvent.setup()

    render(
      <Modal isOpen={true} onClose={handleClose} title="Confirm Action">
        <p>Content</p>
      </Modal>
    )

    // Clicking inside the dialog must NOT close it.
    await user.click(screen.getByText('Content'))
    expect(handleClose).not.toHaveBeenCalled()

    // Clicking the backdrop (the outer overlay, i.e. the dialog role's parent) must close it.
    const backdrop = screen.getByRole('dialog').parentElement as HTMLElement
    await user.click(backdrop)
    expect(handleClose).toHaveBeenCalledTimes(1)
  })

  it('moves focus to the close button when opened', () => {
    render(
      <Modal isOpen={true} onClose={vi.fn()} title="Confirm Action">
        <p>Content</p>
      </Modal>
    )

    expect(screen.getByRole('button', { name: 'Close dialog' })).toHaveFocus()
  })
})
