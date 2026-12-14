import type { CSSProperties } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Controls,
  Description,
  Primary,
  Title,
} from '@storybook/addon-docs/blocks'
import { StoryLayout } from '@internals/components/StoryLayout/StoryLayout'
import { PlaygroundLayout } from '@internals/components/StoryLayout/PlaygroundLayout'
import { CubeSkeleton } from '@components/CubeSkeleton'
import { SkeletonRow } from './SkeletonRow'

const CubeSkeletonDocs = () => {
  return (
    <>
      <Title />
      <Description />
      <Primary />
      <Controls />
    </>
  )
}

type CubeSkeletonStoryArgs = {
  className?: string
  style?: CSSProperties
}

const meta: Meta<CubeSkeletonStoryArgs> = {
  title: 'Atoms/Skeleton',
  component: CubeSkeleton,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component:
          "A skeleton is a pulsing placeholder shown while content loads. It has no size of its own: `className` (or `style`) sets its width, height and shape. Components build their loading state from it, for example `CubeButton.Skeleton`.\n\n**Test IDs:** none, since no test acts on a skeleton. Wait for the component's own test ID instead. See Overview / Test IDs.",
      },
      page: CubeSkeletonDocs,
    },
  },
  argTypes: {
    className: {
      description:
        'Classes merged onto the skeleton. Set its size and shape here, for example `h-4 w-40` or `size-10 rounded-full`.',
      table: { type: { summary: 'string' } },
      control: { disable: true },
    },
    style: {
      description: 'Inline styles, for a size that is only known at runtime.',
      table: { type: { summary: 'CSSProperties' } },
      control: 'object',
    },
  },
}

export default meta

type Story = StoryObj<CubeSkeletonStoryArgs>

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
    style: { width: '160px', height: '16px' },
  },
}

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
  render: () => {
    return (
      <StoryLayout title="Skeleton">
        <StoryLayout.Section title="Shapes">
          <div className="flex flex-col gap-y-10">
            <SkeletonRow title="Text line">
              <CubeSkeleton className="h-4 w-40" />
            </SkeletonRow>
            <SkeletonRow title="Icon">
              <CubeSkeleton className="size-4" />
            </SkeletonRow>
            <SkeletonRow title="Pill">
              <CubeSkeleton className="h-[23px] w-[58px] rounded-full" />
            </SkeletonRow>
            <SkeletonRow title="Circle">
              <CubeSkeleton className="size-10 rounded-full" />
            </SkeletonRow>
            <SkeletonRow title="Block">
              <CubeSkeleton className="h-20 w-60" />
            </SkeletonRow>
          </div>
        </StoryLayout.Section>
      </StoryLayout>
    )
  },
}
