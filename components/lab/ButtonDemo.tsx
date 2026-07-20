'use client' // Not strictly required for Button itself (see Button.tsx),
             // but this demo wraps it with local click-count state, which is.

import { useState } from 'react'
import { Button } from '@/components/ui/Button'

export function ButtonDemo() {
  const [clicks, setClicks] = useState(0)

  return (
    <div className="rounded-brand border border-border p-8">
      <div className="flex flex-wrap gap-3">
        <Button variant="primary" onClick={() => setClicks((count) => count + 1)}>
          Primary
        </Button>
        <Button variant="secondary" onClick={() => setClicks((count) => count + 1)}>
          Secondary
        </Button>
        <Button variant="danger" onClick={() => setClicks((count) => count + 1)}>
          Danger
        </Button>
        <Button variant="primary" disabled>
          Disabled
        </Button>
      </div>
      <p className="mt-4 text-sm text-surface-foreground/60" aria-live="polite">
        Clicked {clicks} {clicks === 1 ? 'time' : 'times'}
      </p>
    </div>
  )
}
