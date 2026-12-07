import type { CubeTestIdProps } from '@shared-types/test-id-types'
import type { ChartData, TooltipCallbacks } from 'chart.js'

export type CubePieChartBaseData = {
  id: string
  label: string
  value: number
}

export type CubePieChartData<T extends CubePieChartBaseData> = T & {
  /**
   * The slice color, dimmed while another slice is hovered.
   */
  color: string
  /**
   * The item's share of the total, from 0 to 100.
   */
  percent: number
}

export type CubePieChartReturnData<T extends CubePieChartBaseData> = ChartData<
  'pie',
  number[],
  string
> & {
  items: CubePieChartData<T>[]
}

export type CubePieChartProps<T extends CubePieChartBaseData> =
  CubeTestIdProps & {
    /**
     * @default false
     */
    isLoading?: boolean
    /**
     * One slice per item, in order; each slice is its value's share of the
     * total. An empty array shows "No Data".
     */
    data: T[]
    /**
     * Returns Chart.js tooltip callbacks, for example a custom title or label.
     * They replace the default title (the label) and label (the share).
     */
    tooltipCallbackFn?: () => Partial<TooltipCallbacks<'pie'>>
    /**
     * Called with the clicked slice or legend item. With it, the legend items
     * are buttons.
     */
    onSliceClick?: (slice: T) => void
    /**
     * Called on every pointer move over a slice, and when the pointer enters
     * a legend item; the other slices are dimmed.
     */
    onSliceHover?: (data: T) => void
    /**
     * Called on every pointer move outside the slices, and when the pointer
     * leaves a legend item.
     */
    onEmptyHover?: () => void
  }

/**
 * Theme colors resolved from the `--cube-color-*` CSS variables, because the
 * chart draws on a canvas.
 */
export type CubePieChartColors = {
  /**
   * The slice colors in order; they repeat after the last one.
   */
  slices: string[]
  border: string
  tooltipBackground: string
  tooltipBody: string
  tooltipTitle: string
}
