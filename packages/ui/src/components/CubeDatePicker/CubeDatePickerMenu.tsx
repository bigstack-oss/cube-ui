import { useContext, type KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { useModalFocus } from '@internals/hooks/useModalFocus'
import { ignoreHeldKey } from '@internals/utils/ignoreHeldKey'
import { useCubeUiTranslation } from '@i18n/useCubeUiTranslation'
import { testIdOf } from '@utils/testId'
import { CubeButton } from '../CubeButton/CubeButton'
import { CubeDatePickerCalendar } from './CubeDatePickerCalendar'
import { CubeDatePickerContext } from './cubeDatePickerContext'
import { CubeDatePickerInput } from './CubeDatePickerInput'
import { menu, menuActions, menuInputs } from './cubeDatePickerStyles'

export const CubeDatePickerMenu = () => {
  const {
    floatingProps,
    displayDates,
    calendarOpen,
    dialogId,
    titleId,
    onApply,
    onReset,
    onCancel,
    testId,
  } = useContext(CubeDatePickerContext)

  const { start, end } = displayDates

  const { anchorRef, elementRef, resolvedStyles } = floatingProps

  // Focus goes to the day that holds the grid's Tab stop, stays in the dialog,
  // and returns to the trigger when it closes.
  useModalFocus({
    isOpen: calendarOpen,
    dialogRef: elementRef,
    returnFocusRef: anchorRef,
    getInitialFocus: (dialog) =>
      dialog.querySelector<HTMLElement>('[role="grid"] button[tabindex="0"]'),
  })

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Escape') return
    // Only the date picker closes, not a modal around it, also when held.
    event.stopPropagation()
    ignoreHeldKey(event.key)
    onCancel()
  }

  const { t } = useCubeUiTranslation()

  return createPortal(
    <div
      ref={elementRef}
      id={dialogId}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      tabIndex={-1}
      className={menu()}
      style={resolvedStyles?.floatingStyle}
      data-testid={testIdOf(testId, 'menu')}
      onKeyDown={onKeyDown}
    >
      <div className={menuInputs()}>
        <CubeDatePickerInput
          type="start"
          value={start ? start.format('YYYY/MM/DD') : ''}
          placeholder={t('component.datePicker.chooseStart')}
          testId={testIdOf(testId, 'start')}
        />
        <CubeDatePickerInput
          type="end"
          value={end ? end.format('YYYY/MM/DD') : ''}
          placeholder={t('component.datePicker.chooseEnd')}
          testId={testIdOf(testId, 'end')}
        />
      </div>
      <CubeDatePickerCalendar />
      <div className={menuActions()}>
        <CubeButton
          size="sm"
          type="ghost"
          onClick={onReset}
          data-testid={testIdOf(testId, 'reset')}
        >
          {t('component.datePicker.reset')}
        </CubeButton>
        <CubeButton
          size="sm"
          type="primary"
          onClick={onApply}
          disabled={!start || !end}
          data-testid={testIdOf(testId, 'apply')}
        >
          {t('component.datePicker.apply')}
        </CubeButton>
      </div>
    </div>,
    document.body,
  )
}
