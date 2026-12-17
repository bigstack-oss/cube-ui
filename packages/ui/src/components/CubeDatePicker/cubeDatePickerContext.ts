import { createContext } from 'react'
import dayjs, { type Dayjs } from 'dayjs'
import type { UseFloating } from '@internals/utils/floating/useFloating'
import type { CubeDatePickerDates } from './cubeDatePickerTypes'

export type CubeDatePickerContextValue = {
  now: Dayjs
  currentMonth: Dayjs
  /**
   * The day that holds the grid's one Tab stop, and the one the arrow keys
   * start from.
   */
  focusedDate: Dayjs
  /**
   * Makes `date` the focused day and shows its month (a key moved it).
   */
  moveFocus: (date: Dayjs) => void
  /**
   * Makes `date` the focused day, whatever month it is in: focus that a mouse
   * press gave a day of the next month must not change the month, or the press
   * lands on a button that is gone.
   */
  setFocusedDate: (date: Dayjs) => void
  dialogId: string
  /** The month title, which names the dialog and the grid. */
  titleId: string
  calendarOpen: boolean
  toggleCalendarOpen: () => void
  floatingProps: UseFloating<HTMLButtonElement, HTMLDivElement>

  triggerDisabled: boolean
  isSelected: boolean
  displayDates: CubeDatePickerDates
  onDateClick: (date: Dayjs) => void
  onPreviousMonthClick: () => void
  onNextMonthClick: () => void
  onCancel: () => void
  onApply: () => void
  onReset: () => void

  /** The consumer's test ID; each part derives its own from it. */
  testId?: string
}

export const CubeDatePickerContext = createContext<CubeDatePickerContextValue>({
  now: dayjs(),
  currentMonth: dayjs(),
  focusedDate: dayjs(),
  moveFocus: () => {},
  setFocusedDate: () => {},
  dialogId: '',
  titleId: '',
  calendarOpen: false,
  toggleCalendarOpen: () => {},
  floatingProps: undefined as unknown as UseFloating<
    HTMLButtonElement,
    HTMLDivElement
  >,

  triggerDisabled: false,
  isSelected: false,
  displayDates: {
    start: undefined,
    end: undefined,
  },
  onDateClick: () => {},
  onPreviousMonthClick: () => {},
  onNextMonthClick: () => {},
  onCancel: () => {},
  onApply: () => {},
  onReset: () => {},

  testId: undefined,
})
