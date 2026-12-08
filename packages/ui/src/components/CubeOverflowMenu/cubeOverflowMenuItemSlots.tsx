import type { ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'
import { MonochromeCheckmarkBold } from '@icons'
import { CubeToggle } from '../CubeToggle/CubeToggle'
import type { CubeOverflowMenuItemProps } from './cubeOverflowMenuTypes'

type ItemSlots = {
  leading: ReactNode
  trailing: ReactNode
}

/**
 * The content before and after the title. An item without a `type` passes it
 * as `leading` / `trailing`; each `type` is a preset that fills them.
 */
export const getItemSlots = (props: CubeOverflowMenuItemProps): ItemSlots => {
  switch (props.type) {
    case undefined:
      return { leading: props.leading, trailing: props.trailing }
    case 'menu-icon': {
      const { MenuIcon } = props
      return {
        leading: (
          <div className="mx-[3px] flex size-8 items-center justify-center rounded-[5px] bg-primary-100 p-1 group-[.group]:bg-primary-50">
            <MenuIcon className="icon-xl" />
          </div>
        ),
        trailing: undefined,
      }
    }
    case 'check-mark':
      return {
        leading: (
          <MonochromeCheckmarkBold
            className={twMerge('icon-md', !props.isChecked && 'invisible')}
          />
        ),
        trailing: undefined,
      }
    case 'custom-leading-element':
      return { leading: props.element, trailing: undefined }
    case 'toggle': {
      const { title, disabled, checked, onCheckedChange } = props
      return {
        leading: undefined,
        trailing: (
          <CubeToggle
            checked={checked}
            disabled={disabled}
            // `CubeToggle` needs an accessible name; the item title is its label.
            aria-label={title}
            onCheckedChange={(next) => onCheckedChange?.(next)}
          />
        ),
      }
    }
    case 'trailing-icon': {
      const { TrailingIcon } = props
      return {
        leading: undefined,
        trailing: <TrailingIcon className="icon-md" />,
      }
    }
    case 'plain':
    default:
      return { leading: undefined, trailing: undefined }
  }
}

/**
 * Whether a click closes the menu when the item doesn't set `closeOnClick`:
 * picking a check mark or switching a toggle keeps the menu open.
 */
export const getDefaultCloseOnClick = (
  type: CubeOverflowMenuItemProps['type'],
) => type !== 'check-mark' && type !== 'toggle'
