import { useState } from 'react'
import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import dayjs, { type Dayjs } from 'dayjs'
import i18n from '@i18n/i18n'
import { CubeModal } from '../CubeModal/CubeModal'
import { CubeDatePicker } from './CubeDatePicker'
import type { CubeDatePickerDates } from './cubeDatePickerTypes'
import { CubeTimeZoneContext } from './CubeTimeZoneContext'
import { useCubeDatePickerDisplayDates } from './useCubeDatePickerDisplayDates'

type ExampleProps = {
  initialDates?: CubeDatePickerDates
  disabled?: boolean
  isLoading?: boolean
  onApply?: (dates: CubeDatePickerDates) => void
}

// The usual setup: applied dates in state, display dates from the hook.
const DatePickerExample = (props: ExampleProps) => {
  const {
    initialDates = { start: undefined, end: undefined },
    disabled,
    isLoading,
    onApply = () => {},
  } = props

  const [dates, setDates] = useState(initialDates)

  const { displayDates, onChange, onCancel, onReset } =
    useCubeDatePickerDisplayDates({
      initialStartDate: dates.start,
      initialEndDate: dates.end,
    })

  return (
    <CubeDatePicker
      disabled={disabled}
      isLoading={isLoading}
      displayDates={displayDates}
      onChange={onChange}
      onCancel={onCancel}
      onApply={() => {
        setDates(displayDates)
        onApply(displayDates)
      }}
      onReset={() => {
        onReset()
        setDates({ start: undefined, end: undefined })
      }}
    />
  )
}

const getTrigger = () => screen.getAllByRole('button')[0] as HTMLButtonElement

// The menu is portaled to `document.body` and hidden while closed.
const getMenu = () =>
  document.body.querySelector<HTMLElement>(':scope > div.z-10')!

const isMenuOpen = () => getMenu().style.visibility !== 'hidden'

// A day by its number; the grid also shows days of the next and last month, so
// a number is unique only for those that the test picks.
const getDay = (day: number) => {
  const matches = Array.from(
    getMenu().querySelectorAll<HTMLElement>('[role="grid"] button'),
  ).filter((button) => button.textContent === String(day))
  expect(matches).toHaveLength(1)
  return matches[0]!
}

// A day by its full date, which is its name.
const getDayByName = (name: string) =>
  within(getMenu()).getByRole('button', { name })

const getMonthTitle = () => getMenu().querySelector('.secondary-h5')!

const getInputs = () =>
  within(getMenu()).getAllByRole('textbox', {
    hidden: true,
  }) as HTMLInputElement[]

const getApply = () =>
  within(getMenu()).getByRole('button', { name: 'Apply', hidden: true })

const ymd = (date: Dayjs | undefined) => date?.format('YYYY-MM-DD')

