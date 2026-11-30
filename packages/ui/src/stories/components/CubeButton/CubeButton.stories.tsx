import type { ButtonHTMLAttributes, ComponentType } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Controls,
  Description,
  Primary,
  Title,
} from '@storybook/addon-docs/blocks'
import { StoryLayout } from '@internals/components/StoryLayout/StoryLayout'
import { formatUnionType } from '@internals/utils/formatType'
import { CubeButton } from '@components/CubeButton/CubeButton'
import {
  cubeButtonSizes,
  cubeButtonTypes,
  cubeButtonUsages,
  type CubeButtonSize,
  type CubeButtonType,
  type CubeButtonUsage,
} from '@components/CubeButton/cubeButtonTypes'
import type { SvgComponent } from '@components/CubeIcon/cubeIconTypes'
import {
  GalleryMatrix,
  type GalleryMatrixRow,
} from '@internals/components/GalleryMatrix'
import { ButtonCell, ButtonRow, type ButtonCellProps } from './ButtonRow'
import { PlaygroundLayout } from '@internals/components/StoryLayout/PlaygroundLayout'
import { MonochromeHome01 } from '@icons'

const CubeButtonDocs = () => {
  return (
    <>
      <Title />
      <Description />
      <Primary />
      <Controls />
    </>
  )
}

// Flattened args for Storybook: Icon stays available for every usage so the
// playground can switch between text-only and icon usages.
type CubeButtonStoryArgs = {
  children?: string
  htmlType?: ButtonHTMLAttributes<HTMLButtonElement>['type']
  type?: CubeButtonType
  size?: CubeButtonSize
  usage?: CubeButtonUsage
  disabled?: boolean
  loading?: boolean
  Icon?: SvgComponent
}

const meta: Meta<CubeButtonStoryArgs> = {
  title: 'Atoms/Button',
  component: CubeButton as ComponentType<CubeButtonStoryArgs>,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component:
          'Buttons allow users to take actions, and make choices, with a single tap.\n\n**Test IDs:** `data-testid` goes on the `<button>`. See Overview / Test IDs.\n\n**Accessible name:** an `icon-only` button has no text, so it needs `aria-label` (or `aria-labelledby` pointing at visible text); the type requires one. It checks that a name is given, not that it has text, so an empty `aria-label`, or an `aria-labelledby` that matches no element, still compiles and leaves the button unnamed.',
      },
      page: CubeButtonDocs,
    },
  },
  argTypes: {
    htmlType: {
      description: 'The HTML type of the button.',
      table: {
        type: { summary: formatUnionType(['button', 'submit', 'reset']) },
      },
      defaultValue: { summary: 'button' },
      control: { disable: true },
    },
    type: {
      description: 'The type of the button.',
      table: { type: { summary: formatUnionType(cubeButtonTypes) } },
      defaultValue: { summary: 'primary' },
      control: 'select',
      options: cubeButtonTypes,
    },
    size: {
      description: 'The size of the button.',
      table: { type: { summary: formatUnionType(cubeButtonSizes) } },
      defaultValue: { summary: 'md' },
      control: 'select',
      options: cubeButtonSizes,
    },
    usage: {
      description: 'The usage of the button.',
      table: { type: { summary: formatUnionType(cubeButtonUsages) } },
      defaultValue: { summary: 'text-only' },
      control: 'select',
      options: cubeButtonUsages,
    },
    disabled: {
      description: 'Whether the button is disabled.',
      table: { type: { summary: 'boolean' } },
      defaultValue: { summary: 'false' },
      control: 'boolean',
    },
    loading: {
      description: 'Whether the button is loading.',
      table: { type: { summary: 'boolean' } },
      defaultValue: { summary: 'false' },
      control: 'boolean',
    },
    children: {
      description:
        'Required when usage is text-only, icon-left, or icon-right.',
      table: { type: { summary: 'string' } },
      control: 'text',
    },
    Icon: {
      description:
        'Required when usage is icon-only, icon-left, or icon-right.',
      table: { type: { summary: 'SvgComponent' } },
      control: { disable: true },
    },
  },
}

export default meta

type Story = StoryObj<CubeButtonStoryArgs>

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
    children: 'Call to action',
    type: 'primary',
    size: 'md',
    usage: 'text-only',
    disabled: false,
    loading: false,
    Icon: MonochromeHome01,
  },
}

const buttonStates: GalleryMatrixRow<
  Pick<ButtonCellProps, 'disabled' | 'loading'>
>[] = [
  { title: 'Default', value: {} },
  { title: 'Disabled', value: { disabled: true } },
  { title: 'Loading', value: { loading: true } },
]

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
      <StoryLayout title="Button">
        <StoryLayout.Section title="Usages">
          <div className="flex flex-col gap-y-6">
            <ButtonRow.Header />
            <ButtonRow title="Default" />
          </div>
        </StoryLayout.Section>
        <StoryLayout.Section title="Types">
          <div className="flex flex-col gap-y-6">
            <ButtonRow.Header />
            {cubeButtonTypes.map((type) => (
              <ButtonRow key={type} title={type} type={type} />
            ))}
          </div>
        </StoryLayout.Section>
        <StoryLayout.Section title="Sizes">
          <div className="flex flex-col gap-y-6">
            <ButtonRow.Header />
            {cubeButtonSizes.map((size) => (
              <ButtonRow key={size} title={size} size={size} />
            ))}
          </div>
        </StoryLayout.Section>
        <StoryLayout.Section title="States">
          <GalleryMatrix
            rowGroups={cubeButtonSizes}
            rows={buttonStates}
            columnGroups={cubeButtonTypes}
            columns={cubeButtonUsages}
            renderCell={({ rowGroup, row, columnGroup, column }) => (
              <ButtonCell
                {...row}
                size={rowGroup}
                type={columnGroup}
                usage={column}
              />
            )}
          />
        </StoryLayout.Section>
        <StoryLayout.Section title="Skeleton">
          <div className="flex flex-col gap-y-6">
            <ButtonRow.Header />
            {cubeButtonSizes.map((size) => (
              <ButtonRow key={size} title={size} size={size} isSkeleton />
            ))}
          </div>
        </StoryLayout.Section>
      </StoryLayout>
    )
  },
}
