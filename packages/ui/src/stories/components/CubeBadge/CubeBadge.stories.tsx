import type { ComponentType } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Controls,
  Description,
  Primary,
  Title,
} from '@storybook/addon-docs/blocks'
import { StoryLayout } from '@internals/components/StoryLayout/StoryLayout'
import { PlaygroundLayout } from '@internals/components/StoryLayout/PlaygroundLayout'
import { CubeBadge } from '@components/CubeBadge/CubeBadge'
import { BadgeRow } from './BadgeRow'

const CubeBadgeDocs = () => {
  return (
    <>
      <Title />
      <Description />
      <Primary />
      <Controls />
    </>
  )
}

type CubeBadgeStoryArgs = {
  count: number
  max?: number
  disabled?: boolean
}

const meta: Meta<CubeBadgeStoryArgs> = {
  title: 'Atoms/Badge',
  component: CubeBadge as ComponentType<CubeBadgeStoryArgs>,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component:
          'A badge is a small pill that shows a count, such as the unread items of a tab or a sidebar option. It is not interactive: the label of the element it sits in names it.\n\nThe badge has no margin of its own; set one with `className` where it is placed.\n\n**Test IDs:** `data-testid` goes on the badge. See Overview / Test IDs.',
      },
      page: CubeBadgeDocs,
    },
  },
  argTypes: {
    count: {
      description:
        'The number to show. A number above `max` shows as `<max>+`.',
      table: { type: { summary: 'number' } },
      control: 'number',
    },
    max: {
      description:
        'The largest number shown as it is. A badge is a short pill, so a longer number is cut to `<max>+`.',
      table: { type: { summary: 'number' } },
      defaultValue: { summary: '999' },
      control: 'number',
    },
    disabled: {
      description: 'Whether the badge is muted, for a disabled tab or option.',
      table: { type: { summary: 'boolean' } },
      defaultValue: { summary: 'false' },
      control: 'boolean',
    },
  },
}

export default meta

type Story = StoryObj<CubeBadgeStoryArgs>

export const Playground: Story = {
  tags: ['!dev'],
  decorators: [
    (Story) => (
      <PlaygroundLayout>
        <Story />
      </PlaygroundLayout>
    ),
  ],
  args: {
    count: 2,
    max: 999,
    disabled: false,
  },
  render: (args) => <CubeBadge {...args} />,
}

const counts = [2, 22, 999, 1000]

export const Gallery: Story = {
  tags: ['!autodocs'],
  parameters: {
    actions: { disable: true },
    controls: { disable: true },
    interactions: { disable: true },
    options: {
      rightPanelWidth: 0,
      bottomPanelHeight: 0,
    },
  },
  render: function Render() {
    return (
      <StoryLayout title="Badge">
        <StoryLayout.Section title="Counts">
          <div className="flex flex-col gap-y-6">
            {counts.map((count) => (
              <BadgeRow key={count} title={String(count)}>
                <CubeBadge count={count} />
              </BadgeRow>
            ))}
          </div>
        </StoryLayout.Section>
        <StoryLayout.Section title="Max">
          <div className="flex flex-col gap-y-6">
            <BadgeRow title="Default">
              <CubeBadge count={1000} />
            </BadgeRow>
            <BadgeRow title="99">
              <CubeBadge count={100} max={99} />
            </BadgeRow>
          </div>
        </StoryLayout.Section>
        <StoryLayout.Section title="States">
          <div className="flex flex-col gap-y-6">
            <BadgeRow title="Default">
              <CubeBadge count={2} />
              <CubeBadge count={1000} />
            </BadgeRow>
            <BadgeRow title="Disabled">
              <CubeBadge count={2} disabled />
              <CubeBadge count={1000} disabled />
            </BadgeRow>
          </div>
        </StoryLayout.Section>
      </StoryLayout>
    )
  },
}