describe('CubeDatePicker', () => {
  beforeEach(() => {
    // Fake only `Date`, so "today" is fixed and user events keep real timers.
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-11-25T12:00:00'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('shows "Time" in a closed trigger by default', () => {
    render(<DatePickerExample />)

    expect(getTrigger()).toHaveTextContent('Time')
    expect(getTrigger()).toHaveAttribute('type', 'button')
    expect(getTrigger()).toHaveClass(
      'border-date-picker-trigger',
      'text-date-picker-trigger',
    )
    expect(getTrigger().querySelector('svg')).toHaveClass('icon-md')
    expect(isMenuOpen()).toBe(false)
  })

  it('shows the selected range in the trigger', () => {
    render(
      <DatePickerExample
        initialDates={{ start: dayjs('2025-04-15'), end: dayjs('2025-05-31') }}
      />,
    )

    expect(getTrigger()).toHaveTextContent('2025/04/15 - 2025/05/31')
    expect(getTrigger()).toHaveClass(
      'bg-date-picker-trigger-selected-bg',
      'text-date-picker-trigger-selected-text',
    )
  })

  it('opens on the current month with today highlighted', async () => {
    const user = userEvent.setup()
    render(<DatePickerExample />)

    await user.click(getTrigger())

    expect(isMenuOpen()).toBe(true)
    expect(getMonthTitle()).toHaveTextContent('November 2026')
    expect(getMenu()).toHaveTextContent('SMTWTFS')
    expect(getDay(25)).toHaveClass(
      'font-semibold',
      'text-date-picker-day-accent',
    )
    expect(getDay(24)).toHaveClass('text-functional-title')
    expect(getInputs().map((i) => i.placeholder)).toEqual([
      'Choose Start',
      'Choose End',
    ])
    expect(getApply()).toBeDisabled()
  })

  it('opens on the month of the selected start date', async () => {
    const user = userEvent.setup()
    render(
      <DatePickerExample
        initialDates={{ start: dayjs('2025-04-15'), end: dayjs('2025-05-31') }}
      />,
    )

    await user.click(getTrigger())

    expect(getMonthTitle()).toHaveTextContent('April 2025')
    expect(getDay(15)).toHaveClass('rounded-l-[5px]', 'bg-secondary-100')
    expect(getDay(20)).toHaveClass('bg-secondary-100')
    expect(getDay(20)).not.toHaveClass('rounded-[5px]')
  })

  it('picks a range and applies it', async () => {
    const user = userEvent.setup()
    const onApply = vi.fn()
    render(<DatePickerExample onApply={onApply} />)

    await user.click(getTrigger())
    await user.click(getDay(10))

    expect(getInputs()[0]).toHaveValue('2026/11/10')
    expect(getInputs()[1]).toHaveValue('')
    expect(getApply()).toBeDisabled()

    await user.click(getDay(20))

    expect(getInputs()[1]).toHaveValue('2026/11/20')
    expect(getDay(10)).toHaveClass('rounded-l-[5px]')
    expect(getDay(15)).toHaveClass('bg-secondary-100')
    expect(getDay(20)).toHaveClass('rounded-r-[5px]')
    expect(getTrigger()).toHaveTextContent('2026/11/10 - 2026/11/20')

    await user.click(getApply())

    const [dates] = onApply.mock.calls[0]!
    expect([ymd(dates.start), ymd(dates.end)]).toEqual([
      '2026-11-10',
      '2026-11-20',
    ])
    expect(isMenuOpen()).toBe(false)
    expect(getTrigger()).toHaveTextContent('2026/11/10 - 2026/11/20')
  })

  it('swaps the dates when the second click is earlier', async () => {
    const user = userEvent.setup()
    render(<DatePickerExample />)

    await user.click(getTrigger())
    await user.click(getDay(20))
    await user.click(getDay(10))

    expect(getInputs().map((i) => i.value)).toEqual([
      '2026/11/10',
      '2026/11/20',
    ])
  })

  it('shows a single selected day when both dates are the same', async () => {
    const user = userEvent.setup()
    render(<DatePickerExample />)

    await user.click(getTrigger())
    await user.click(getDay(12))
    await user.click(getDay(12))

    expect(getDay(12)).toHaveClass('rounded-[5px]', 'bg-secondary-100')
  })

  it('reverts to the applied dates on an outside click', async () => {
    const user = userEvent.setup()
    render(
      <>
        <DatePickerExample
          initialDates={{
            start: dayjs('2026-11-01'),
            end: dayjs('2026-11-08'),
          }}
        />
        <button type="button">Outside</button>
      </>,
    )

    await user.click(getTrigger())
    await user.click(getDay(18))
    expect(getTrigger()).toHaveTextContent('2026/11/18')

    await user.click(screen.getByRole('button', { name: 'Outside' }))

    expect(isMenuOpen()).toBe(false)
    expect(getTrigger()).toHaveTextContent('2026/11/01 - 2026/11/08')
  })

  it('resets the dates', async () => {
    const user = userEvent.setup()
    render(
      <DatePickerExample
        initialDates={{ start: dayjs('2026-11-01'), end: dayjs('2026-11-08') }}
      />,
    )

    await user.click(getTrigger())
    await user.click(
      within(getMenu()).getByRole('button', { name: 'Reset', hidden: true }),
    )

    expect(getInputs().map((i) => i.value)).toEqual(['', ''])
    expect(getTrigger()).toHaveTextContent('Time')
  })

  it('moves between months', async () => {
    const user = userEvent.setup()
    render(<DatePickerExample />)

    await user.click(getTrigger())
    const [previous, next] = Array.from(
      getMenu().querySelectorAll<HTMLElement>('.cursor-pointer.p-\\[10px\\]'),
    )

    await user.click(next!)
    expect(getMonthTitle()).toHaveTextContent('December 2026')

    await user.click(previous!)
    await user.click(previous!)
    expect(getMonthTitle()).toHaveTextContent('October 2026')
  })

  it('does not open while disabled', async () => {
    const user = userEvent.setup()
    render(
      <DatePickerExample
        disabled
        initialDates={{ start: dayjs('2025-04-15'), end: dayjs('2025-05-31') }}
      />,
    )

    expect(getTrigger()).toBeDisabled()
    expect(getTrigger()).toHaveClass('text-functional-disable-text')

    await user.click(getTrigger())

    expect(isMenuOpen()).toBe(false)
  })

  it('shows a skeleton while loading', () => {
    const { container } = render(<DatePickerExample isLoading />)

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(container.firstChild).toHaveClass(
      'cube-skeleton',
      'h-[34px]',
      'w-[91px]',
    )
  })

  it('uses the time zone from CubeTimeZoneContext for today', async () => {
    const user = userEvent.setup()
    // 2026-11-25 22:00 UTC is already 26 November at UTC+14.
    vi.setSystemTime(new Date('2026-11-25T22:00:00Z'))
    render(
      <CubeTimeZoneContext.Provider value="+14:00">
        <DatePickerExample />
      </CubeTimeZoneContext.Provider>,
    )

    await user.click(getTrigger())

    expect(getDay(26)).toHaveClass(
      'text-date-picker-day-accent',
      'font-semibold',
    )
    expect(getDay(25)).toHaveClass('text-functional-title')
  })

  it('translates the labels and the month in zh-TW', async () => {
    const user = userEvent.setup()
    await act(() => i18n.changeLanguage('zh-TW'))
    render(<DatePickerExample />)

    expect(getTrigger()).toHaveTextContent('時間')
    await user.click(getTrigger())

    expect(getMonthTitle()).toHaveTextContent('十一月 2026')
    expect(getMenu()).toHaveTextContent('日一二三四五六')
    expect(getMenu()).toHaveTextContent('開始')
    expect(getInputs()[0]).toHaveAttribute('placeholder', '選擇起始時間')

    await act(() => i18n.changeLanguage('en-US'))
  })

  it('has no axe violations', async () => {
    const user = userEvent.setup()
    const { container } = render(<DatePickerExample />)

    await user.click(getTrigger())

    expect(await axe(container)).toHaveNoViolations()
    expect(await axe(getMenu())).toHaveNoViolations()
  })
})

