import { useContext } from 'react'
import { twMerge } from 'tailwind-merge'
import { testIdOf } from '@utils/testId'
import {
  itemContainer,
  itemTitle,
} from '../CubeOverflowMenu/cubeOverflowMenuStyles'
import { CubeSideBarNavContext } from './cubeSideBarNavContext'
import { CubeSideBarNavFlyoutContext } from './cubeSideBarNavFlyoutContext'
import type { CubeSideBarNavFlyoutItemProps } from './cubeSideBarNavTypes'
import { isPlainLeftClick } from './cubeSideBarNavUtils'

const control =
  'w-full text-left focus-visible:outline-2 focus-visible:outline-primary-300'

/**
 * A page in a `CubeSideBarNav.Flyout`. It is a link when it has an `href`, and a
 * button otherwise.
 */
export const CubeSideBarNavFlyoutItem = (
  props: CubeSideBarNavFlyoutItemProps,
) => {
  const { label, isCurrent = false, href, onClick, 'data-key': dataKey } = props

  const { testId } = useContext(CubeSideBarNavContext)
  const { closeFlyout } = useContext(CubeSideBarNavFlyoutContext)

  const itemTestId = testIdOf(testId, 'item')

  const className = twMerge(
    itemContainer({ isClickable: true, disabled: false }),
    control,
    isCurrent && 'bg-functional-hover-grey',
  )

  const content = (
    <span
      className={twMerge(itemTitle(), 'py-[7px]', isCurrent && 'font-semibold')}
    >
      {label}
    </span>
  )

  const shared = {
    className,
    'data-testid': itemTestId,
    'data-key': itemTestId ? (dataKey ?? label) : undefined,
  }

  if (href) {
    return (
      <a
        {...shared}
        href={href}
        aria-current={isCurrent ? 'page' : undefined}
        onClick={(event) => {
          closeFlyout()
          if (!onClick || !isPlainLeftClick(event)) return
          event.preventDefault()
          onClick(event)
        }}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      {...shared}
      type="button"
      aria-current={isCurrent ? 'page' : undefined}
      onClick={(event) => {
        closeFlyout()
        onClick?.(event)
      }}
    >
      {content}
    </button>
  )
}
