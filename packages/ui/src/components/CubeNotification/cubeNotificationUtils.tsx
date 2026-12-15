import { cloneElement } from 'react'
import {
  MonochromeCheckmarkCircleFill,
  MonochromeWarningAltFilled,
  MonochromeWarningFilled,
} from '@icons'
import { CubeHyperlink } from '../CubeHyperlink/CubeHyperlink'
import { CubeNotificationCloseButton } from './CubeNotificationCloseButton'
import type {
  CubeNotificationBaseProps,
  CubeNotificationType,
} from './cubeNotificationTypes'

export const renderIcon = (type: CubeNotificationType) => {
  switch (type) {
    case 'positive':
      return (
        <MonochromeCheckmarkCircleFill
          className="icon-md shrink-0 text-status-positive"
          aria-hidden
        />
      )
    case 'warning':
      return (
        <MonochromeWarningAltFilled
          className="icon-md shrink-0 text-status-warning"
          aria-hidden
        />
      )
    case 'error':
      return (
        <MonochromeWarningFilled
          className="icon-md shrink-0 text-status-negative"
          aria-hidden
        />
      )
    default:
      return null
  }
}

export const renderTitle = (title?: string, testId?: string) => {
  if (!title) {
    return null
  }
  return (
    <div className="font-semibold text-functional-title" data-testid={testId}>
      {title}
    </div>
  )
}

export const renderLink = (link?: CubeNotificationBaseProps['link']) => {
  if (!link) {
    return null
  }

  const { className, href, onClick, Container, text } = link

  const cubeHyperlink = (
    <CubeHyperlink
      size="sm"
      variant="text-inline"
      className={className}
      href={href}
      onClick={onClick}
    >
      {text}
    </CubeHyperlink>
  )

  if (Container) {
    return cloneElement(Container, {
      children: cubeHyperlink,
    })
  }

  return cubeHyperlink
}

export const renderCloseButton = (handleClose: () => void, testId?: string) => {
  return <CubeNotificationCloseButton onClick={handleClose} testId={testId} />
}
