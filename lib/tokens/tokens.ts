// This file does NOT define the tokens themselves — those live in
// app/globals.css as the single source of truth for actual values.
// This is metadata ABOUT the tokens, used to render the lab's
// "Customize" panel (e.g. a color swatch + label for each token)
// without hardcoding a UI list separately from the CSS.

export type TokenCategory = 'color' | 'radius' | 'spacing' | 'motion'

export interface DesignToken {
  /** The CSS custom property name, e.g. "--color-primary" */
  cssVariable: string
  /** Human-readable label shown in the lab UI */
  label: string
  category: TokenCategory
  /** Short description of intended usage, shown as a tooltip in the lab */
  description: string
}

export const designTokens: readonly DesignToken[] = [
  {
    cssVariable: '--color-primary',
    label: 'Primary',
    category: 'color',
    description: 'Primary brand color. Used for primary buttons, links, and focus rings.',
  },
  {
    cssVariable: '--color-surface',
    label: 'Surface',
    category: 'color',
    description: 'Background color for cards, modals, and other elevated surfaces.',
  },
  {
    cssVariable: '--color-danger',
    label: 'Danger',
    category: 'color',
    description: 'Reserved for destructive actions (delete, remove, revoke).',
  },
  {
    cssVariable: '--radius-brand',
    label: 'Brand radius',
    category: 'radius',
    description: 'The signature corner rounding used across cards, modals, and buttons.',
  },
  {
    cssVariable: '--duration-fast',
    label: 'Fast duration',
    category: 'motion',
    description: 'Duration for micro-interactions like hover and focus transitions.',
  },
] as const
