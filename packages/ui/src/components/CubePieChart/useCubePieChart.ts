import { useCallback, useMemo, useState } from 'react'
import type { ChartOptions, TooltipCallbacks } from 'chart.js'
import type {
  CubePieChartBaseData,
  CubePieChartColors,
  CubePieChartReturnData,
} from './cubePieChartTypes'
import { getChartData, getChartOptions } from './cubePieChartUtils'

type UseCubePieChartOption<T extends CubePieChartBaseData> = {
  dataSet: T[]
  colors: CubePieChartColors
  tooltipCallbackFn?: () => Partial<TooltipCallbacks<'pie'>>
  onSliceClick?: (slice: T) => void
  onSliceHover?: (data: T) => void
  onEmptyHover?: () => void
}

type UseCubePieChart<T extends CubePieChartBaseData> = {
  chartOptions: ChartOptions<'pie'>
  targetData: T | undefined
  chartData: CubePieChartReturnData<T> | undefined
  onSliceClick: (slice: T) => void
  onSliceHover: (data: T) => void
  onEmptyHover: () => void
}

export const useCubePieChart = <T extends CubePieChartBaseData>(
  options: UseCubePieChartOption<T>,
): UseCubePieChart<T> => {
  const {
    dataSet,
    colors,
    tooltipCallbackFn,
    onSliceClick: onSliceClickProp,
    onSliceHover: onSliceHoverProp,
    onEmptyHover: onEmptyHoverProp,
  } = options

  const [targetData, setTargetData] = useState<T | undefined>(undefined)

  const chartData = useMemo(
    () => getChartData(dataSet, targetData, colors),
    [dataSet, targetData, colors],
  )

  const onSliceClick = useCallback(
    (slice: T) => {
      onSliceClickProp?.(slice)
    },
    [onSliceClickProp],
  )

  const onSliceHover = useCallback(
    (data: T) => {
      onSliceHoverProp?.(data)
      if (data.id !== targetData?.id) setTargetData(data)
    },
    [onSliceHoverProp, targetData?.id],
  )

  const onEmptyHover = useCallback(() => {
    onEmptyHoverProp?.()
    setTargetData(undefined)
  }, [onEmptyHoverProp])

  const chartOptions = useMemo(
    () =>
      getChartOptions({
        chartData,
        colors,
        tooltipCallbackFn,
        onSliceClick,
        onSliceHover,
        onEmptyHover,
      }),
    [
      chartData,
      colors,
      onEmptyHover,
      onSliceClick,
      onSliceHover,
      tooltipCallbackFn,
    ],
  )

  return {
    chartOptions,
    targetData,
    chartData,
    onSliceClick,
    onSliceHover,
    onEmptyHover,
  }
}
