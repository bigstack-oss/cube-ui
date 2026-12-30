import {
  type ChangeEvent,
  type KeyboardEvent,
  type MouseEvent,
  useContext,
} from 'react'
import { MonochromeSearch } from '@icons'
import { useCubeUiTranslation } from '@i18n/useCubeUiTranslation'
import { testIdOf } from '@utils/testId'
import { CubeOverflowMenuContext } from './cubeOverflowMenuContext'
import {
  menuSearch,
  menuSearchIcon,
  menuSearchInput,
} from './cubeOverflowMenuStyles'
import type { CubeOverflowMenuSearchProps } from './cubeOverflowMenuTypes'

/**
 * The search field of a menu, for the `search` prop. It reports what was typed
 * and does not filter anything.
 */
export const CubeOverflowMenuSearch = (props: CubeOverflowMenuSearchProps) => {
  const {
    label,
    value,
    onChange,
    placeholder,
    resultCount,
    'data-testid': testIdProp,
  } = props

  const {
    searchRef,
    menuId,
    testId: menuTestId,
  } = useContext(CubeOverflowMenuContext)
  const { t } = useCubeUiTranslation()

  // The field's own test ID wins over the one derived from the menu's.
  const testId = testIdProp || testIdOf(menuTestId, 'search')

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    // Escape first clears the text; with nothing to clear it reaches the menu,
    // which closes. While an input method is composing, it only cancels that.
    if (e.key === 'Escape' && value !== '' && !e.nativeEvent.isComposing) {
      e.preventDefault()
      e.stopPropagation()
      onChange('')
    }
  }

  const announcement =
    resultCount === undefined
      ? ''
      : resultCount === 0
        ? t('component.overflowMenu.noResults')
        : t('component.overflowMenu.resultCount', { count: resultCount })

  // A press on the padding or the icon is a press on the field. Otherwise focus
  // falls to the menu, and typing would start the type-ahead.
  const onMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === searchRef?.current) return
    e.preventDefault()
    searchRef?.current?.focus()
  }

  return (
    // The field inside takes the keys; this only passes the press on to it.
    <div className={menuSearch()} onMouseDown={onMouseDown}>
      <input
        ref={searchRef}
        type="text"
        className={menuSearchInput()}
        placeholder={placeholder ?? label}
        aria-label={label}
        aria-controls={menuId}
        autoComplete="off"
        value={value}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          onChange(e.target.value)
        }
        onKeyDown={onKeyDown}
        data-testid={testId}
      />
      <MonochromeSearch className={menuSearchIcon()} aria-hidden />
      {/* A change in the number of items is announced. */}
      <div role="status" className="sr-only">
        {announcement}
      </div>
    </div>
  )
}
