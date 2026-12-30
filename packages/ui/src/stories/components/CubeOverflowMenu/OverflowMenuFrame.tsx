import type { PropsWithChildren, ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'
import { CubeOverflowMenuContext } from '@components/CubeOverflowMenu/cubeOverflowMenuContext'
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
  /** Each group scrolls on its own, as with the menu's `scrollGroups`. */
  scrollGroups?: boolean
}>

/**
 * A static, always-visible panel with the menu's own styles, so the Gallery
 * can show menu content without opening a floating menu.
 */
export const OverflowMenuFrame = (props: OverflowMenuFrameProps) => {
  const { children, footer, search, scrollGroups = false } = props

  return (
    // The role its items need around them. With a search field, the field stays
    // outside it, as in the real menu.
    <CubeOverflowMenuContext.Provider
      value={{
        closeMenu: () => undefined,
        restoreFocus: () => undefined,
        startLoading: () => () => undefined,
        scrollGroups,
      }}
    >
      <div
        {...(search ? {} : { role: 'menu', 'aria-label': 'Menu preview' })}
        className={twMerge(menu({ scrollGroups }), 'w-fit')}
      >
        {search}
        <div
          {...(search ? { role: 'menu', 'aria-label': 'Menu preview' } : {})}
          className={search ? menuBody() : undefined}
        >
          <div className={menuList({ scrollGroups })}>{children}</div>
          {footer && <div className={menuFooter()}>{footer}</div>}
        </div>
      </div>
    </CubeOverflowMenuContext.Provider>
  )
}
