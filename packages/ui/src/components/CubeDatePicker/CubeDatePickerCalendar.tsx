import {
  useContext,
  useEffect,
  useMemo,
  useRef,
  type KeyboardEvent,
} from 'react'
import dayjs, { type Dayjs } from 'dayjs'
import { MonochromeChevronLeft, MonochromeChevronRight } from '@icons'
import { useCubeUiTranslation } from '@i18n/useCubeUiTranslation'
import { testIdOf } from '@utils/testId'
import { CubeDatePickerContext } from './cubeDatePickerContext'
import {
  calendar,
  calendarHeader,
  dayButton,
  monthButton,
  monthIcon,
  monthTitle,
  week,
  weekday,
  weekdays,
  weeks as weeksStyle,
} from './cubeDatePickerStyles'
import {
  computeCalendarWeeks,
  getDateButtonStatus,
} from './cubeDatePickerUtils'

// The grid starts on Sunday, whatever the locale's first day of the week is.
const gridMoves: Record<string, (date: Dayjs) => Dayjs> = {
  ArrowLeft: (date) => date.subtract(1, 'day'),
  ArrowRight: (date) => date.add(1, 'day'),
  ArrowUp: (date) => date.subtract(7, 'day'),
  ArrowDown: (date) => date.add(7, 'day'),
  PageUp: (date) => date.subtract(1, 'month'),
  PageDown: (date) => date.add(1, 'month'),
  Home: (date) => date.subtract(date.day(), 'day'),
  End: (date) => date.add(6 - date.day(), 'day'),
}

const dayKey = (date: Dayjs) => date.format('YYYY-MM-DD')

export const CubeDatePickerCalendar = () => {
  const {
    now,
    currentMonth,
    focusedDate,
    moveFocus,
    setFocusedDate,
    titleId,
    onPreviousMonthClick,
    onNextMonthClick,
    onDateClick,
    displayDates,
    testId,
  } = useContext(CubeDatePickerContext)

  const { start, end } = displayDates

  const startDateOfCurrentMonth = useMemo(
    () => currentMonth.startOf('month'),
    [currentMonth],
  )

  const weeks = useMemo(
    () => computeCalendarWeeks(startDateOfCurrentMonth),
    [startDateOfCurrentMonth],
  )

  const { t, i18n } = useCubeUiTranslation()

  // The letters in the header are ambiguous (S, S, T, T), so each gets its name.
  const weekdayNames = useMemo(() => {
    const format = new Intl.DateTimeFormat(i18n.language, { weekday: 'long' })
    // 2023-01-01 is a Sunday.
    return Array.from({ length: 7 }, (_, i) =>
      format.format(new Date(2023, 0, 1 + i)),
    )
  }, [i18n.language])

  // Each day is named by its full date; built from the parts, so the time zone
  // of the picker decides the day, not the browser's.
  const dateLabel = useMemo(() => {
    const format = new Intl.DateTimeFormat(i18n.language, { dateStyle: 'full' })
    return (date: Dayjs) =>
      format.format(new Date(date.year(), date.month(), date.date()))
  }, [i18n.language])

  const isFocusedDateShown = useMemo(
    () => weeks.some((days) => days.some((d) => d.isSame(focusedDate, 'day'))),
    [weeks, focusedDate],
  )
  // The grid has one Tab stop: the focused day, or the 1st when it is out of view.
  const tabStop = isFocusedDateShown ? focusedDate : startDateOfCurrentMonth

  // Focus follows the keyboard, not a mouse click or a month button.
  const gridRef = useRef<HTMLDivElement>(null)
  const focusAfterRenderRef = useRef(false)
  useEffect(() => {
    if (!focusAfterRenderRef.current) return
    focusAfterRenderRef.current = false
    gridRef.current
      ?.querySelector<HTMLElement>(`[data-date="${dayKey(focusedDate)}"]`)
      ?.focus()
  }, [focusedDate, currentMonth])

  const onGridKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const move = gridMoves[event.key]
    if (!move || event.ctrlKey || event.altKey || event.metaKey) return
    event.preventDefault()
    focusAfterRenderRef.current = true
    moveFocus(move(focusedDate))
  }

  const weekTitles = [
    t('component.datePicker.weekdays.sunday'),
    t('component.datePicker.weekdays.monday'),
    t('component.datePicker.weekdays.tuesday'),
    t('component.datePicker.weekdays.wednesday'),
    t('component.datePicker.weekdays.thursday'),
    t('component.datePicker.weekdays.friday'),
    t('component.datePicker.weekdays.saturday'),
  ]

  return (
    <div className={calendar()}>
      <div className={calendarHeader()}>
        <button
          type="button"
          onClick={onPreviousMonthClick}
          className={monthButton()}
          aria-label={t('component.datePicker.previousMonth')}
          data-testid={testIdOf(testId, 'prev')}
        >
          <MonochromeChevronLeft className={monthIcon()} aria-hidden />
        </button>
        {/* A change of month is announced. */}
        <div
          id={titleId}
          aria-live="polite"
          className={monthTitle()}
          data-testid={testIdOf(testId, 'month')}
        >
          {dayjs(currentMonth).format('MMMM YYYY')}
        </div>
        <button
          type="button"
          onClick={onNextMonthClick}
          className={monthButton()}
          aria-label={t('component.datePicker.nextMonth')}
          data-testid={testIdOf(testId, 'next')}
        >
          <MonochromeChevronRight className={monthIcon()} aria-hidden />
        </button>
      </div>
      {/* The gap between the headers and the days is the calendar's own. */}
      <div
        ref={gridRef}
        role="grid"
        aria-labelledby={titleId}
        className={calendar()}
        onKeyDown={onGridKeyDown}
      >
        <div role="row" className={weekdays()}>
          {weekTitles.map((title, index) => (
            <div
              key={`${title}-${index}`}
              role="columnheader"
              aria-label={weekdayNames[index]}
              className={weekday()}
            >
              {title}
            </div>
          ))}
        </div>
        <div role="rowgroup" className={weeksStyle()}>
          {weeks.map((days, weekIndex) => (
            <div key={weekIndex} role="row" className={week()}>
              {days.map((date) => {
                const status = getDateButtonStatus({
                  date,
                  now,
                  selectedStartDate: start,
                  selectedEndDate: end,
                })

                return (
                  <div
                    key={dayKey(date)}
                    role="gridcell"
                    aria-selected={status.startsWith('selected')}
                  >
                    <button
                      type="button"
                      tabIndex={date.isSame(tabStop, 'day') ? 0 : -1}
                      aria-label={dateLabel(date)}
                      aria-current={
                        date.isSame(now, 'day') ? 'date' : undefined
                      }
                      onClick={() => onDateClick(date)}
                      onFocus={() => setFocusedDate(date)}
                      disabled={false}
                      data-testid={testIdOf(testId, 'day')}
                      data-date={dayKey(date)}
                      // The date, so a test does not depend on the month's layout or language.
                      data-key={testId ? dayKey(date) : undefined}
                      className={dayButton({
                        status,
                        // TODO: apply disabled logic
                        disabled: false,
                      })}
                    >
                      {date.date()}
                    </button>
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
