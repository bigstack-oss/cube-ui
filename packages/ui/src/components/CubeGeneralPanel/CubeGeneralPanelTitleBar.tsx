import { testIdOf } from '@utils/testId'
import { CubeHyperlink } from '../CubeHyperlink/CubeHyperlink'
import { CubeSkeleton } from '../CubeSkeleton/CubeSkeleton'
import { generalPanelTitleBar } from './cubeGeneralPanelStyles'
import type { CubeGeneralPanelTitleBarProps } from './cubeGeneralPanelTypes'

export const CubeGeneralPanelTitleBar = (
  props: CubeGeneralPanelTitleBarProps,
) => {
  const {
    title,
    hyperLinkProps,
    time,
    isTimeLoading = false,
    dropdown,
    'data-testid': testId,
  } = props

  const renderTime = () => {
    if (isTimeLoading) return <CubeSkeleton className="h-[13px] w-[97px]" />
    if (!time) return null

    return (
      <span
        className="secondary-body5 text-functional-text-light"
        data-testid={testIdOf(testId, 'time')}
      >
        {time}
      </span>
    )
  }

  const timeElement = renderTime()

  return (
    <div className={generalPanelTitleBar()} data-testid={testId || undefined}>
      <div className="flex items-center gap-x-3">
        <span
          className="secondary-body1 text-functional-text-light"
          data-testid={testIdOf(testId, 'title')}
        >
          {title}
        </span>
        {hyperLinkProps && (
          <CubeHyperlink
            variant="text-inline"
            size="sm"
            data-testid={testIdOf(testId, 'link')}
            {...hyperLinkProps}
          />
        )}
      </div>
      {(timeElement || dropdown) && (
        <div className="flex items-end gap-x-2">
          {timeElement}
          {dropdown}
        </div>
      )}
    </div>
  )
}
