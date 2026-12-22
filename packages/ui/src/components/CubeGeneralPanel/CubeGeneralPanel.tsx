import { twMerge } from 'tailwind-merge'
import { testIdOf } from '@utils/testId'
import { CubeGeneralPanelContainer } from './CubeGeneralPanelContainer'
import { CubeGeneralPanelTitleBar } from './CubeGeneralPanelTitleBar'
import { generalPanel } from './cubeGeneralPanelStyles'
import type { CubeGeneralPanelProps } from './cubeGeneralPanelTypes'

export const CubeGeneralPanel = (props: CubeGeneralPanelProps) => {
  const {
    children,
    className: classNameProps,
    containerClassName,
    topic,
    leftSlot,
    rightSlot,
    subtext,
    titleBarProps,
    'data-testid': testId,
  } = props

  const renderHeader = () => {
    if (!topic && !leftSlot && !rightSlot) return null

    return (
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-x-3">
          {topic && (
            <span
              className="secondary-h4 font-semibold text-functional-title"
              data-testid={testIdOf(testId, 'title')}
            >
              {topic}
            </span>
          )}
          {leftSlot}
        </div>
        <div className="flex items-center gap-x-3">{rightSlot}</div>
      </div>
    )
  }

  return (
    <CubeGeneralPanelContainer
      className={containerClassName}
      data-testid={testId}
    >
      {titleBarProps && (
        <CubeGeneralPanelTitleBar
          data-testid={testIdOf(testId, 'header')}
          {...titleBarProps}
        />
      )}
      <div className={twMerge(generalPanel(), classNameProps)}>
        {renderHeader()}
        {subtext && (
          <span
            className="primary-body3 text-functional-text"
            data-testid={testIdOf(testId, 'subtext')}
          >
            {subtext}
          </span>
        )}
        <div
          className="primary-body5 text-functional-text-light"
          data-testid={testIdOf(testId, 'body')}
        >
          {children}
        </div>
      </div>
    </CubeGeneralPanelContainer>
  )
}

CubeGeneralPanel.Container = CubeGeneralPanelContainer
CubeGeneralPanel.TitleBar = CubeGeneralPanelTitleBar
