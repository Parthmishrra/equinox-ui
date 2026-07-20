'use client' // Interactive: needs useState to toggle the modal open/closed.

import { useState } from 'react'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'

// This is the "client island" pattern: the surrounding page
// (app/lab/[component]/page.tsx) stays a Server Component for SEO and
// fast first paint, and only this small interactive slice hydrates on
// the client. Keeping it as its own component also keeps the Modal
// itself free of any lab-specific demo logic.
export function ModalDemo() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="rounded-brand border border-border p-8">
      <Button onClick={() => setIsOpen(true)}>Open modal</Button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Delete project">
        <p className="text-sm text-surface-foreground/80">
          This action cannot be undone. This will permanently delete the project
          and remove all of its data.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={() => setIsOpen(false)}>
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  )
}
