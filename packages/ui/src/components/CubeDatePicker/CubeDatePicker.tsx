import { useCallback, useContext, useEffect, useId, useState } from 'react'
import type { Dayjs } from 'dayjs'
import { useFloating } from '@internals/utils/floating/useFloating'
import { useTimeZoneTime } from '@internals/utils/timeZone/useTimeZoneTime'
import { CubeDatePickerContext } from './cubeDatePickerContext'
import { CubeDatePickerMenu } from './CubeDatePickerMenu'
import { CubeDatePickerSkeleton } from './CubeDatePickerSkeleton'
import { CubeDatePickerTrigger } from './CubeDatePickerTrigger'
import type { CubeDatePickerProps } from './cubeDatePickerTypes'
import { CubeTimeZoneContext } from './CubeTimeZoneContext'
import { useDayjsState } from './useDayjsState'

export const CubeDatePicker = (props: CubeDatePickerProps) => {
  const {
    disabled = false,
    isLoading = false,
    displayDates,
    onChange: onChangeProps,
    onCancel: onCancelProps,
    onApply: onApplyProps,
    onReset: onResetProps,
    'data-testid': testIdProp,
  } = props

  const testId = testIdProp || undefined

  const timeZone = useContext(CubeTimeZoneContext)

  const now = useTimeZoneTime(timeZone, 5000)

  const [isCalendarOpen, setIsCalendarOpen] = useState(false)

  const [currentMonth, setCurrentMonth] = useDayjsState(
    /**
     * Initialize `currentMonth` to either `displayDates.start` (if available) or `now`.
     * Also, the value only needs to be computed once.
     */
    () => displayDates.start ?? now,
  )

  const dialogId = useId()
  const titleId = useId()

  // One day holds the grid's Tab stop; the arrow keys move it.
  const [focusedDate, setFocusedDate] = useState<Dayjs>(
    () => displayDates.start ?? now,
  )

  const moveFocus = useCallback(
    (date: Dayjs) => {
      setFocusedDate(date)
      setCurrentMonth((month) =>
        date.isSame(month, 'month') ? month : date.locale(month.locale()),
      )
    },
    [setCurrentMonth],
  )

  const onApply = () => {
    const { start, end } = displayDates

    if (!start || !end) return

    onApplyProps()
    setIsCalendarOpen(false)
  }

  const onReset = useCallback(() => {
    onResetProps()
  }, [onResetProps])

  const onCancel = useCallback(() => {
    onCancelProps()
    setIsCalendarOpen(false)
  }, [onCancelProps])

  const toggleCalendarOpen = () => {
    if (isCalendarOpen) {
      setIsCalendarOpen(false)
      return
    }
    // It opens on the selected day, or today, so that is where focus goes.
    moveFocus(displayDates.start ?? displayDates.end ?? now)
    setIsCalendarOpen(true)
  }

  const onPreviousMonthClick = () => {
    setCurrentMonth(currentMonth.subtract(1, 'month'))
    setFocusedDate(focusedDate.subtract(1, 'month'))
  }

  const onNextMonthClick = () => {
    setCurrentMonth(currentMonth.add(1, 'month'))
    setFocusedDate(focusedDate.add(1, 'month'))
  }

  const floatingProps = useFloating<HTMLButtonElement, HTMLDivElement>({
    isOpen: isCalendarOpen,
    placement: 'bottom-left',
    offsets: {
      y: 8,
    },
  })

  const { anchorRef, elementRef } = floatingProps

  const handleClickOutside = useCallback(
    (event: MouseEvent) => {
      const target = event.target as HTMLElement

      const isTrigger = anchorRef.current?.contains(target)
      const isMenu = elementRef.current?.contains(target)

      if (!isTrigger && !isMenu) {
        onCancel()
      }
    },
    [anchorRef, elementRef, onCancel],
  )

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [handleClickOutside])

  if (isLoading) return <CubeDatePickerSkeleton />

  return (
    <CubeDatePickerContext.Provider
      value={{
        now,
        currentMonth,
        focusedDate,
        moveFocus,
        setFocusedDate,
        dialogId,
        titleId,
        calendarOpen: isCalendarOpen,
        toggleCalendarOpen,
        floatingProps,
        triggerDisabled: disabled,
        isSelected: !!displayDates.start || !!displayDates.end,
        displayDates,
        onDateClick: onChangeProps,
        onPreviousMonthClick,
        onNextMonthClick,
        onCancel,
        onApply,
        onReset,
        testId,
      }}
    >
      <CubeDatePickerTrigger />
      <CubeDatePickerMenu />
    </CubeDatePickerContext.Provider>
  )
}
