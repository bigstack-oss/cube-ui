import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import type { ActiveElement, Chart, ChartOptions, TooltipItem } from 'chart.js'
import i18n from '@i18n/i18n'
import { CubePieChart } from './CubePieChart'
import type { CubePieChartReturnData } from './cubePieChartTypes'

type Item = { id: string; label: string; value: number }

// jsdom has no canvas, so capture what the chart passes to `<Pie>`.
const pieProps = vi.hoisted(() => ({
  current: undefined as
    | {
        data: CubePieChartReturnData<Item>
        options: ChartOptions<'pie'>
      }
    | undefined,
}))

vi.mock('react-chartjs-2', () => ({
  Pie: (props: NonNullable<typeof pieProps.current>) => {
    pieProps.current = props
    return <canvas data-testid="pie-chart" />
  },
}))

const items: Item[] = [
  { id: 'a', label: 'Event A', value: 50 },
  { id: 'b', label: 'Event B', value: 30 },
  { id: 'c', label: 'Event C', value: 20 },
]

const manyItems = (count: number): Item[] =>
  Array.from({ length: count }, (_, i) => ({
    id: String(i + 1),
    label: `Event ${i + 1}`,
    value: 1,
  }))

const cubeCOS = {
  'chart-1': '#57e2e2',
  'chart-2': '#647dff',
  'chart-3': '#58cfff',
  'scene-white': '#ffffff',
  'dark-700': '#262932',
  'primary-200': '#b4c0fd',
}

// jsdom doesn't load the theme CSS, so set the variables inline.
const setTheme = (tokens: Record<string, string>) =>
  Object.entries(tokens).forEach(([name, value]) =>
    document.documentElement.style.setProperty(`--cube-color-${name}`, value),
  )

const getPie = () => pieProps.current!

// Chart.js calls `onHover(event, elements, chart)` with the slices under the pointer.
const hover = (index: number | null) => {
  const canvas = document.createElement('canvas')
  const elements = index === null ? [] : [{ index } as ActiveElement]
  act(() =>
    getPie().options.onHover!.call(undefined as never, {} as never, elements, {
      canvas,
    } as Chart),
  )
  return canvas
}

