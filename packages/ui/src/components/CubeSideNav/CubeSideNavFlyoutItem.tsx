import { useContext } from 'react'
import { twMerge } from 'tailwind-merge'
import { testIdOf } from '@utils/testId'
import {
  itemContainer,
  itemTitle,
} from '../CubeOverflowMenu/cubeOverflowMenuStyles'
import { CubeSideNavContext } from './cubeSideNavContext'
import { CubeSideNavFlyoutContext } from './cubeSideNavFlyoutContext'
import type { CubeSideNavFlyoutItemProps } from './cubeSideNavTypes'
import { isPlainLeftClick } from './cubeSideNavUtils'

const control =
  'w-full text-left focus-visible:outline-2 focus-visible:outline-primary-300'

/**
 * A page in a `CubeSideNav.Flyout`. It is a link when it has an `href`, and a
 * button otherwise.
 */
export const CubeSideNavFlyoutItem = (props: CubeSideNavFlyoutItemProps) => {
  const { label, isCurrent = false, href, onClick, 'data-key': dataKey } = props

  const { testId } = useContext(CubeSideNavContext)
  const { closeFlyout } = useContext(CubeSideNavFlyoutContext)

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
      aria-current={isCurrent ? 'true' : undefined}
      onClick={(event) => {
        closeFlyout()
        onClick?.(event)
      }}
    >
      {content}
    </button>
  )
}
