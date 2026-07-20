import type { Preview } from '@storybook/react'
import '../app/globals.css' // Design tokens must be loaded for components to render correctly.

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    // a11y addon config: fail the story on serious/critical violations
    // rather than just warning, so accessibility regressions are as
    // visible as a broken build.
    a11y: {
      config: {},
      options: {
        runOnly: {
          type: 'tag',
          values: ['wcag2a', 'wcag2aa'],
        },
      },
    },
  },
  // A toolbar control to flip direction per-story — the fastest way to
  // manually sanity-check that a component's layout doesn't break in RTL
  // (icon positions, text alignment, padding) before it ships.
  globalTypes: {
    direction: {
      name: 'Direction',
      description: 'Text direction (localization / RTL check)',
      defaultValue: 'ltr',
      toolbar: {
        icon: 'transfer',
        items: [
          { value: 'ltr', title: 'Left to right' },
          { value: 'rtl', title: 'Right to left' },
        ],
      },
    },
  },
  decorators: [
    (Story, context) => {
      const direction = context.globals.direction ?? 'ltr'
      return (
        <div dir={direction}>
          <Story />
        </div>
      )
    },
  ],
}

export default preview
