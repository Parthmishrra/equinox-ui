import type { StorybookConfig } from '@storybook/nextjs'

const config: StorybookConfig = {
  // Co-located stories: every *.stories.tsx next to its component.
  // This is what keeps Storybook organization scaling cleanly — no
  // separate /stories directory to keep in sync with /components.
  stories: ['../components/**/*.stories.@(ts|tsx)'],
  addons: [
    '@storybook/addon-essentials',
    // Runs axe-core accessibility checks against every story in the
    // "Accessibility" panel — this is the a11y checklist enforced
    // continuously in the same place designers/engineers review UI.
    '@storybook/addon-a11y',
  ],
  framework: {
    name: '@storybook/nextjs',
    options: {},
  },
  staticDirs: ['../public'],
}

export default config
