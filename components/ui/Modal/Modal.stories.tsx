import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Modal } from './Modal'
import { Button } from '../Button/Button'

// Storybook organization: the `title` path controls the sidebar grouping.
// Every component in the design system lives under "UI/<ComponentName>",
// which keeps the sidebar predictable as the lab grows past a handful
// of components.
const meta: Meta<typeof Modal> = {
  title: 'UI/Modal',
  component: Modal,
  parameters: {
    layout: 'centered',
    // The @storybook/addon-a11y panel runs axe-core against every story
    // automatically — this is the "accessibility checklist" made visible
    // and continuous, not just a one-time manual pass.
    a11y: { disable: false },
  },
  tags: ['autodocs'],
  argTypes: {
    isOpen: { control: 'boolean' },
    title: { control: 'text' },
  },
}

export default meta
type Story = StoryObj<typeof Modal>

// Modal needs open/close state to be interactive in the Storybook canvas,
// so each story wraps it in a tiny stateful controller component.
function ModalPlayground(args: React.ComponentProps<typeof Modal>) {
  const [isOpen, setIsOpen] = useState(args.isOpen)

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open modal</Button>
      <Modal {...args} isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  )
}

export const Default: Story = {
  render: (args) => <ModalPlayground {...args} />,
  args: {
    isOpen: false,
    title: 'Delete project',
    children: (
      <p className="text-sm text-surface-foreground/80">
        This action cannot be undone. This will permanently delete the project
        and remove all of its data.
      </p>
    ),
  },
}

export const OpenByDefault: Story = {
  render: (args) => <ModalPlayground {...args} />,
  args: {
    ...Default.args,
    isOpen: true,
  },
}

export const LongContent: Story = {
  render: (args) => <ModalPlayground {...args} />,
  args: {
    isOpen: true,
    title: 'Terms of service',
    children: (
      <p className="max-h-64 overflow-y-auto text-sm text-surface-foreground/80">
        {Array.from({ length: 8 })
          .map(
            () =>
              'This is placeholder legal copy used to demonstrate how the modal handles overflowing content. '
          )
          .join('')}
      </p>
    ),
  },
}
