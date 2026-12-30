import { useState, type PropsWithChildren, type ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'
import type { PropsWithClassName } from '@shared-types/react-types'
import type { CubeTestIdProps } from '@shared-types/test-id-types'
import { testIdOf } from '@utils/testId'
import type { CubeNotificationBaseProps } from '../cubeNotificationTypes'
import {
  renderCloseButton,
  renderIcon,
  renderLink,
  renderTitle,
} from '../cubeNotificationUtils'
import {
  inlineNotification,
  inlineNotificationBody,
  inlineNotificationDetail,
  inlineNotificationMessage,
} from './cubeInlineNotificationStyles'
import { CubeInlineNotificationSkeleton } from './CubeInlineNotificationSkeleton'

export type CubeInlineNotificationProps = PropsWithChildren<
  PropsWithClassName &
    CubeNotificationBaseProps &
    CubeTestIdProps & {
      isLoading?: boolean
      skeletonClassName?: string
      /**
       * @default true
       */
      isClosable?: boolean
      /**
       * A block below the message, such as a `CubeLogConsole`. It starts at the
       * left edge of the message and fills the rest of the notification's width;
       * the icon, the title and the message stay in one row above it, and the
       * link and the close button stay at the top right. A falsy value means
       * no detail.
       */
      detail?: ReactNode
    }
>

export const CubeInlineNotification = (props: CubeInlineNotificationProps) => {
  const {
    type = 'neutral',
    title,
    children,
    link,
    onClose: onCloseProp,
    isLoading,
    className: classNameProp,
    skeletonClassName,
    isClosable = true,
    detail,
    'data-testid': testIdProp,
  } = props

  const testId = testIdProp || undefined
  // The icon and the title are one column of the grid, if either is there.
  const hasLead = type !== 'neutral' || !!title

  const [close, setClose] = useState(false)

  const handleClose = () => {
    onCloseProp?.()
    setClose(true)
  }

  if (isLoading)
    return (
      <CubeInlineNotificationSkeleton
        hasIcon={type !== 'neutral'}
        hasTitle={!!title}
        hasSubtitle={!!children}
        hasLink={!!link}
        className={skeletonClassName}
      />
    )

  return (
    <div
      className={twMerge(
        inlineNotification({ type, isClose: close }),
        classNameProp,
      )}
      data-testid={testId}
    >
      {detail ? (
        <div className={inlineNotificationBody({ hasLead })}>
          {hasLead && (
            <div className="flex items-start gap-2">
              {renderIcon(type)}
              {renderTitle(title, testIdOf(testId, 'title'))}
            </div>
          )}
          <div className={inlineNotificationMessage({ hasLead })}>
            {children}
          </div>
          <div
            className={inlineNotificationDetail({
              hasLead,
              hasMessage: hasLead || !!children,
            })}
            data-testid={testIdOf(testId, 'detail')}
          >
            {detail}
          </div>
        </div>
      ) : (
        <div className="flex flex-1 items-start gap-2">
          {renderIcon(type)}
          {renderTitle(title, testIdOf(testId, 'title'))}
          {children}
        </div>
      )}
      <div className="flex items-center gap-2 self-start">
        {renderLink(link)}
        {isClosable &&
          renderCloseButton(handleClose, testIdOf(testId, 'close'))}
      </div>
    </div>
  )
}

CubeInlineNotification.Skeleton = CubeInlineNotificationSkeleton
