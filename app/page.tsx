import Link from 'next/link'
import { getDictionary } from '@/lib/i18n/getDictionary'
import { defaultLocale } from '@/lib/i18n/config'

// Server Component: fetches the dictionary on the server and renders
// static, crawlable marketing copy. No 'use client' directive, no
// hooks, no event handlers — this page ships as pure HTML plus the
// (small) hydration payload React needs for any client islands below.
const labComponents = [
  { slug: 'modal', name: 'Modal', description: 'An accessible dialog with focus trapping and Escape-to-close.' },
  { slug: 'button', name: 'Button', description: 'A token-driven button with primary, secondary, and danger variants.' },
] as const

export default async function HomePage() {
  const dictionary = await getDictionary(defaultLocale)

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">{dictionary.home.title}</h1>
      <p className="mt-2 text-lg text-surface-foreground/70">{dictionary.home.subtitle}</p>
      <p className="mt-4 text-surface-foreground/80">{dictionary.home.description}</p>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {labComponents.map((component) => (
          <li key={component.slug}>
            <Link
              href={`/lab/${component.slug}`}
              className="block rounded-brand border border-border p-5 transition-fast hover:border-primary hover:shadow-sm"
            >
              <span className="font-semibold">{component.name}</span>
              <p className="mt-1 text-sm text-surface-foreground/70">{component.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
