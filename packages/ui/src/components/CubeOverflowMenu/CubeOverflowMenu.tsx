import {
  cloneElement,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react'
import { createPortal } from 'react-dom'
import { isSidePlacement } from '@internals/utils/floating/splitPlacements'
import { useFloating } from '@internals/utils/floating/useFloating'
import { testIdOf } from '@utils/testId'
import { assignRefValue } from '../CubeTextarea/cubeTextareaUtils'
import { CubeOverflowMenuContext } from './cubeOverflowMenuContext'
import { CubeOverflowMenuCheckMark } from './CubeOverflowMenuCheckMark'
import { CubeOverflowMenuDivider } from './CubeOverflowMenuDivider'
import { CubeOverflowMenuGroup } from './CubeOverflowMenuGroup'
import { CubeOverflowMenuItem } from './CubeOverflowMenuItem'
import { CubeOverflowMenuSearch } from './CubeOverflowMenuSearch'
import { CubeOverflowMenuSkeleton } from './CubeOverflowMenuSkeleton'
import { CubeOverflowMenuTitle } from './CubeOverflowMenuTitle'
import { menu, menuBody, menuFooter, menuList } from './cubeOverflowMenuStyles'
import type { CubeOverflowMenuProps } from './cubeOverflowMenuTypes'
import { useOverflowMenuKeyboard } from './useOverflowMenuKeyboard'

export const CubeOverflowMenu = (props: CubeOverflowMenuProps) => {
  const {
    triggerElement,
    children,
    footer,
    search,
    scrollGroups = false,
    placement = 'bottom-left',
    'data-testid': testIdProp,
  } = props

  const testId = testIdProp || undefined

  const generatedTriggerId = useId()
  const triggerId = triggerElement.props.id || generatedTriggerId
  const menuId = useId()

  const [isOpen, setIsOpen] = useState(false)
  const isOpenRef = useRef(false)
  const isOpenedByKeyboard = useRef(false)
  const searchRef = useRef<HTMLInputElement>(null)
  const hasSearch = search != null && search !== false

  const { anchorRef, elementRef, resolvedStyles } = useFloating({
    isOpen,
    placement,
    // The design's 8px gap, below or above the trigger, or beside it.
    offsets: isSidePlacement(placement) ? { x: 8 } : { y: 8 },
    capHeightToRoom: true,
  })

  const closeMenu = useCallback(() => {
    setIsOpen(false)
    // The menu is next to the trigger, so there is nothing to scroll to.
    anchorRef.current?.focus({ preventScroll: true })
  }, [anchorRef])

  const { focusFirstItem, onMenuKeyDown } = useOverflowMenuKeyboard({
    menuRef: elementRef,
    searchRef,
    closeMenu,
  })

  // A menu with a search field starts in it, for the mouse as well, since
  // typing is what it is for. Otherwise: the first item for the keyboard, and
  // the menu itself for the mouse.
  const focusStart = useCallback(() => {
    if (searchRef.current) {
      searchRef.current.focus({ preventScroll: true })
      // A query left from last time is replaced by typing, or cleared by Esc.
      searchRef.current.select()
    } else {
      focusFirstItem()
    }
  }, [focusFirstItem])

  useEffect(() => {
    isOpenRef.current = isOpen
    if (!isOpen) return

    if (isOpenedByKeyboard.current || searchRef.current) {
      focusStart()
    } else {
      // The mouse user has not picked an item yet, but the arrow keys work.
      elementRef.current?.focus({ preventScroll: true })
    }
  }, [isOpen, elementRef, focusStart])

  const openMenu = (byKeyboard: boolean) => {
    isOpenedByKeyboard.current = byKeyboard
    setIsOpen(true)
  }

  const restoreFocus = useCallback(() => {
    // The browser moves focus to <body> when the focused item is removed.
    if (isOpenRef.current && document.activeElement === document.body) {
      ;(searchRef.current ?? elementRef.current)?.focus({ preventScroll: true })
    }
  }, [elementRef])

  const [loadingCount, setLoadingCount] = useState(0)

  const startLoading = useCallback(() => {
    setLoadingCount((count) => count + 1)
    return () => setLoadingCount((count) => count - 1)
  }, [])

  const contextValue = useMemo(
    () => ({
      closeMenu,
      restoreFocus,
      startLoading,
      searchRef,
      scrollGroups,
      menuId,
      testId,
    }),
    [closeMenu, restoreFocus, startLoading, scrollGroups, menuId, testId],
  )

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      // Where the click was when it happened: an item's onClick may have removed
      // the clicked element by now.
      const path = e.composedPath()
      const isInside = [anchorRef.current, elementRef.current].some(
        (element) => element && path.includes(element),
      )

      if (!isInside) {
        setIsOpen(false)
      }
    }

    window.addEventListener('click', onOutsideClick)

    return () => {
      window.removeEventListener('click', onOutsideClick)
    }
  }, [anchorRef, elementRef])

  // The attributes of the element that is the menu: the outer one, or the one
  // around the list when a search field sits above it.
  const menuAttributes = {
    id: menuId,
    role: 'menu',
    'aria-labelledby': triggerId,
    'aria-busy': loadingCount > 0 || undefined,
  }

  const menuContent = (
    <>
      <div className={menuList({ scrollGroups })}>{children}</div>
      {footer != null && footer !== false && (
        <div className={menuFooter()}>{footer}</div>
      )}
    </>
  )

  const clonedAnchor = cloneElement(triggerElement, {
    id: triggerId,
    'aria-haspopup': 'menu',
    'aria-expanded': isOpen,
    'aria-controls': menuId,
    // A test ID the trigger already has wins over the derived one.
    'data-testid':
      triggerElement.props['data-testid'] || testIdOf(testId, 'trigger'),
    ref: (element: HTMLElement | null) => {
      assignRefValue(triggerElement.props.ref, element)
      assignRefValue(anchorRef, element)
    },
    onClick: (e: ReactMouseEvent<HTMLElement>) => {
      if (isOpen) {
        closeMenu()
      } else {
        // Enter and Space on a button are clicks too, with a count of 0.
        openMenu(e.detail === 0)
      }
      triggerElement.props.onClick?.(e)
    },
    onKeyDown: (e: ReactKeyboardEvent<HTMLElement>) => {
      triggerElement.props.onKeyDown?.(e)
      if (e.key !== 'ArrowDown' || e.defaultPrevented) return

      e.preventDefault()
      if (isOpen) {
        focusStart()
      } else {
        openMenu(true)
      }
    },
  })

  return (
    <CubeOverflowMenuContext.Provider value={contextValue}>
      {clonedAnchor}
      {createPortal(
        <div
          ref={elementRef}
          {...(hasSearch ? {} : menuAttributes)}
          tabIndex={-1}
          className={menu({ scrollGroups })}
          style={resolvedStyles?.floatingStyle}
          data-testid={testIdOf(testId, 'menu')}
          onKeyDown={onMenuKeyDown}
        >
          {hasSearch ? (
            <>
              {search}
              {/* The field is not a menu item, so it stays outside the menu. */}
              <div {...menuAttributes} className={menuBody()}>
                {menuContent}
              </div>
            </>
          ) : (
            menuContent
          )}
        </div>,
        document.body,
      )}
    </CubeOverflowMenuContext.Provider>
  )
}

CubeOverflowMenu.Item = CubeOverflowMenuItem
CubeOverflowMenu.Group = CubeOverflowMenuGroup
CubeOverflowMenu.Divider = CubeOverflowMenuDivider
CubeOverflowMenu.Title = CubeOverflowMenuTitle
CubeOverflowMenu.Search = CubeOverflowMenuSearch
CubeOverflowMenu.Skeleton = CubeOverflowMenuSkeleton
CubeOverflowMenu.CheckMark = CubeOverflowMenuCheckMark
