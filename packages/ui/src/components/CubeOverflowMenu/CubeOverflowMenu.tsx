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
import { CubeOverflowMenuSkeleton } from './CubeOverflowMenuSkeleton'
import { CubeOverflowMenuTitle } from './CubeOverflowMenuTitle'
import { menu, menuFooter, menuList } from './cubeOverflowMenuStyles'
import type { CubeOverflowMenuProps } from './cubeOverflowMenuTypes'
import { useOverflowMenuKeyboard } from './useOverflowMenuKeyboard'

export const CubeOverflowMenu = (props: CubeOverflowMenuProps) => {
  const {
    triggerElement,
    children,
    footer,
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
    closeMenu,
  })

  useEffect(() => {
    isOpenRef.current = isOpen
    if (!isOpen) return

    if (isOpenedByKeyboard.current) {
      focusFirstItem()
    } else {
      // The mouse user has not picked an item yet, but the arrow keys work.
      elementRef.current?.focus({ preventScroll: true })
    }
  }, [isOpen, elementRef, focusFirstItem])

  const openMenu = (byKeyboard: boolean) => {
    isOpenedByKeyboard.current = byKeyboard
    setIsOpen(true)
  }

  const restoreFocus = useCallback(() => {
    // The browser moves focus to <body> when the focused item is removed.
    if (isOpenRef.current && document.activeElement === document.body) {
      elementRef.current?.focus({ preventScroll: true })
    }
  }, [elementRef])

  const [loadingCount, setLoadingCount] = useState(0)

  const startLoading = useCallback(() => {
    setLoadingCount((count) => count + 1)
    return () => setLoadingCount((count) => count - 1)
  }, [])

  const contextValue = useMemo(
    () => ({ closeMenu, restoreFocus, startLoading, testId }),
    [closeMenu, restoreFocus, startLoading, testId],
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
        focusFirstItem()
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
          id={menuId}
          role="menu"
          aria-labelledby={triggerId}
          aria-busy={loadingCount > 0 || undefined}
          tabIndex={-1}
          className={menu()}
          style={resolvedStyles?.floatingStyle}
          data-testid={testIdOf(testId, 'menu')}
          onKeyDown={onMenuKeyDown}
        >
          <div className={menuList()}>{children}</div>
          {footer != null && footer !== false && (
            <div className={menuFooter()}>{footer}</div>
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
CubeOverflowMenu.Skeleton = CubeOverflowMenuSkeleton
CubeOverflowMenu.CheckMark = CubeOverflowMenuCheckMark
