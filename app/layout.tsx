import type { Metadata } from 'next'
import './globals.css'
import { defaultLocale, getDirection } from '@/lib/i18n/config'

// No 'use client' here — this is a Server Component (the App Router
// default). It renders once on the server per request, ships zero JS
// of its own, and is where SEO-relevant metadata belongs.
export const metadata: Metadata = {
  title: 'Equinox UI — Accessible Component Lab',
  description:
    'A design-token-driven component lab showcasing accessible, typed, and tested UI components built with Next.js.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // In a fuller build this would read the active locale from the URL
  // segment (app/[locale]/layout.tsx) or a cookie. For Phase 1 we default
  // to English but wire the <html> attributes dynamically so switching
  // `defaultLocale` to 'ar' immediately flips the entire app to RTL —
  // proving the localization plumbing works end-to-end.
  const direction = getDirection(defaultLocale)

  return (
    <html lang={defaultLocale} dir={direction}>
      <body>{children}</body>
    </html>
  )
}
