import { useContext } from 'react'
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
    isSelected = false,
    disabled = false,
    onClick,
    leading,
    trailing,
    'data-key': dataKey,
  } = props

  const { closeMenu, testId } = useContext(CubeOverflowMenuContext)

  const itemTestId = testIdOf(testId, 'item')
  // The title identifies the item unless the consumer passes its own key.
  const testKey = itemTestId ? (dataKey ?? title) : undefined

  const isClickable = !!onClick

  const onItemClick = () => {
    // Without onClick, the menu stays open (for example, for a toggle).
    if (disabled || !onClick) {
      return
    }

    onClick()
    closeMenu()
  }

  return (
    <div
      className={itemContainer({ isClickable, disabled })}
      data-testid={itemTestId}
      data-key={testKey}
      onClick={onItemClick}
    >
      {leading != null && leading !== false && (
        <div className={itemLeading()}>{leading}</div>
      )}
      <div className={itemText()}>
        <div className={twMerge(itemTitle(), isSelected && 'font-semibold')}>
          {title}
        </div>
        {subText && <div className={itemSubText()}>{subText}</div>}
      </div>
      {trailing != null && trailing !== false && (
        <div className={itemTrailing()}>{trailing}</div>
      )}
    </div>
  )
}
