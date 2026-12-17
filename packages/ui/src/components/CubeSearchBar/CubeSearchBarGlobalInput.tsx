import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type KeyboardEvent,
} from 'react'
import { createPortal } from 'react-dom'
import { twMerge } from 'tailwind-merge'
import { MonochromeSearch, MonochromeXSmall } from '@icons'
import { useCubeUiTranslation } from '@i18n/useCubeUiTranslation'
import type { CubeTestIdProps } from '@shared-types/test-id-types'
import { useListbox } from '@internals/hooks/useListbox'
import { useFloating } from '@internals/utils/floating/useFloating'
import { testIdOf } from '@utils/testId'
import { useMergedRef } from '@utils/useMergedRef'
import {
  CubeSearchBarActiveIdContext,
  CubeSearchBarFocusInputContext,
  CubeSearchBarTestIdContext,
} from './cubeSearchBarContext'
import { CubeSearchBarGlobalItem } from './CubeSearchBarGlobalItem'
import {
  clearButton,
  clearIcon,
  dropdownMenu,
  globalInput,
  inputIcons,
  searchIcon,
} from './cubeSearchBarStyles'
import type {
  CubeSearchBarGlobalProps,
  CubeSearchBarGlobalVariant,
} from './cubeSearchBarTypes'
import { checkIsDropdownChildValid } from './cubeSearchBarUtils'

type CubeSearchBarGlobalInputProps = ComponentProps<'input'> &
  CubeTestIdProps &
  Pick<CubeSearchBarGlobalProps, 'children' | 'onInputClear'> & {
    variant: CubeSearchBarGlobalVariant
  }

export const CubeSearchBarGlobalInput = (
  props: CubeSearchBarGlobalInputProps,
) => {
  const { t } = useCubeUiTranslation()

  const {
    variant,
    children,
    ref: inputRef,
    value,
    placeholder = t('component.searchBar.global.search'),
    className,
    onChange: onInputChange,
    onInputClear,
    ...restProps
  } = props

  const [dropdownOpen, setDropdownOpen] = useState(false)

  const localInputRef = useRef<HTMLInputElement | null>(null)
  const setInputRef = useMergedRef(inputRef, localInputRef)

  const focusInput = useCallback(() => localInputRef.current?.focus(), [])

  // After a clear, focus goes back to the input, not to the page.
  const handleClearClick = () => {
    onInputClear?.()
    focusInput()
  }

  const hasInputValue = typeof value === 'string' && value.trim() !== ''

  const testId = restProps['data-testid'] || undefined

  const hasMenuItems = checkIsDropdownChildValid(
    children,
    CubeSearchBarGlobalItem,
  )

  // Typing opens the list again, also after Escape or an outside click.
  useEffect(() => {
    setDropdownOpen(hasInputValue)
  }, [hasInputValue, value])

  const isOpen = hasMenuItems && hasInputValue && dropdownOpen

  const { anchorRef, elementRef, resolvedStyles } = useFloating<
    HTMLDivElement,
    HTMLDivElement
  >({
    isOpen,
    placement: 'bottom-left',
    offsets: {
      y: 8,
    },
  })

  const listboxId = useId()

  const openDropdown = useCallback(() => setDropdownOpen(true), [])
  const closeDropdown = useCallback(() => setDropdownOpen(false), [])
  const clearOnEscape = () => {
    if (!hasInputValue || !onInputClear) return false
    onInputClear()
    return true
  }

  // Focus stays in the input; the active suggestion is announced instead.
  const { activeId, onKeyDown } = useListbox({
    isOpen,
    open: openDropdown,
    close: closeDropdown,
    popupRef: elementRef,
    resetKey: value,
    autocomplete: true,
    onEscapeWhenClosed: clearOnEscape,
  })

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    restProps.onKeyDown?.(event)
    if (event.defaultPrevented) return

    if (event.nativeEvent.isComposing || event.keyCode === 229) return

    // Shift+Delete removes the active recent suggestion.
    if (event.key === 'Delete' && event.shiftKey) {
      const remove = activeId
        ? document
            .getElementById(activeId)
            ?.querySelector<HTMLElement>('[data-remove-suggestion]')
        : null
      if (remove) {
        event.preventDefault()
        remove.click()
      }
      return
    }

    // Without suggestions the arrows keep moving the caret.
    const isArrow = event.key === 'ArrowDown' || event.key === 'ArrowUp'
    if (isArrow && !hasMenuItems) return

    onKeyDown(event)
  }

  // A name for the input and the list: the app's own, or else the placeholder.
  const nameProps = restProps['aria-labelledby']
    ? { 'aria-labelledby': restProps['aria-labelledby'] }
    : { 'aria-label': restProps['aria-label'] || placeholder || undefined }

  const handleClickOutside = useCallback(
    (event: MouseEvent) => {
      // The path, because the clicked element may be gone by now.
      const path = event.composedPath()

      const isInPath = (element: Element | null) =>
        element !== null && path.includes(element)

      const isTrigger = isInPath(anchorRef.current)
      const isMenu = isInPath(elementRef.current)

      if (!isTrigger && !isMenu) {
        setDropdownOpen(false)
      }
    },
    [anchorRef, elementRef],
  )

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [handleClickOutside])

  return (
    <div className="w-full">
      <div ref={anchorRef} className="relative flex w-full items-center">
        <input
          {...restProps}
          data-testid={testId}
          ref={setInputRef}
          type="text"
          value={value ?? ''}
          onChange={onInputChange}
          placeholder={placeholder}
          autoComplete="off"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={children ? listboxId : undefined}
          aria-autocomplete="list"
          aria-activedescendant={activeId}
          {...nameProps}
          onKeyDown={handleKeyDown}
          className={twMerge(
            globalInput({ variant, hasInputValue }),
            className,
          )}
        />
        <span className={inputIcons()}>
          {hasInputValue && (
            <button
              type="button"
              className={clearButton()}
              aria-label={t('component.searchBar.clear')}
              disabled={restProps.disabled}
              data-testid={testIdOf(testId, 'clear')}
              onClick={handleClearClick}
            >
              <MonochromeXSmall className={clearIcon()} aria-hidden />
            </button>
          )}
          <MonochromeSearch className={searchIcon()} aria-hidden />
        </span>
      </div>
      {children &&
        createPortal(
          <div
            ref={elementRef}
            id={listboxId}
            role="listbox"
            {...nameProps}
            className={dropdownMenu({ variant: 'global' })}
            style={resolvedStyles?.floatingStyle}
            data-testid={testIdOf(testId, 'menu')}
            // The suggestions are not focusable. Pressing one must not take
            // focus away from the input.
            onMouseDown={(e) => e.preventDefault()}
          >
            <CubeSearchBarTestIdContext.Provider value={testId}>
              <CubeSearchBarFocusInputContext.Provider value={focusInput}>
                <CubeSearchBarActiveIdContext.Provider value={activeId}>
                  {children}
                </CubeSearchBarActiveIdContext.Provider>
              </CubeSearchBarFocusInputContext.Provider>
            </CubeSearchBarTestIdContext.Provider>
          </div>,
          document.body,
        )}
    </div>
  )
}
