import 'server-only' // Guarantees this module (and its fs-adjacent JSON imports)
                      // can never accidentally end up in a client bundle.
import type { Locale } from './config'
import type en from './dictionaries/en.json'

// The English dictionary is the canonical shape every other locale must
// match. Deriving the type from the JSON itself (rather than hand-writing
// an interface) means adding a new key to en.json automatically flows
// through to autocomplete and type-checking everywhere `Dictionary` is used.
export type Dictionary = typeof en

// Each dictionary is dynamically imported so Next.js can code-split them —
// a visitor requesting the English page never downloads the Arabic JSON.
// This pattern is the standard Next.js App Router approach to localization
// without pulling in a full i18n framework.
const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import('./dictionaries/en.json').then((module) => module.default),
  ar: () => import('./dictionaries/ar.json').then((module) => module.default),
}

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  const loadDictionary = dictionaries[locale] ?? dictionaries.en
  return loadDictionary()
}
