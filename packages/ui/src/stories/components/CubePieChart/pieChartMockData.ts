import type { TooltipCallbacks, TooltipItem } from 'chart.js'
import type { CubePieChartBaseData } from '@components/CubePieChart/cubePieChartTypes'

export const mockData: CubePieChartBaseData[] = [
  { id: '1', label: 'Event 1', value: 120 },
  { id: '2', label: 'Event 2', value: 80 },
  { id: '3', label: 'Event 3', value: 60 },
  { id: '4', label: 'Event 4', value: 40 },
  { id: '5', label: 'Event 5', value: 25 },
  { id: '6', label: 'Event 6', value: 15 },
]

// More than 12 items: the legend goes under the pie.
export const mockManyData: CubePieChartBaseData[] = Array.from(
  { length: 24 },
  (_, i) => ({
    id: String(i + 1),
    label: `Event ${i + 1}`,
    value: 48 - i * 2,
  }),
)

// Like the CubeCOS events chart: the item's details under its label.
export const mockTooltipCallbackFn = (): Partial<TooltipCallbacks<'pie'>> => ({
  label: (tooltipItem: TooltipItem<'pie'>) => [
    `Occurrences: ${tooltipItem.formattedValue}`,
    `Host: host-${tooltipItem.dataIndex + 1}`,
  ],
})
