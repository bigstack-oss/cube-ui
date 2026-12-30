import { cva } from 'class-variance-authority'
import type { ClassValue } from 'class-variance-authority/types'
import type { CubeNotificationType } from '../cubeNotificationTypes'

/**
 * The left part when the notification has a `detail`: the icon and the title
 * in one column, the message in the next, and the detail below the message.
 * A long title wraps at half the width, so the message always keeps room.
 */
export const inlineNotificationBody = cva(
  'grid min-w-0 flex-1 items-start gap-x-2',
  {
    variants: {
      hasLead: {
        true: 'grid-cols-[fit-content(50%)_minmax(0,1fr)]',
        false: 'grid-cols-[minmax(0,1fr)]',
      },
    },
  },
)

export const inlineNotificationMessage = cva('row-start-1 min-w-0', {
  variants: {
    hasLead: { true: 'col-start-2', false: 'col-start-1' },
  },
})

export const inlineNotificationDetail = cva('row-start-2 min-w-0', {
  variants: {
    hasLead: { true: 'col-start-2', false: 'col-start-1' },
    hasMessage: { true: 'mt-3', false: '' },
  },
})

export const inlineNotification = cva(
  [
    'flex min-h-[44px] w-full gap-3 rounded-[5px] border px-4 py-[14px]',
    'primary-body4 text-functional-text-light',
    'shadow-xs',
  ],
  {
    variants: {
      type: {
        neutral:
          'border-notification-neutral-border bg-notification-neutral-bg',
        positive: 'border-status-positive bg-green-0',
        warning: 'border-status-warning bg-yellow-0',
        error: 'border-status-negative bg-red-0',
      } satisfies Record<CubeNotificationType, ClassValue>,
      isClose: {
        true: 'hidden',
      },
    },
    defaultVariants: {
      type: 'neutral',
      isClose: false,
    },
  },
)
