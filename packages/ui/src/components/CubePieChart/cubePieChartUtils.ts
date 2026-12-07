import type { ActiveElement, ChartOptions, TooltipCallbacks } from 'chart.js'
import { hexToRGBA } from '@internals/utils/theme/hexToRGBA'
import {
  chartFontFamily,
  getChartTooltipBodyFont,
  getChartTooltipTitleFont,
} from '../CubeColumnChart/cubeColumnChartUtils'
import type {
  CubePieChartBaseData,
  CubePieChartColors,
  CubePieChartReturnData,
} from './cubePieChartTypes'

/**
 * A value's share of the total, from 0 to 100; 0 when the total is 0.
 */
export const getPercent = (value: number, total: number) =>
  total > 0 ? (value / total) * 100 : 0

export const formatPercent = (percent: number) => `${percent.toFixed(1)}%`

export const getChartData = <T extends CubePieChartBaseData>(
  dataSet: T[],
  targetData: T | undefined,
  colors: CubePieChartColors,
): CubePieChartReturnData<T> | undefined => {
  if (dataSet.length === 0) return undefined

  const total = dataSet.reduce((sum, data) => sum + (data.value || 0), 0)

  const items = dataSet.map((data, index) => {
    /**
     * Determine whether the item is in a "blur" state
     * isBlur  =>  Reduce its opacity by using the `hexToRGBA` function
     * !isBlur =>  Keep the original color
     */
    const isBlur = !!targetData && targetData.id !== data.id

    const originalColor = colors.slices[index % colors.slices.length]!

    return {
      ...data,
      color: isBlur ? hexToRGBA(originalColor, 0.3) : originalColor,
      percent: getPercent(data.value || 0, total),
    }
  })

  return {
    labels: items.map((item) => item.label),
    datasets: [
      {
        data: items.map((item) => item.value || 0),
        backgroundColor: items.map((item) => item.color),
        // Keep the hovered slice in its own color; Chart.js would brighten it.
        hoverBackgroundColor: items.map(
          (_, index) => colors.slices[index % colors.slices.length]!,
        ),
      },
    ],
    items,
  }
}

type GetChartOptionsProps<T extends CubePieChartBaseData> = {
  chartData: CubePieChartReturnData<T> | undefined
  colors: CubePieChartColors
  tooltipCallbackFn?: () => Partial<TooltipCallbacks<'pie'>>
  onSliceClick: (data: T) => void
  onSliceHover: (data: T) => void
  onEmptyHover: () => void
}

export const getChartOptions = <T extends CubePieChartBaseData>(
  props: GetChartOptionsProps<T>,
): ChartOptions<'pie'> => {
  const {
    chartData,
    colors,
    tooltipCallbackFn,
    onSliceClick,
    onSliceHover,
    onEmptyHover,
  } = props

  if (!chartData) return {} as ChartOptions<'pie'>

  return {
    responsive: true,
    maintainAspectRatio: false,
    font: {
      family: chartFontFamily,
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        padding: 12,
        displayColors: false,
        backgroundColor: colors.tooltipBackground,
        bodyColor: colors.tooltipBody,
        titleColor: colors.tooltipTitle,
        titleMarginBottom: 2,
        titleFont: getChartTooltipTitleFont(),
        bodyFont: getChartTooltipBodyFont(),
        boxPadding: 4,
        callbacks: {
          title: (tooltipItems) => tooltipItems[0]?.label ?? '',
          label: (tooltipItem) =>
            formatPercent(chartData.items[tooltipItem.dataIndex]?.percent ?? 0),
          ...tooltipCallbackFn?.(),
        },
      },
    },
    elements: {
      arc: {
        borderWidth: 1,
        borderColor: colors.border,
      },
    },
    onClick: (_, elements: ActiveElement[]) => {
      if (elements.length > 0) {
        /**
         * Get the index of the selected slice
         * And access the item from the `items` array based on the index
         */
        const index = elements[0]!.index
        onSliceClick(chartData.items[index]!)
      } else {
        console.warn('No available data')
      }
    },
    // Chart.js onHover fires on every pointer move, not only on enter/leave.
    onHover: (_, elements: ActiveElement[], chart) => {
      if (elements.length > 0) {
        const index = elements[0]!.index
        onSliceHover(chartData.items[index]!)
        chart.canvas.style.setProperty('cursor', 'pointer')
      } else {
        onEmptyHover()
        chart.canvas.style.removeProperty('cursor')
      }
    },
  }
}
