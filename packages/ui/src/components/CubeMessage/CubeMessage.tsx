import type { CubeTestIdProps } from '@shared-types/test-id-types'
import { testIdOf } from '@utils/testId'
import { CubeIconText } from '../CubeIconText/CubeIconText'

export type CubeMessageProps = {
  label?: string
  time?: string
  tag?: string
  title: string
  children: string
} & CubeTestIdProps

export const CubeMessage = (props: CubeMessageProps) => {
  const { children, label, time, tag, title, 'data-testid': testId } = props

  const renderLabel = () => {
    return (
      <div
        className="secondary-body2 font-semibold text-functional-text"
        data-testid={testIdOf(testId, 'label')}
      >
        {label}
      </div>
    )
  }

  const renderTime = () => {
    if (!time) return null
    return (
      <div
        className="secondary-body5 text-functional-text-light"
        data-testid={testIdOf(testId, 'time')}
      >
        Time: {time}
      </div>
    )
  }

  const renderHeader = () => {
    if (!label && !time) return null
    return (
      <div className="flex items-center justify-between">
        {renderLabel()}
        {renderTime()}
      </div>
    )
  }

  const renderTag = () => {
    if (!tag) return null
    return (
      <CubeIconText
        type="primary"
        className="bg-message-tag-bg text-message-tag-text"
        data-testid={testIdOf(testId, 'tag')}
      >
        {tag}
      </CubeIconText>
    )
  }

  return (
    <div className="flex flex-col gap-y-1" data-testid={testId || undefined}>
      {renderHeader()}
      <div className="flex items-center gap-3 rounded-[5px] bg-message-bg px-4 py-[14px]">
        {renderTag()}
        <p
          className="primary-body3 text-primary"
          data-testid={testIdOf(testId, 'title')}
        >
          {title}
        </p>
        <p
          className="primary-body3 text-functional-text"
          data-testid={testIdOf(testId, 'body')}
        >
          {children}
        </p>
      </div>
    </div>
  )
}