describe('CubeDatePicker accessible names', () => {
  it('names the start and end inputs by their visible labels', async () => {
    const user = userEvent.setup()
    render(<DatePickerExample />)

    await user.click(getTrigger())

    const [start, end] = getInputs()
    expect(start).toHaveAccessibleName('Start')
    expect(end).toHaveAccessibleName('End')
  })
})

describe('CubeDatePicker test IDs', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-11-25T12:00:00'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  const Harness = (props: {
    testId?: string
    initialDates?: CubeDatePickerDates
    onApply?: (dates: CubeDatePickerDates) => void
  }) => {
    const {
      testId,
      initialDates = { start: undefined, end: undefined },
      onApply = () => {},
    } = props
    const [dates, setDates] = useState(initialDates)
    const { displayDates, onChange, onCancel, onReset } =
      useCubeDatePickerDisplayDates({
        initialStartDate: dates.start,
        initialEndDate: dates.end,
      })

    return (
      <CubeDatePicker
        displayDates={displayDates}
        onChange={onChange}
        onCancel={onCancel}
        onApply={() => {
          setDates(displayDates)
          onApply(displayDates)
        }}
        onReset={() => {
          onReset()
          setDates({ start: undefined, end: undefined })
        }}
        data-testid={testId}
      />
    )
  }

  const day = (key: string) => {
    const button = document.querySelector(
      `[data-testid="range-day"][data-key="${key}"]`,
    )
    if (!(button instanceof HTMLElement)) throw new Error(`day ${key} missing`)
    return button
  }

  it('puts data-testid on the trigger, which a test clicks to open the calendar', () => {
    render(<Harness testId="range" />)

    const trigger = screen.getByTestId('range')
    expect(trigger.tagName).toBe('BUTTON')
    expect(trigger).toHaveTextContent('Time')
  })

  it('tags the menu in its portal, the month, and the buttons that change it', async () => {
    const user = userEvent.setup()
    const { container } = render(<Harness testId="range" />)

    await user.click(screen.getByTestId('range'))

    expect(container).not.toContainElement(screen.getByTestId('range-menu'))
    expect(screen.getByTestId('range-month')).toHaveTextContent('November 2026')
    await user.click(screen.getByTestId('range-next'))
    expect(screen.getByTestId('range-month')).toHaveTextContent('December 2026')
    await user.click(screen.getByTestId('range-prev'))
    await user.click(screen.getByTestId('range-prev'))
    expect(screen.getByTestId('range-month')).toHaveTextContent('October 2026')
  })

  it('tags each day by its date, so a test can pick a range and apply it', async () => {
    const user = userEvent.setup()
    const onApply = vi.fn()
    render(<Harness testId="range" onApply={onApply} />)

    await user.click(screen.getByTestId('range'))
    await user.click(day('2026-11-03'))
    await user.click(day('2026-11-07'))

    expect(screen.getByTestId('range-start')).toHaveValue('2026/11/03')
    expect(screen.getByTestId('range-end')).toHaveValue('2026/11/07')
    await user.click(screen.getByTestId('range-apply'))
    expect(onApply).toHaveBeenCalledOnce()
    expect(screen.getByTestId('range')).toHaveTextContent(
      '2026/11/03 - 2026/11/07',
    )
  })

  it('tags reset, which clears the range', async () => {
    const user = userEvent.setup()
    render(
      <Harness
        testId="range"
        initialDates={{ start: dayjs('2026-11-03'), end: dayjs('2026-11-07') }}
      />,
    )

    await user.click(screen.getByTestId('range'))
    expect(screen.getByTestId('range-start')).toHaveValue('2026/11/03')
    await user.click(screen.getByTestId('range-reset'))

    expect(screen.getByTestId('range-start')).toHaveValue('')
    expect(screen.getByTestId('range')).toHaveTextContent('Time')
  })

  it.each([undefined, ''])(
    'renders no test IDs for a data-testid of %j',
    (testId) => {
      render(<Harness testId={testId} />)

      expect(document.body.querySelector('[data-testid]')).toBeNull()
      expect(document.body.querySelector('[data-key]')).toBeNull()
    },
  )
})

