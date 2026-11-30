import type { ComponentType } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Controls,
  Description,
  Primary,
  Title,
} from '@storybook/addon-docs/blocks'
import { formatUnionType } from '@internals/utils/formatType'
import { StoryLayout } from '@internals/components/StoryLayout/StoryLayout'
import {
  cubeLoadingSpinnerVariants,
  type CubeLoadingSpinnerVariant,
} from '@components/CubeLoadingSpinner/cubeLoadingSpinnerTypes'
import { CubeLoadingSpinner } from '@components/CubeLoadingSpinner'
import { SpinnerRow } from './SpinnerRow'
import { PlaygroundLayout } from '@internals/components/StoryLayout/PlaygroundLayout'

const CubeLoadingSpinnerDocs = () => {
  return (
    <>
      <Title />
      <Description />
      <Primary />
      <Controls />
    </>
  )
}

type CubeLoadingSpinnerStoryArgs = {
  variant: CubeLoadingSpinnerVariant
  className?: string
}

const meta: Meta<CubeLoadingSpinnerStoryArgs> = {
  title: 'Atoms/Loading Spinner',
  component: CubeLoadingSpinner as ComponentType<CubeLoadingSpinnerStoryArgs>,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component:
          'Loading spinners indicate that content or a process is in progress.\n\n**Test IDs:** `data-testid` goes on the spinner, so a test can wait for it to go away. See Overview / Test IDs.',
      },
      page: CubeLoadingSpinnerDocs,
    },
  },
  argTypes: {
    variant: {
      description: 'The variant of the loading spinner.',
      table: {
        type: { summary: formatUnionType(cubeLoadingSpinnerVariants) },
      },
      control: 'select',
      options: cubeLoadingSpinnerVariants,
    },
    className: {
      description: 'Additional classes merged onto the spinner.',
      table: { type: { summary: 'string' } },
      control: { disable: true },
    },
  },
}

export default meta

type Story = StoryObj<CubeLoadingSpinnerStoryArgs>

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
    variant: 'dot45',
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
  render: (props) => {
    return (
      <StoryLayout title="Loading Spinner">
        <StoryLayout.Section title="Variants">
          <div className="flex flex-col gap-y-10">
            <SpinnerRow title="dot45">
              <CubeLoadingSpinner {...props} variant="dot45" />
            </SpinnerRow>
            <SpinnerRow title="dot120">
              <CubeLoadingSpinner {...props} variant="dot120" />
            </SpinnerRow>
            <SpinnerRow title="cube">
              <CubeLoadingSpinner {...props} variant="cube" />
            </SpinnerRow>
          </div>
        </StoryLayout.Section>
      </StoryLayout>
    )
  },
}
