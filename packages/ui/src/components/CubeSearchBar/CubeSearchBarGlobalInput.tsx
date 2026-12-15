import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
} from 'react'
import { createPortal } from 'react-dom'
import { twMerge } from 'tailwind-merge'
import { MonochromeSearch, MonochromeXSmall } from '@icons'
import { useCubeUiTranslation } from '@i18n/useCubeUiTranslation'
import type { CubeTestIdProps } from '@shared-types/test-id-types'
import { useFloating } from '@internals/utils/floating/useFloating'
import { testIdOf } from '@utils/testId'
import { useMergedRef } from '@utils/useMergedRef'
import {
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

  useEffect(() => {
    setDropdownOpen(hasInputValue)
  }, [hasInputValue])

  const { anchorRef, elementRef, resolvedStyles } = useFloating<
    HTMLDivElement,
    HTMLDivElement
  >({
    isOpen: hasMenuItems && hasInputValue && dropdownOpen,
    placement: 'bottom-left',
    offsets: {
      y: 8,
    },
  })

  const handleClickOutside = useCallback(
    (event: MouseEvent) => {
      const target = event.target as HTMLElement

      const isTrigger = anchorRef.current?.contains(target)
      const isMenu = elementRef.current?.contains(target)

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
            className={dropdownMenu({ variant: 'global' })}
            style={resolvedStyles?.floatingStyle}
            data-testid={testIdOf(testId, 'menu')}
          >
            <CubeSearchBarTestIdContext.Provider value={testId}>
              <CubeSearchBarFocusInputContext.Provider value={focusInput}>
                {children}
              </CubeSearchBarFocusInputContext.Provider>
            </CubeSearchBarTestIdContext.Provider>
          </div>,
          document.body,
        )}
    </div>
  )
}