describe('CubeDatePicker keyboard', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-11-25T12:00:00'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('changes the month with Enter and Space on named buttons', async () => {
    const user = userEvent.setup()
    render(<DatePickerExample />)

    await user.click(getTrigger())
    expect(getMonthTitle()).toHaveTextContent('November 2026')

    screen.getByRole('button', { name: 'Next Month' }).focus()
    await user.keyboard('{Enter}')
    expect(getMonthTitle()).toHaveTextContent('December 2026')

    screen.getByRole('button', { name: 'Previous Month' }).focus()
    await user.keyboard(' ')
    await user.keyboard(' ')
    expect(getMonthTitle()).toHaveTextContent('October 2026')
  })
})

describe('CubeDatePicker as a dialog', () => {
  // Today is Wednesday, 2026-11-25; November 2026 starts on a Sunday.
  const TODAY = 'Wednesday, November 25, 2026'

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-11-25T12:00:00'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  const openWithKeyboard = async (user: ReturnType<typeof userEvent.setup>) => {
    getTrigger().focus()
    await user.keyboard('{Enter}')
  }

  const getGridTabStops = () =>
    Array.from(
      getMenu().querySelectorAll<HTMLElement>('[role="grid"] button'),
    ).filter((button) => button.tabIndex === 0)

  it('tells a screen reader that the trigger opens a dialog', async () => {
    const user = userEvent.setup()
    render(<DatePickerExample />)

    expect(getTrigger()).toHaveAttribute('aria-haspopup', 'dialog')
    expect(getTrigger()).toHaveAttribute('aria-expanded', 'false')

    await user.click(getTrigger())

    expect(getTrigger()).toHaveAttribute('aria-expanded', 'true')
    expect(getTrigger()).toHaveAttribute('aria-controls', getMenu().id)
  })

  it('is a modal dialog named by the month title', async () => {
    const user = userEvent.setup()
    render(<DatePickerExample />)

    await user.click(getTrigger())

    const dialog = screen.getByRole('dialog', { name: 'November 2026' })
    expect(dialog).toBe(getMenu())
    expect(dialog).toHaveAttribute('aria-modal', 'true')

    await user.click(screen.getByRole('button', { name: 'Next Month' }))
    expect(screen.getByRole('dialog', { name: 'December 2026' })).toBe(dialog)
  })

  it('opens with Enter and moves focus to today', async () => {
    const user = userEvent.setup()
    render(<DatePickerExample />)

    await openWithKeyboard(user)

    expect(isMenuOpen()).toBe(true)
    expect(getDayByName(TODAY)).toHaveFocus()
  })

  it('opens on the selected day, in its month', async () => {
    const user = userEvent.setup()
    render(
      <DatePickerExample
        initialDates={{ start: dayjs('2026-03-10'), end: dayjs('2026-03-12') }}
      />,
    )

    await openWithKeyboard(user)

    expect(getMonthTitle()).toHaveTextContent('March 2026')
    expect(getDayByName('Tuesday, March 10, 2026')).toHaveFocus()
  })

  it('opens on the selected day again after a visit to another month', async () => {
    const user = userEvent.setup()
    render(<DatePickerExample />)

    await user.click(getTrigger())
    await user.click(screen.getByRole('button', { name: 'Next Month' }))
    await user.keyboard('{Escape}')

    await openWithKeyboard(user)

    expect(getMonthTitle()).toHaveTextContent('November 2026')
    expect(getDayByName(TODAY)).toHaveFocus()
  })

  it('cancels with Escape and returns focus to the trigger', async () => {
    const user = userEvent.setup()
    render(<DatePickerExample />)

    await openWithKeyboard(user)
    await user.keyboard('{ArrowRight}{Enter}')
    expect(getInputs()[0]).toHaveValue('2026/11/26')

    await user.keyboard('{Escape}')

    expect(isMenuOpen()).toBe(false)
    expect(getTrigger()).toHaveFocus()
    // Nothing was applied, so the trigger still has no range.
    expect(getTrigger()).toHaveTextContent('Time')

    await openWithKeyboard(user)
    expect(getInputs()[0]).toHaveValue('')
  })

  it('leaves a modal around it open for Escape, also when held', async () => {
    const user = userEvent.setup()
    const onCloseClick = vi.fn()
    render(
      <CubeModal title="Filter" isOpen onCloseClick={onCloseClick}>
        <DatePickerExample />
      </CubeModal>,
    )

    // The modal's own Close button comes first, so find the trigger by name.
    const trigger = screen.getByRole('button', { name: 'Time' })
    trigger.focus()
    await user.keyboard('{Enter}')

    // Escape is held down: the first press closes the date picker only.
    fireEvent.keyDown(document.activeElement!, { key: 'Escape' })
    expect(isMenuOpen()).toBe(false)
    expect(trigger).toHaveFocus()
    expect(onCloseClick).not.toHaveBeenCalled()

    // The repeats come after the dialog is gone, and are not for the modal.
    fireEvent.keyDown(trigger, { key: 'Escape', repeat: true })
    fireEvent.keyUp(trigger, { key: 'Escape' })
    expect(onCloseClick).not.toHaveBeenCalled()
  })

  it('returns focus to the trigger after Apply', async () => {
    const user = userEvent.setup()
    const onApply = vi.fn()
    render(<DatePickerExample onApply={onApply} />)

    await openWithKeyboard(user)
    await user.keyboard('{ArrowRight}{Enter}{ArrowRight}{ArrowRight}{Enter}')
    getApply().focus()
    await user.keyboard('{Enter}')

    expect(onApply).toHaveBeenCalledOnce()
    expect(isMenuOpen()).toBe(false)
    expect(getTrigger()).toHaveFocus()
  })

  it('keeps focus in the dialog with Tab and Shift+Tab', async () => {
    const user = userEvent.setup()
    render(<DatePickerExample />)

    await openWithKeyboard(user)
    await user.keyboard('{Enter}{ArrowRight}{Enter}')

    // Apply is the last control, so Tab from it wraps to the first.
    const apply = getApply()
    apply.focus()
    expect(fireEvent.keyDown(apply, { key: 'Tab' })).toBe(false)
    expect(getInputs()[0]).toHaveFocus()

    expect(
      fireEvent.keyDown(getInputs()[0]!, { key: 'Tab', shiftKey: true }),
    ).toBe(false)
    expect(apply).toHaveFocus()
  })

  it('keeps focus in the dialog while Apply is disabled', async () => {
    const user = userEvent.setup()
    render(<DatePickerExample />)

    await openWithKeyboard(user)
    expect(getApply()).toBeDisabled()

    // Reset is the last control now, not a day button with tabindex -1.
    const reset = within(getMenu()).getByRole('button', { name: 'Reset' })
    reset.focus()
    expect(fireEvent.keyDown(reset, { key: 'Tab' })).toBe(false)
    expect(getInputs()[0]).toHaveFocus()

    expect(
      fireEvent.keyDown(getInputs()[0]!, { key: 'Tab', shiftKey: true }),
    ).toBe(false)
    expect(reset).toHaveFocus()
  })

  it('has a grid with named column headers', async () => {
    const user = userEvent.setup()
    render(<DatePickerExample />)

    await user.click(getTrigger())

    const grid = within(getMenu()).getByRole('grid', { name: 'November 2026' })
    const headers = within(grid).getAllByRole('columnheader')
    expect(headers.map((header) => header.getAttribute('aria-label'))).toEqual([
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ])
    // The header row and the five weeks of November 2026.
    expect(within(grid).getAllByRole('row')).toHaveLength(6)
    expect(within(grid).getAllByRole('gridcell')).toHaveLength(35)
  })

  it('names each day by its full date and marks today', async () => {
    const user = userEvent.setup()
    render(<DatePickerExample />)

    await user.click(getTrigger())

    expect(getDayByName(TODAY)).toHaveAttribute('aria-current', 'date')
    expect(getDayByName('Thursday, November 26, 2026')).not.toHaveAttribute(
      'aria-current',
    )
    // The days of the next month that fill the last week are named too.
    expect(getDayByName('Saturday, December 5, 2026')).toBeInTheDocument()
  })

  it('names the days in the language of the app', async () => {
    const user = userEvent.setup()
    await act(() => i18n.changeLanguage('zh-TW'))

    try {
      render(<DatePickerExample />)

      await user.click(getTrigger())

      expect(getDayByName('2026年11月25日 星期三')).toBeInTheDocument()
      expect(
        within(getMenu())
          .getAllByRole('columnheader')
          .map((header) => header.getAttribute('aria-label'))[0],
      ).toBe('星期日')
    } finally {
      // A failed assertion must not leave the other tests in Chinese.
      await act(() => i18n.changeLanguage('en-US'))
    }
  })

  it('marks the days of the range as selected', async () => {
    const user = userEvent.setup()
    render(
      <DatePickerExample
        initialDates={{ start: dayjs('2026-11-10'), end: dayjs('2026-11-12') }}
      />,
    )

    await user.click(getTrigger())

    const selected = within(getMenu())
      .getAllByRole('gridcell', { selected: true })
      .map((cell) => cell.textContent)
    expect(selected).toEqual(['10', '11', '12'])
  })

  it('has one Tab stop in the grid, on the focused day', async () => {
    const user = userEvent.setup()
    render(<DatePickerExample />)

    await openWithKeyboard(user)
    expect(getGridTabStops()).toEqual([getDayByName(TODAY)])

    await user.keyboard('{ArrowRight}')
    expect(getGridTabStops()).toEqual([
      getDayByName('Thursday, November 26, 2026'),
    ])

    // The month buttons keep a Tab stop in view.
    await user.click(screen.getByRole('button', { name: 'Next Month' }))
    expect(getGridTabStops()).toHaveLength(1)
    expect(getGridTabStops()[0]).toHaveAttribute(
      'aria-label',
      'Saturday, December 26, 2026',
    )
  })

  it('moves a day with Left and Right and a week with Up and Down', async () => {
    const user = userEvent.setup()
    render(<DatePickerExample />)

    await openWithKeyboard(user)

    await user.keyboard('{ArrowLeft}')
    expect(getDayByName('Tuesday, November 24, 2026')).toHaveFocus()
    await user.keyboard('{ArrowUp}')
    expect(getDayByName('Tuesday, November 17, 2026')).toHaveFocus()
    await user.keyboard('{ArrowRight}{ArrowDown}')
    expect(getDayByName('Wednesday, November 25, 2026')).toHaveFocus()
  })

  it('moves to the start and the end of the week with Home and End', async () => {
    const user = userEvent.setup()
    render(<DatePickerExample />)

    await openWithKeyboard(user)

    await user.keyboard('{End}')
    expect(getDayByName('Saturday, November 28, 2026')).toHaveFocus()
    await user.keyboard('{Home}')
    expect(getDayByName('Sunday, November 22, 2026')).toHaveFocus()
  })

  it('moves a month with PageUp and PageDown and announces the new month', async () => {
    const user = userEvent.setup()
    render(<DatePickerExample />)

    await openWithKeyboard(user)
    expect(getMonthTitle()).toHaveAttribute('aria-live', 'polite')

    await user.keyboard('{PageDown}')
    expect(getMonthTitle()).toHaveTextContent('December 2026')
    expect(getDayByName('Friday, December 25, 2026')).toHaveFocus()

    await user.keyboard('{PageUp}{PageUp}')
    expect(getMonthTitle()).toHaveTextContent('October 2026')
    expect(getDayByName('Sunday, October 25, 2026')).toHaveFocus()
  })

  it('keeps the day in range when the next month is shorter', async () => {
    const user = userEvent.setup()
    render(
      <DatePickerExample
        initialDates={{ start: dayjs('2026-01-31'), end: dayjs('2026-01-31') }}
      />,
    )

    await openWithKeyboard(user)
    await user.keyboard('{PageDown}')

    expect(getMonthTitle()).toHaveTextContent('February 2026')
    expect(getDayByName('Saturday, February 28, 2026')).toHaveFocus()
  })

  it('changes the month when an arrow moves past its last day', async () => {
    const user = userEvent.setup()
    render(
      <DatePickerExample
        initialDates={{ start: dayjs('2026-11-30'), end: dayjs('2026-11-30') }}
      />,
    )

    await openWithKeyboard(user)
    await user.keyboard('{ArrowRight}')

    expect(getMonthTitle()).toHaveTextContent('December 2026')
    expect(getDayByName('Tuesday, December 1, 2026')).toHaveFocus()
  })

  it('chooses a range with Enter and with Space', async () => {
    const user = userEvent.setup()
    const onApply = vi.fn()
    render(<DatePickerExample onApply={onApply} />)

    // QA 1 and 2: Enter, Right, Enter, Right x2, Enter, then Apply.
    await openWithKeyboard(user)
    await user.keyboard('{ArrowRight}{Enter}')
    expect(getInputs()[0]).toHaveValue('2026/11/26')
    await user.keyboard('{ArrowRight}{ArrowRight}{ }')
    expect(getInputs()[1]).toHaveValue('2026/11/28')
    expect(
      within(getMenu())
        .getAllByRole('gridcell', { selected: true })
        .map((cell) => cell.textContent),
    ).toEqual(['26', '27', '28'])

    getApply().focus()
    await user.keyboard('{Enter}')

    expect(ymd(onApply.mock.calls[0]![0].start)).toBe('2026-11-26')
    expect(ymd(onApply.mock.calls[0]![0].end)).toBe('2026-11-28')
    expect(getTrigger()).toHaveTextContent('2026/11/26 - 2026/11/28')
    expect(getTrigger()).toHaveFocus()
  })

  it('leaves the keys of a Ctrl or Alt chord alone', async () => {
    const user = userEvent.setup()
    render(<DatePickerExample />)

    await openWithKeyboard(user)

    expect(
      fireEvent.keyDown(getDayByName(TODAY), {
        key: 'ArrowRight',
        ctrlKey: true,
      }),
    ).toBe(true)
    expect(getDayByName(TODAY)).toHaveFocus()
  })

  it('chooses a day of the next month with a click, without a change of month', async () => {
    const user = userEvent.setup()
    render(<DatePickerExample />)

    await user.click(getTrigger())
    // The last week of November 2026 ends with days of December.
    await user.click(getDayByName('Saturday, December 5, 2026'))

    expect(getInputs()[0]).toHaveValue('2026/12/05')
    expect(getMonthTitle()).toHaveTextContent('November 2026')
    expect(getDayByName('Saturday, December 5, 2026')).toHaveFocus()
  })

  it('moves the Tab stop to the day that a mouse click chose', async () => {
    const user = userEvent.setup()
    render(<DatePickerExample />)

    await user.click(getTrigger())
    await user.click(getDay(10))

    expect(getGridTabStops()).toEqual([getDay(10)])
    expect(getDay(10)).toHaveFocus()
  })

  it('has no accessibility violations while open', async () => {
    const user = userEvent.setup()
    render(
      <DatePickerExample
        initialDates={{ start: dayjs('2026-11-10'), end: dayjs('2026-11-12') }}
      />,
    )

    await user.click(getTrigger())

    expect(
      await axe(document.body, { rules: { region: { enabled: false } } }),
    ).toHaveNoViolations()
  })
})