describe('CubePieChart', () => {
  beforeEach(() => {
    pieProps.current = undefined
    setTheme(cubeCOS)
  })

  afterEach(() => {
    document.documentElement.removeAttribute('style')
    document.documentElement.removeAttribute('data-cube-theme')
  })

  it('draws one slice per item in the theme chart colors', () => {
    render(<CubePieChart data={items} />)

    const { data, options } = getPie()
    expect(data.labels).toEqual(['Event A', 'Event B', 'Event C'])
    expect(data.datasets[0]!.data).toEqual([50, 30, 20])
    expect(data.datasets[0]!.backgroundColor).toEqual([
      '#57e2e2',
      '#647dff',
      '#58cfff',
    ])
    expect(options.elements!.arc).toMatchObject({
      borderWidth: 1,
      borderColor: '#ffffff',
    })
    expect(options.plugins!.tooltip).toMatchObject({
      backgroundColor: '#262932',
      bodyColor: '#ffffff',
      titleColor: '#b4c0fd',
    })
    expect(options.plugins!.legend!.display).toBe(false)
  })

  it('lists each item with its share of the total', () => {
    render(<CubePieChart data={items} />)

    expect(screen.getByText('Event A')).toHaveClass('primary-body5')
    expect(screen.getByText('50.0%')).toHaveClass('primary-body3')
    expect(screen.getByText('30.0%')).toBeInTheDocument()
    expect(screen.getByText('20.0%')).toBeInTheDocument()
  })

  it('follows the active theme', async () => {
    render(<CubePieChart data={items} />)

    await act(async () => {
      setTheme({ 'chart-1': '#aa7dff', 'primary-200': '#d0b7ff' })
      document.documentElement.dataset.cubeTheme = 'cubeEMP'
      await Promise.resolve()
    })

    expect(getPie().data.datasets[0]!.backgroundColor).toEqual([
      '#aa7dff',
      '#647dff',
      '#58cfff',
    ])
    expect(getPie().options.plugins!.tooltip!.titleColor).toBe('#d0b7ff')
  })

  it('dims the other slices and legend items on slice hover', () => {
    const onSliceHover = vi.fn()
    const onEmptyHover = vi.fn()
    render(
      <CubePieChart
        data={items}
        onSliceHover={onSliceHover}
        onEmptyHover={onEmptyHover}
      />,
    )

    const canvas = hover(1)

    expect(onSliceHover).toHaveBeenCalledWith(expect.objectContaining(items[1]))
    expect(canvas.style.cursor).toBe('pointer')
    expect(getPie().data.datasets[0]!.backgroundColor).toEqual([
      'rgba(87, 226, 226, 0.3)',
      '#647dff',
      'rgba(88, 207, 255, 0.3)',
    ])
    expect(screen.getByText('Event A').closest('div.grid')).toHaveClass(
      'opacity-30',
    )
    expect(screen.getByText('Event B').closest('div.grid')).not.toHaveClass(
      'opacity-30',
    )

    const emptyCanvas = hover(null)

    expect(onEmptyHover).toHaveBeenCalled()
    expect(emptyCanvas.style.cursor).toBe('')
    expect(getPie().data.datasets[0]!.backgroundColor).toEqual([
      '#57e2e2',
      '#647dff',
      '#58cfff',
    ])
  })

  it('restores the slices when the pointer leaves the canvas', () => {
    const onEmptyHover = vi.fn()
    render(<CubePieChart data={items} onEmptyHover={onEmptyHover} />)
    hover(1)

    // Chart.js doesn't call onHover when the pointer leaves the canvas.
    fireEvent.mouseLeave(screen.getByTestId('pie-chart').parentElement!)

    expect(onEmptyHover).toHaveBeenCalled()
    expect(getPie().data.datasets[0]!.backgroundColor).toEqual([
      '#57e2e2',
      '#647dff',
      '#58cfff',
    ])
    expect(document.querySelectorAll('.opacity-30')).toHaveLength(0)
  })

  it('keeps each slice in its own color on hover', () => {
    render(<CubePieChart data={items} />)
    hover(0)

    expect(getPie().data.datasets[0]!.hoverBackgroundColor).toEqual([
      '#57e2e2',
      '#647dff',
      '#58cfff',
    ])
  })

  it('keeps the legend dots in the slice colors; only the item opacity dims', () => {
    render(<CubePieChart data={items} />)
    hover(0)

    const dot = screen.getByText('Event B')
      .previousElementSibling as HTMLElement
    expect(dot.style.backgroundColor).toBe('rgb(100, 125, 255)')
    expect(screen.getByText('Event B').closest('div.grid')).toHaveClass(
      'opacity-30',
    )
  })

  it('dims the other slices on legend hover', async () => {
    const user = userEvent.setup()
    const onSliceHover = vi.fn()
    render(<CubePieChart data={items} onSliceHover={onSliceHover} />)

    await user.hover(screen.getByText('Event C'))

    expect(onSliceHover).toHaveBeenCalledWith(expect.objectContaining(items[2]))
    expect(getPie().data.datasets[0]!.backgroundColor).toEqual([
      'rgba(87, 226, 226, 0.3)',
      'rgba(100, 125, 255, 0.3)',
      '#58cfff',
    ])

    await user.unhover(screen.getByText('Event C'))

    expect(getPie().data.datasets[0]!.backgroundColor).toEqual([
      '#57e2e2',
      '#647dff',
      '#58cfff',
    ])
  })

  it('calls onSliceClick from a slice and from a legend button', async () => {
    const user = userEvent.setup()
    const onSliceClick = vi.fn()
    render(<CubePieChart data={items} onSliceClick={onSliceClick} />)

    act(() =>
      getPie().options.onClick!.call(
        undefined as never,
        {} as never,
        [{ index: 2 } as ActiveElement],
        {} as Chart,
      ),
    )
    expect(onSliceClick).toHaveBeenLastCalledWith(
      expect.objectContaining({ id: 'c', value: 20 }),
    )

    await user.click(screen.getByRole('button', { name: /Event A/ }))
    expect(onSliceClick).toHaveBeenLastCalledWith(
      expect.objectContaining({ id: 'a', value: 50 }),
    )
  })

  it('renders the legend items as plain text without onSliceClick', () => {
    render(<CubePieChart data={items} />)

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('shows the label and share in the tooltip by default', () => {
    render(<CubePieChart data={items} />)

    const callbacks = getPie().options.plugins!.tooltip!.callbacks!
    const tooltipItem = { label: 'Event B', dataIndex: 1 } as TooltipItem<'pie'>

    expect(callbacks.title!.call({} as never, [tooltipItem])).toBe('Event B')
    expect(callbacks.label!.call({} as never, tooltipItem)).toBe('30.0%')
  })

  it('lets tooltipCallbackFn replace the default callbacks', () => {
    const title = () => 'Custom title'
    render(<CubePieChart data={items} tooltipCallbackFn={() => ({ title })} />)

    const callbacks = getPie().options.plugins!.tooltip!.callbacks!
    expect(callbacks.title).toBe(title)
    expect(callbacks.label).toBeInstanceOf(Function)
  })

  it.each([
    [12, 'flex-row'],
    [13, 'flex-col'],
  ])('lays out %i items as %s', (count, layout) => {
    render(<CubePieChart data-testid="events" data={manyItems(count)} />)

    expect(screen.getByTestId('events')).toHaveClass(layout)
  })

  it('shows "No Data" without items', () => {
    render(<CubePieChart data={[]} />)

    expect(screen.queryByTestId('pie-chart')).not.toBeInTheDocument()
    expect(screen.getByText('No Data')).toHaveClass(
      'text-functional-text-light',
    )
  })

  it('translates "No Data" in zh-TW', async () => {
    await act(() => i18n.changeLanguage('zh-TW'))
    render(<CubePieChart data={[]} />)

    expect(screen.queryByText('No Data')).not.toBeInTheDocument()

    await act(() => i18n.changeLanguage('en-US'))
  })

  it('shows a skeleton while loading', () => {
    const { container } = render(<CubePieChart isLoading data={items} />)

    expect(screen.queryByTestId('pie-chart')).not.toBeInTheDocument()
    // The pie, then 24 legend items of dot + label + value.
    expect(container.querySelectorAll('.cube-skeleton')).toHaveLength(
      1 + 24 * 3,
    )
  })

  it('has no axe violations', async () => {
    const { container } = render(
      <CubePieChart data={items} onSliceClick={() => {}} />,
    )

    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('CubePieChart test IDs', () => {
  // The slices are drawn on a canvas; the mocked <Pie> carries its own test ID.
  const own = ':not([data-testid="pie-chart"])'

  it('tags the chart and each legend item, keyed by id', () => {
    render(<CubePieChart data-testid="events" data={items} />)

    expect(screen.getByTestId('events')).toContainElement(
      screen.getByTestId('pie-chart'),
    )
    const legendItems = screen.getAllByTestId('events-item')
    expect(legendItems.map((item) => item.dataset.key)).toEqual(['a', 'b', 'c'])
    const values = screen.getAllByTestId('events-value')
    expect(
      values.map((value) => [value.dataset.key, value.textContent]),
    ).toEqual([
      ['a', '50.0%'],
      ['b', '30.0%'],
      ['c', '20.0%'],
    ])
  })

  it('tags the empty state', () => {
    render(<CubePieChart data-testid="events" data={[]} />)

    expect(screen.getByTestId('events-empty')).toHaveTextContent('No Data')
    expect(screen.queryByTestId('events')).toBeNull()
  })

  it.each([undefined, ''])(
    'renders no test IDs for a data-testid of %j',
    (testId) => {
      const { container } = render(
        <CubePieChart data-testid={testId} data={items} />,
      )
      const { container: emptyContainer } = render(
        <CubePieChart data-testid={testId} data={[]} />,
      )

      expect(container.querySelector(`[data-testid]${own}`)).toBeNull()
      expect(container.querySelector('[data-key]')).toBeNull()
      expect(emptyContainer.querySelector('[data-testid]')).toBeNull()
    },
  )
})
