import type { Config } from 'tailwindcss'

// Bridges CSS custom properties (see app/globals.css) into Tailwind utility
// classes, e.g. `bg-primary`, `rounded-brand`, `border-border`, `duration-fast`.
// This is what makes the design tokens dynamically themeable: change the
// CSS variable at runtime and every utility class that references it updates,
// with zero rebuild and zero change to component code.
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: 'rgb(var(--color-primary) / <alpha-value>)',
        'primary-foreground': 'rgb(var(--color-primary-foreground) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        'surface-foreground': 'rgb(var(--color-surface-foreground) / <alpha-value>)',
        border: 'rgb(var(--color-border) / <alpha-value>)',
        danger: 'rgb(var(--color-danger) / <alpha-value>)',
      },
      borderRadius: {
        brand: 'var(--radius-brand)',
        sm: 'var(--radius-sm)',
      },
      transitionDuration: {
        fast: 'var(--duration-fast)',
      },
      transitionTimingFunction: {
        standard: 'var(--easing-standard)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
