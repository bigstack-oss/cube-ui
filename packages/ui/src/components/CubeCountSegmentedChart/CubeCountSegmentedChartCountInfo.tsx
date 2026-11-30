import type { CubeTestIdProps } from '@shared-types/test-id-types'
import { testIdOf } from '@utils/testId'
import { CubeCountSegmentedChartColorDot } from './CubeCountSegmentedChartColorDot'
import {
  countInfo,
  countInfoCount,
  countInfoLabel,
  countInfoName,
} from './cubeCountSegmentedChartStyles'
import type { CubeCountSegmentedChartCountInfo as CountInfo } from './cubeCountSegmentedChartTypes'

type CubeCountSegmentedChartCountInfoProps = Omit<CountInfo, 'color'> &
  Partial<Pick<CountInfo, 'color'>> &
  CubeTestIdProps

export const CubeCountSegmentedChartCountInfo = (
  props: CubeCountSegmentedChartCountInfoProps,
) => {
  const { name, color, count, 'data-testid': testId } = props

  return (
    <div
      className={countInfo()}
      data-testid={testIdOf(testId, 'item')}
      data-key={testId ? name : undefined}
    >
      <div className={countInfoLabel()}>
        {color && <CubeCountSegmentedChartColorDot color={color} />}
        <span className={countInfoName()}>{name}</span>
      </div>
      <span
        className={countInfoCount()}
        data-testid={testIdOf(testId, 'value')}
        data-key={testId ? name : undefined}
      >
        {count}
      </span>
    </div>
  )
}
