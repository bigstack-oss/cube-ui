import type { CubeTestIdProps } from '@shared-types/test-id-types'
import { testIdOf } from '@utils/testId'
import { CubeProgressBar } from '../CubeProgressBar/CubeProgressBar'
import { CubeResourceUsageBar } from '../CubeProgressBar/CubeResourceUsageBar'
import type { CubeProgressBarProps } from '../CubeProgressBar/cubeProgressBarTypes'

export type CubeProgressBarChartProps = {
  title: string
  subtext?: string
  /**
   * @default false
   */
  isLoading?: boolean
  skeletonClassName?: string
} & Pick<CubeProgressBarProps, 'progress' | 'className'> &
  CubeTestIdProps

export const CubeProgressBarChart = (props: CubeProgressBarChartProps) => {
  const {
    title,
    subtext,
    isLoading = false,
    skeletonClassName,
    progress,
    'data-testid': testId,
    ...restProps
  } = props

  return (
    <div
      className="flex flex-1 flex-col items-stretch gap-y-[14px]"
      data-testid={testId || undefined}
    >
      <div className="flex items-center gap-x-3">
        <span
          className="primary-body3 text-functional-text"
          data-testid={testIdOf(testId, 'title')}
        >
          {title}
        </span>
        <span
          className="primary-body3 text-functional-text"
          data-testid={testIdOf(testId, 'subtext')}
        >
          {subtext}
        </span>
      </div>
      {isLoading ? (
        <CubeProgressBar.Skeleton className={skeletonClassName} />
      ) : (
        <CubeResourceUsageBar
          {...restProps}
          progress={progress}
          data-testid={testIdOf(testId, 'progress')}
        />
      )}
    </div>
  )
}
