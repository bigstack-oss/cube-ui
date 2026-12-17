import { useContext, useId } from 'react'
import { MonochromeRecently, MonochromeXSmall } from '@icons'
import { useCubeUiTranslation } from '@i18n/useCubeUiTranslation'
import { testIdOf } from '@utils/testId'
import {
  CubeSearchBarActiveIdContext,
  CubeSearchBarFocusInputContext,
  CubeSearchBarTestIdContext,
} from './cubeSearchBarContext'
import {
  clearButton,
  globalItem,
  globalItemClearIcon,
  globalItemContent,
  globalItemIcon,
} from './cubeSearchBarStyles'
import type { CubeSearchBarGlobalItemProps } from './cubeSearchBarTypes'

export const CubeSearchBarGlobalItem = (
  props: CubeSearchBarGlobalItemProps,
) => {
  const { type, children, onClick, 'data-key': keyProp } = props

  const { t } = useCubeUiTranslation()
  const focusInput = useContext(CubeSearchBarFocusInputContext)

  const id = useId()
  const hintId = `${id}-hint`
  const isActive = useContext(CubeSearchBarActiveIdContext) === id

  const optionTestId = testIdOf(
    useContext(CubeSearchBarTestIdContext),
    'option',
  )
  // The text identifies the option unless the consumer passes its own key.
  const testKey = optionTestId ? (keyProp ?? children) : undefined

  const isRecent = type === 'recentSuggestion'

  const renderClearIcon = () => {
    if (props.type !== 'recentSuggestion') return null

    const { onSuggestionClear } = props

    return (
      // The keyboard removes a suggestion with Shift+Delete on the input. A
      // control inside an option is not valid, not even one that cannot be
      // tabbed to, so this is a plain element for the mouse.
      <span
        aria-hidden
        data-remove-suggestion=""
        className={clearButton()}
        title={t('component.searchBar.global.removeSuggestion', {
          suggestion: children,
        })}
        data-testid={testIdOf(optionTestId, 'clear')}
        onClick={(e) => {
          e.stopPropagation()
          onSuggestionClear()
          focusInput()
        }}
      >
        <MonochromeXSmall className={globalItemClearIcon()} aria-hidden />
      </span>
    )
  }

  // The legacy item also set `onClick` on the inner element, so a click on
  // the text called it twice; only the outer element handles it now.
  return (
    <div
      id={id}
      role="option"
      aria-selected={false}
      aria-describedby={isRecent ? hintId : undefined}
      className={globalItem({ isRecent, isActive })}
      data-testid={optionTestId}
      data-key={testKey}
      onClick={onClick}
    >
      <div className={globalItemContent()}>
        {isRecent && (
          <MonochromeRecently className={globalItemIcon()} aria-hidden />
        )}
        {children}
      </div>
      {isRecent && (
        <span id={hintId} hidden>
          {t('component.searchBar.global.removeHint')}
        </span>
      )}
      {renderClearIcon()}
    </div>
  )
}
