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
   * Makes `date` the focused day and shows its month.
   */
  moveFocus: (date: Dayjs) => void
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
