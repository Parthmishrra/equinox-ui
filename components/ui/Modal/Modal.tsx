'use client' // Required: this component uses hooks, refs, and DOM event listeners,
             // none of which can run on the server.

import {
  useEffect,
  useRef,
  type ReactNode,
  type MouseEvent as ReactMouseEvent,
} from 'react'

// Strictly typed props — no `any`, no optional-everything.
// Consumers are forced to supply an accessible name via `title`.
export interface ModalProps {
  /** Controls visibility. Modal returns null when false (unmounts, doesn't just hide). */
  isOpen: boolean
  /** Called on Escape key, backdrop click, or the close button. */
  onClose: () => void
  /** Visible heading text, also wired to aria-labelledby for screen readers. */
  title: string
  /** Optional override for the close button's accessible name (defaults to "Close dialog"). */
  closeLabel?: string
  children: ReactNode
}

export function Modal({ isOpen, onClose, title, closeLabel = 'Close dialog', children }: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  // Stable, unique id so aria-labelledby always points at the right heading
  // even if multiple Modal instances exist on the page simultaneously.
  const titleId = useRef(`modal-title-${Math.random().toString(36).slice(2, 9)}`)

  // --- Keyboard handling: Escape closes the modal ---
  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  // --- Focus management: move focus in on open, trap it, restore on close ---
  useEffect(() => {
    if (!isOpen) return

    // Remember what was focused before opening, so we can restore it —
    // critical for keyboard/screen-reader users not to lose their place.
    const previouslyFocusedElement = document.activeElement as HTMLElement | null

    // Move focus into the dialog immediately (WAI-ARIA dialog pattern requirement).
    closeButtonRef.current?.focus()

    // Basic focus trap: keep Tab/Shift+Tab cycling within the dialog's focusable elements.
    function handleTabTrap(event: KeyboardEvent) {
      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusableSelector =
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      const focusableElements = dialogRef.current.querySelectorAll<HTMLElement>(focusableSelector)

      if (focusableElements.length === 0) return

      // With `noUncheckedIndexedAccess` on, TypeScript correctly treats
      // array/NodeList access as possibly-undefined. We already guarded
      // `length === 0` above, so first/last are safe — but we still narrow
      // explicitly rather than reaching for a non-null assertion (`!`),
      // which is easy to misuse and silently wrong if the guard above ever changes.
      const first = focusableElements.item(0)
      const last = focusableElements.item(focusableElements.length - 1)
      if (!first || !last) return

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleTabTrap)

    return () => {
      document.removeEventListener('keydown', handleTabTrap)
      // Restore focus to whatever triggered the modal — prevents focus
      // getting "lost" on the <body> after close.
      previouslyFocusedElement?.focus()
    }
  }, [isOpen])

  if (!isOpen) return null

  // Clicking the backdrop closes the modal, but clicking inside the
  // dialog content must NOT propagate and trigger a close.
  function handleBackdropClick(event: ReactMouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={handleBackdropClick}
    >
      <div
        ref={dialogRef}
        role="dialog"                       // Tells assistive tech this is a dialog, not generic content
        aria-modal="true"                   // Tells assistive tech that content behind it is inert
        aria-labelledby={titleId.current}   // Points to the visible heading as the accessible name
        className="w-full max-w-md rounded-brand bg-surface p-[--space-modal-padding] text-surface-foreground shadow-xl"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 id={titleId.current} className="text-lg font-semibold">
            {title}
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={closeLabel} // Icon-only button needs an accessible name
            className="rounded-sm p-1 text-surface-foreground/60 transition-fast hover:text-surface-foreground"
          >
            {/* Decorative glyph — hidden from AT since aria-label already
                describes the button's purpose. */}
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        <div>{children}</div>
      </div>
    </div>
  )
}
