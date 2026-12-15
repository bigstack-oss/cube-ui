import type { PropsWithChildren, ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'
import {
  menu,
  menuFooter,
  menuList,
} from '@components/CubeOverflowMenu/cubeOverflowMenuStyles'

type OverflowMenuFrameProps = PropsWithChildren<{
  footer?: ReactNode
}>

/**
 * A static, always-visible panel with the menu's own styles, so the Gallery
 * can show menu content without opening a floating menu.
 */
export const OverflowMenuFrame = (props: OverflowMenuFrameProps) => {
  const { children, footer } = props

  return (
    // The role its items need around them.
    <div
      role="menu"
      aria-label="Menu preview"
      className={twMerge(menu(), 'w-fit')}
    >
      <div className={menuList()}>{children}</div>
      {footer && <div className={menuFooter()}>{footer}</div>}
    </div>
  )
}
