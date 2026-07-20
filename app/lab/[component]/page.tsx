import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ModalDemo } from '@/components/lab/ModalDemo'
import { ButtonDemo } from '@/components/lab/ButtonDemo'

// Registry describing each lab page's SEO copy and which client demo
// component to render. Adding a new component to the lab is a one-line
// addition here, not a new route file.
const registry = {
  modal: {
    name: 'Modal',
    description: 'An accessible dialog with focus trapping, Escape-to-close, and ARIA wiring.',
    Demo: ModalDemo,
  },
  button: {
    name: 'Button',
    description: 'A token-driven button with primary, secondary, and danger variants.',
    Demo: ButtonDemo,
  },
} as const

type ComponentSlug = keyof typeof registry

// generateStaticParams runs at BUILD time on the server. It tells Next.js
// every valid value for the [component] segment up front, so each lab
// page is pre-rendered to static HTML instead of computed per-request —
// this is the SSR/SSG performance win: fast TTFB, no server compute on
// the request path, full SEO crawlability.
export function generateStaticParams() {
  return Object.keys(registry).map((component) => ({ component }))
}

function isValidSlug(value: string): value is ComponentSlug {
  return value in registry
}

// generateMetadata also runs on the server per static param, giving each
// lab page a unique, crawlable <title> and description.
export function generateMetadata({ params }: { params: { component: string } }): Metadata {
  if (!isValidSlug(params.component)) return {}
  const entry = registry[params.component]
  return { title: `${entry.name} — Equinox UI`, description: entry.description }
}

export default function ComponentLabPage({ params }: { params: { component: string } }) {
  if (!isValidSlug(params.component)) {
    notFound()
  }

  const { name, description, Demo } = registry[params.component]

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      {/* Everything above the demo is static, server-rendered, and
          crawlable — the heading, description, and a11y notes. */}
      <h1 className="text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 text-surface-foreground/70">{description}</p>

      <section className="mt-8" aria-label={`${name} live demo`}>
        {/* Demo is the client island — the only part of this page
            that ships interactive JS to the browser. */}
        <Demo />
      </section>
    </main>
  )
}
