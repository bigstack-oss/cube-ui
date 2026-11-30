import { useCubeUiTranslation } from '@i18n/useCubeUiTranslation'
import { testIdOf } from '@utils/testId'
import { CubePercentagePieChartPie } from './CubePercentagePieChartPie'
import { CubePercentagePieChartSkeleton } from './CubePercentagePieChartSkeleton'
import {
  chart,
  overThreshold,
  percentage as percentageStyle,
  pieDetails,
  pieLabel,
  pieWrap,
  title as titleStyle,
  total as totalStyle,
  usage,
} from './cubePercentagePieChartStyles'
import type { CubePercentagePieChartProps } from './cubePercentagePieChartTypes'
import {
  calculatePercentage,
  defaultPercentageFormatter,
  getChartPercentage,
  getPercentageColor,
} from './cubePercentagePieChartUtils'

export const CubePercentagePieChart = (props: CubePercentagePieChartProps) => {
  const {
    title,
    unit,
    total,
    used,
    percentage: percentageProp,
    color: colorProp,
    thresholdPercentage = 100,
    percentageFormatter = defaultPercentageFormatter,
    overThresholdText: overThresholdTextProps,
    isLoading = false,
    'data-testid': testId,
  } = props

  const { t } = useCubeUiTranslation()

  const overThresholdText =
    overThresholdTextProps ?? t('component.percentagePieChart.overThreshold')

  const chartPercentage = getChartPercentage(
    percentageProp ?? calculatePercentage(used, total),
  )
  const color = colorProp ?? getPercentageColor(chartPercentage)
  const isOverThreshold = chartPercentage > thresholdPercentage

  return (
    <div className={chart()} data-testid={testId || undefined}>
      <span className={titleStyle()} data-testid={testIdOf(testId, 'title')}>
        {title}
      </span>
      {isLoading ? (
        <CubePercentagePieChartSkeleton />
      ) : (
        <>
          <div className={pieWrap()}>
            <CubePercentagePieChartPie
              color={color}
              percentage={chartPercentage}
              thresholdPercentage={thresholdPercentage}
            />
            <div className={pieLabel()}>
              <span
                className={percentageStyle()}
                data-testid={testIdOf(testId, 'value')}
              >
                {percentageFormatter(chartPercentage)}
              </span>
              <div className={pieDetails()}>
                <span
                  className={totalStyle()}
                  data-testid={testIdOf(testId, 'total')}
                >{`${total} ${unit}`}</span>
                {isOverThreshold && (
                  <span
                    className={overThreshold()}
                    data-testid={testIdOf(testId, 'over-threshold')}
                  >
                    {overThresholdText}
                  </span>
                )}
              </div>
            </div>
          </div>
          <span className={usage()} data-testid={testIdOf(testId, 'used')}>
            {`${used}/${total} ${unit} ${t('component.percentagePieChart.used')}`}
          </span>
        </>
      )}
    </div>
  )
}
