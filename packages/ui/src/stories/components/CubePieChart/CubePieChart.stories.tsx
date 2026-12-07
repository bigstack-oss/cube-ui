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
import { CubePieChart } from '@components/CubePieChart/CubePieChart'
import type {
  CubePieChartBaseData,
  CubePieChartProps,
} from '@components/CubePieChart/cubePieChartTypes'
import { PieChartRow } from './PieChartRow'
import {
  mockData,
  mockManyData,
  mockTooltipCallbackFn,
} from './pieChartMockData'

const CubePieChartDocs = () => (
  <>
    <Title />
    <Description />
    <Primary />
    <Controls />
  </>
)

type CubePieChartStoryArgs = CubePieChartProps<CubePieChartBaseData>

const meta: Meta<CubePieChartStoryArgs> = {
  title: 'Organisms/Chart/Pie Chart',
  component: CubePieChart as ComponentType<CubePieChartStoryArgs>,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component:
          "A pie chart (Chart.js) with a legend that shows each item's share of the total. Hovering a slice or a legend item dims the others; with `onSliceClick`, slices and legend items can be clicked. Slices use the theme's chart colors (`--cube-color-chart-1` to `chart-24`, then repeat), so it follows `CubeThemeProvider` or any `data-cube-theme` ancestor. With more than 12 items, the legend goes under the pie.\n\n**Test IDs:** `data-testid` goes on the chart. Its slices are drawn on a canvas, so a test cannot read them; each legend item gets `<test-id>-item` and its share `<test-id>-value`, both with `data-key` (the item's id). The \"No Data\" state, which replaces the chart, gets `<test-id>-empty`. See Overview / Test IDs.",
      },
      page: CubePieChartDocs,
    },
  },
  argTypes: {
    isLoading: {
      description: 'Shows a skeleton instead of the chart.',
      table: { type: { summary: 'boolean' } },
      defaultValue: { summary: 'false' },
      control: 'boolean',
    },
    data: {
      description:
        'One slice per item, in order; each slice is its value\'s share of the total. An empty array shows "No Data".',
      table: {
        type: {
          summary: 'T[] (T extends CubePieChartBaseData)',
          detail: '{ id: string; label: string; value: number }[]',
        },
      },
      control: 'object',
    },
    tooltipCallbackFn: {
      description:
        'Returns Chart.js tooltip callbacks, for example a custom title or label. They replace the default title (the label) and label (the share).',
      table: { type: { summary: "() => Partial<TooltipCallbacks<'pie'>>" } },
      control: { disable: true },
    },
    onSliceClick: {
      description:
        'Called with the clicked slice or legend item. With it, the legend items are buttons.',
      table: { type: { summary: '(slice: T) => void' } },
      control: { disable: true },
    },
    onSliceHover: {
      description:
        'Called with the hovered item, on every pointer move over a slice and when the pointer enters a legend item.',
      table: { type: { summary: '(data: T) => void' } },
      control: { disable: true },
    },
    onEmptyHover: {
      description:
        'Called on every pointer move outside the slices, and when the pointer leaves a legend item.',
      table: { type: { summary: '() => void' } },
      control: { disable: true },
    },
  },
}

export default meta

type Story = StoryObj<CubePieChartStoryArgs>

export const Playground: Story = {
  tags: ['!dev'],
  decorators: [
    (Story) => (
      <PlaygroundLayout>
        <div className="w-[960px]">
          <Story />
        </div>
      </PlaygroundLayout>
    ),
  ],
  args: {
    isLoading: false,
    data: mockData,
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
  render: () => (
    <StoryLayout title="Pie Chart">
      <StoryLayout.Section title="States">
        <div className="flex flex-col gap-y-10">
          <PieChartRow title="Default">
            <CubePieChart data={mockData} />
          </PieChartRow>
          <PieChartRow title="Without data">
            <CubePieChart data={[]} />
          </PieChartRow>
        </div>
      </StoryLayout.Section>
      <StoryLayout.Section title="Layouts">
        <div className="flex flex-col gap-y-10">
          <PieChartRow title="w/More than 12 items">
            <CubePieChart data={mockManyData} />
          </PieChartRow>
          <PieChartRow title="w/Custom tooltip">
            <CubePieChart
              data={mockData}
              tooltipCallbackFn={mockTooltipCallbackFn}
            />
          </PieChartRow>
        </div>
      </StoryLayout.Section>
      <StoryLayout.Section title="Skeleton">
        <PieChartRow title="Default">
          <CubePieChart isLoading data={mockData} />
        </PieChartRow>
      </StoryLayout.Section>
    </StoryLayout>
  ),
}
