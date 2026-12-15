import { useContext, useEffect, useId } from 'react'
import { twMerge } from 'tailwind-merge'
import { testIdOf } from '@utils/testId'
import { CubeOverflowMenuContext } from './cubeOverflowMenuContext'
import {
  itemContainer,
  itemLeading,
  itemSubText,
  itemText,
  itemTitle,
  itemTrailing,
} from './cubeOverflowMenuStyles'
import type { CubeOverflowMenuItemProps } from './cubeOverflowMenuTypes'

export const CubeOverflowMenuItem = (props: CubeOverflowMenuItemProps) => {
  const {
    title,
    subText,
    isSelected,
    disabled = false,
    onClick,
    closeOnClick = true,
    leading,
    trailing,
    'data-key': dataKey,
  } = props

  const titleId = useId()
  const subTextId = useId()

  const { closeMenu, restoreFocus, testId } = useContext(
    CubeOverflowMenuContext,
  )

  useEffect(() => restoreFocus, [restoreFocus])

  const itemTestId = testIdOf(testId, 'item')
  // The title identifies the item unless the consumer passes its own key.
  const testKey = itemTestId ? (dataKey ?? title) : undefined

  const isClickable = !!onClick && !disabled

  const onItemClick = () => {
    if (!isClickable) return

    // Closing puts focus on the trigger. It comes first, so an action that
    // moves focus wins, and a dialog it opens gives focus back to the trigger.
    if (closeOnClick) closeMenu()
    onClick()
  }

  return (
    <div
      role={isSelected === undefined ? 'menuitem' : 'menuitemcheckbox'}
      aria-checked={isSelected}
      // An item that does nothing can still be reached, so it can be read.
      aria-disabled={!isClickable || undefined}
      aria-labelledby={titleId}
      aria-describedby={subText ? subTextId : undefined}
      tabIndex={-1}
      className={itemContainer({ isClickable, disabled })}
      data-testid={itemTestId}
      data-key={testKey}
      onClick={onItemClick}
    >
      {/* A menu item cannot hold a control, so its slots are for show. */}
      {leading != null && leading !== false && (
        <div className={itemLeading()} inert>
          {leading}
        </div>
      )}
      <div className={itemText()}>
        <div
          id={titleId}
          className={twMerge(itemTitle(), isSelected && 'font-semibold')}
        >
          {title}
        </div>
        {subText && (
          <div id={subTextId} className={itemSubText()}>
            {subText}
          </div>
        )}
      </div>
      {trailing != null && trailing !== false && (
        <div className={itemTrailing()} inert>
          {trailing}
        </div>
      )}
    </div>
  )
}
