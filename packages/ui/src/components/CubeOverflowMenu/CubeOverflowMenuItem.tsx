import { useContext } from 'react'
import { twMerge } from 'tailwind-merge'
import { testIdOf } from '@utils/testId'
import { CubeOverflowMenuContext } from './cubeOverflowMenuContext'
import {
  getDefaultCloseOnClick,
  getItemSlots,
} from './cubeOverflowMenuItemSlots'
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
    type,
    title,
    isSelected = false,
    boldTitle = false,
    subText,
    disabled = false,
    closeOnClick = getDefaultCloseOnClick(type),
  } = props

  const { closeMenu, testId } = useContext(CubeOverflowMenuContext)

  const itemTestId = testIdOf(testId, 'item')
  // The title identifies the item unless the consumer passes its own key.
  const testKey = itemTestId ? (props['data-key'] ?? title) : undefined

  const hasOnClickProp = 'onClick' in props

  const { leading, trailing } = getItemSlots(props)

  const onClick = () => {
    if (disabled || !hasOnClickProp) {
      return
    }

    props.onClick?.()

    if (closeOnClick) {
      closeMenu()
    }
  }

  return (
    <div
      className={itemContainer({ hasOnClickProp, disabled })}
      data-testid={itemTestId}
      data-key={testKey}
      onClick={onClick}
    >
      {leading != null && leading !== false && (
        <div className={itemLeading()}>{leading}</div>
      )}
      <div className={itemText()}>
        <div
          className={twMerge(
            itemTitle(),
            (isSelected || boldTitle) && 'font-semibold',
          )}
        >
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
