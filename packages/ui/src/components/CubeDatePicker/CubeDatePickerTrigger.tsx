import { useContext } from 'react'
import { MonochromeCalendar } from '@icons'
import { useCubeUiTranslation } from '@i18n/useCubeUiTranslation'
import { CubeDatePickerContext } from './cubeDatePickerContext'
import { trigger, triggerIcon } from './cubeDatePickerStyles'
import { formatDateRange } from './cubeDatePickerUtils'

export const CubeDatePickerTrigger = () => {
  const {
    floatingProps,
    isSelected,
    triggerDisabled: disabled,
    calendarOpen: isOpen,
    toggleCalendarOpen,
    dialogId,
    displayDates,
    testId,
  } = useContext(CubeDatePickerContext)

  const { start, end } = displayDates

  const { t } = useCubeUiTranslation()

  return (
    <button
      ref={floatingProps.anchorRef}
      type="button"
      disabled={disabled}
      onClick={toggleCalendarOpen}
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      aria-controls={dialogId}
      className={trigger({ isSelected, isOpen, disabled })}
      data-testid={testId}
    >
      <MonochromeCalendar className={triggerIcon()} aria-hidden />
      <span>
        {formatDateRange(start, end) ?? t('component.datePicker.time')}
      </span>
    </button>
  )
}
