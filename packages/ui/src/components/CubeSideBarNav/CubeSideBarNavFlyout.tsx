import {
  type RefObject,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type PropsWithChildren,
} from 'react'
import { createPortal } from 'react-dom'
import { twMerge } from 'tailwind-merge'
import { testIdOf } from '@utils/testId'
import { useFloating } from '@internals/utils/floating/useFloating'
import { menu, menuList } from '../CubeOverflowMenu/cubeOverflowMenuStyles'
import { CubeSideBarNavContext } from './cubeSideBarNavContext'
import { CubeSideBarNavFlyoutContext } from './cubeSideBarNavFlyoutContext'
import { CubeSideBarNavRow } from './CubeSideBarNavRow'
import type { CubeSideBarNavFlyoutProps } from './cubeSideBarNavTypes'

/**
 * How long the pointer may be between the row and its list (a gap of 8px)
 * before the list closes.
 */
const CLOSE_DELAY_MS = 150

type FlyoutMenuProps = PropsWithChildren<{
  anchorRef: RefObject<HTMLElement | null>
  /** What the list is, for screen readers. */
  label: string
  /** Moves focus to the first item, for a list opened with the keyboard. */
  focusOnOpen: boolean
  testId?: string
  onClose: () => void
  onMouseEnter: () => void
  onMouseLeave: () => void
}>

/**
 * The list. It exists only while the flyout is open, so its place is measured
 * from the row as it is then.
 */
const FlyoutMenu = (props: FlyoutMenuProps) => {
  const {
    anchorRef,
    label,
    focusOnOpen,
    testId,
    onClose,
    onMouseEnter,
    onMouseLeave,
    children,
  } = props

  const { elementRef, resolvedStyles } = useFloating<
    HTMLElement,
    HTMLDivElement
  >({
    isOpen: true,
    anchorRef,
    placement: 'right-top',
    // The design's 8px gap, beside the row.
    offsets: { x: 8 },
    capHeightToRoom: true,
  })

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (
        !elementRef.current?.contains(target) &&
        !anchorRef.current?.contains(target)
      ) {
        onClose()
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      // Focus goes back to the row only if it was on the row or in the list.
      // A list the pointer opened does not own the focus: if it is in a field
      // elsewhere, it stays there.
      const active = document.activeElement
      const hadFocus =
        elementRef.current?.contains(active) ||
        anchorRef.current?.contains(active)
      onClose()
      if (hadFocus) anchorRef.current?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [anchorRef, elementRef, onClose])

  // Focus waits for the list to be placed: until then it is invisible, and an
  // invisible element cannot take focus.
  const hasFocused = useRef(false)
  useEffect(() => {
    if (!focusOnOpen || !resolvedStyles || hasFocused.current) return
    hasFocused.current = true
    elementRef.current?.querySelector<HTMLElement>('a, button')?.focus()
  }, [focusOnOpen, resolvedStyles, elementRef])

  return createPortal(
    <div
      ref={elementRef}
      role="group"
      aria-label={label}
      // Until it is placed, it is measured but not seen.
      className={twMerge(menu(), !resolvedStyles && 'invisible')}
      style={resolvedStyles?.floatingStyle}
      data-testid={testIdOf(testId, 'menu')}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className={menuList()}>{children}</div>
    </div>,
    document.body,
  )
}

/**
 * `hover`: open while the pointer is over the row or the list.
 * `pinned`: opened with a click or Enter, so it stays until it is closed.
 */
type FlyoutMode = 'closed' | 'hover' | 'pinned'

/**
 * A page that opens a short list of pages beside it. The list opens while the
 * pointer is over the row or the list. A click or Enter opens it and keeps it
 * open, until the row is clicked again, Esc is pressed, or something else is
 * pressed. Put `CubeSideBarNav.FlyoutItem` in it.
 */
export const CubeSideBarNavFlyout = (props: CubeSideBarNavFlyoutProps) => {
  const {
    label,
    isCurrent = false,
    notificationCount,
    children,
    'data-key': dataKey,
  } = props

  const { testId } = useContext(CubeSideBarNavContext)

  const rowRef = useRef<HTMLElement>(null)
  const closeTimer = useRef<number | undefined>(undefined)
  const [mode, setMode] = useState<FlyoutMode>('closed')
  const [isOpenedByKeyboard, setIsOpenedByKeyboard] = useState(false)

  const isOpen = mode !== 'closed'

  const cancelClose = () => window.clearTimeout(closeTimer.current)

  // A pinned flyout stays pinned while the pointer comes and goes.
  const openOnHover = () => {
    cancelClose()
    // A list the pointer opens does not take the focus, even if the last one
    // was opened with the keyboard.
    if (mode === 'closed') setIsOpenedByKeyboard(false)
    setMode((was) => (was === 'closed' ? 'hover' : was))
  }

  const closeSoon = () => {
    cancelClose()
    closeTimer.current = window.setTimeout(
      () => setMode((was) => (was === 'hover' ? 'closed' : was)),
      CLOSE_DELAY_MS,
    )
  }

  const close = useCallback(() => setMode('closed'), [])

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  return (
    <CubeSideBarNavFlyoutContext.Provider value={{ closeFlyout: close }}>
      <CubeSideBarNavRow
        variant="subParent"
        label={label}
        isCurrent={isCurrent}
        notificationCount={notificationCount}
        aria-expanded={isOpen}
        ref={rowRef}
        onClick={(event) => {
          cancelClose()
          // A key press on a button reports a click with no pointer: detail 0.
          setIsOpenedByKeyboard(event.detail === 0)
          // A click on a list the pointer opened keeps it open.
          setMode((was) => (was === 'pinned' ? 'closed' : 'pinned'))
        }}
        onMouseEnter={openOnHover}
        onMouseLeave={closeSoon}
        data-key={dataKey}
      />
      {isOpen && (
        <FlyoutMenu
          anchorRef={rowRef}
          label={label}
          focusOnOpen={isOpenedByKeyboard}
          testId={testId}
          onClose={close}
          onMouseEnter={openOnHover}
          onMouseLeave={closeSoon}
        >
          {children}
        </FlyoutMenu>
      )}
    </CubeSideBarNavFlyoutContext.Provider>
  )
}
