// Central source of truth for supported locales.
// Keeping this as a `const` tuple (not just `string[]`) lets TypeScript
// narrow `Locale` to a union of literal strings, so typos like
// `getDictionary('eng')` are caught at compile time, not at runtime.
export const locales = ['en', 'ar'] as const
export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'en'

// Locales that read right-to-left. Used to compute the <html dir="..">
// attribute in the root layout, and by any component that needs to
// branch on writing direction (e.g. flipping a chevron icon).
const rtlLocales: readonly Locale[] = ['ar']

export function getDirection(locale: Locale): 'ltr' | 'rtl' {
  return rtlLocales.includes(locale) ? 'rtl' : 'ltr'
}

export function isValidLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}
