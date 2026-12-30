import type { PropsWithChildren, ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'
import {
  menu,
  menuBody,
  menuFooter,
  menuList,
} from '@components/CubeOverflowMenu/cubeOverflowMenuStyles'

type OverflowMenuFrameProps = PropsWithChildren<{
  footer?: ReactNode
  /** A `CubeOverflowMenu.Search`, which then sits above the menu role. */
  search?: ReactNode
}>

/**
 * A static, always-visible panel with the menu's own styles, so the Gallery
 * can show menu content without opening a floating menu.
 */
export const OverflowMenuFrame = (props: OverflowMenuFrameProps) => {
  const { children, footer, search } = props

  return (
    // The role its items need around them. With a search field, the field stays
    // outside it, as in the real menu.
    <div
      {...(search ? {} : { role: 'menu', 'aria-label': 'Menu preview' })}
      className={twMerge(menu(), 'w-fit')}
    >
      {search}
      <div
        {...(search ? { role: 'menu', 'aria-label': 'Menu preview' } : {})}
        className={search ? menuBody() : undefined}
      >
        <div className={menuList()}>{children}</div>
        {footer && <div className={menuFooter()}>{footer}</div>}
      </div>
    </div>
  )
}
