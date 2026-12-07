import { useMemo, useState } from 'react'
import { ArcElement, Chart as ChartJS, Legend, Tooltip } from 'chart.js'
import { Pie } from 'react-chartjs-2'
import { MonochromeChart } from '@icons'
import { useCubeUiTranslation } from '@i18n/useCubeUiTranslation'
import { useCubeColorTokens } from '@internals/utils/theme/useCubeColorTokens'
import { testIdOf } from '@utils/testId'
import { CubePieChartLegendItem } from './CubePieChartLegendItem'
import { CubePieChartSkeleton } from './CubePieChartSkeleton'
import {
  canvas,
  chart,
  empty,
  emptyIcon,
  emptyText,
  legend,
} from './cubePieChartStyles'
import type {
  CubePieChartBaseData,
  CubePieChartColors,
  CubePieChartProps,
} from './cubePieChartTypes'
import { useCubePieChart } from './useCubePieChart'

ChartJS.register(ArcElement, Tooltip, Legend)

// The legend holds 6 items per column; past 2 columns it goes under the pie.
const ROW_LAYOUT_MAX_ITEMS = 12

const sliceTokens = [
  'chart-1',
  'chart-2',
  'chart-3',
  'chart-4',
  'chart-5',
  'chart-6',
  'chart-7',
  'chart-8',
  'chart-9',
  'chart-10',
  'chart-11',
  'chart-12',
  'chart-13',
  'chart-14',
  'chart-15',
  'chart-16',
  'chart-17',
  'chart-18',
  'chart-19',
  'chart-20',
  'chart-21',
  'chart-22',
  'chart-23',
  'chart-24',
] as const

const colorTokens = [
  ...sliceTokens,
  'scene-white',
  'dark-700',
  'primary-200',
] as const

export const CubePieChart = <T extends CubePieChartBaseData>(
  props: CubePieChartProps<T>,
) => {
  const {
    isLoading = false,
    data,
    tooltipCallbackFn,
    onSliceClick: onSliceClickProp,
    onSliceHover: onSliceHoverProp,
    onEmptyHover: onEmptyHoverProp,
    'data-testid': testId,
  } = props

  const { t } = useCubeUiTranslation()

  // The canvas can't use `var(--cube-color-*)`; read the current theme's
  // values from the chart's own element, so an ancestor theme applies too.
  const [element, setElement] = useState<HTMLDivElement | null>(null)
  const tokens = useCubeColorTokens(element, colorTokens)
  const colors = useMemo<CubePieChartColors>(
    () => ({
      slices: sliceTokens.map((token) => tokens[token]),
      border: tokens['scene-white'],
      tooltipBackground: tokens['dark-700'],
      tooltipBody: tokens['scene-white'],
      tooltipTitle: tokens['primary-200'],
    }),
    [tokens],
  )

  const {
    chartOptions,
    chartData,
    targetData,
    onSliceClick,
    onSliceHover,
    onEmptyHover,
  } = useCubePieChart({
    dataSet: data,
    colors,
    tooltipCallbackFn,
    onSliceClick: onSliceClickProp,
    onSliceHover: onSliceHoverProp,
    onEmptyHover: onEmptyHoverProp,
  })

  if (isLoading) return <CubePieChartSkeleton />

  if (!chartData) {
    return (
      <div className={empty()} data-testid={testIdOf(testId, 'empty')}>
        <MonochromeChart className={emptyIcon()} />
        <p className={emptyText()}>{t('component.common.noData')}</p>
      </div>
    )
  }

  const layout =
    chartData.items.length > ROW_LAYOUT_MAX_ITEMS ? 'column' : 'row'

  return (
    <div
      ref={setElement}
      className={chart({ layout })}
      data-testid={testId || undefined}
    >
      {/* Chart.js doesn't call onHover when the pointer leaves the canvas. */}
      <div className={canvas()} onMouseLeave={onEmptyHover}>
        <Pie data={chartData} options={chartOptions} />
      </div>
      <div className={legend()}>
        {chartData.items.map((item, index) => (
          <CubePieChartLegendItem
            key={item.id}
            item={item}
            dotColor={colors.slices[index % colors.slices.length]!}
            isBlur={!!targetData && targetData.id !== item.id}
            onClick={onSliceClickProp ? () => onSliceClick(item) : undefined}
            onHover={() => onSliceHover(item)}
            onLeave={onEmptyHover}
            data-testid={testId}
          />
        ))}
      </div>
    </div>
  )
}
