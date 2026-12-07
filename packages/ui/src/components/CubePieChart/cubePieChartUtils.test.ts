import {
  formatPercent,
  getChartData,
  getChartOptions,
  getPercent,
} from './cubePieChartUtils'

const colors = {
  slices: ['#57e2e2', '#647dff'],
  border: '#ffffff',
  tooltipBackground: '#262932',
  tooltipBody: '#ffffff',
  tooltipTitle: '#b4c0fd',
}

const items = [
  { id: 'a', label: 'A', value: 3 },
  { id: 'b', label: 'B', value: 1 },
  { id: 'c', label: 'C', value: 0 },
]

describe('getPercent / formatPercent', () => {
  it('returns the share of the total, or 0 for a total of 0', () => {
    expect(getPercent(1, 4)).toBe(25)
    expect(getPercent(1, 0)).toBe(0)
    expect(formatPercent(100 / 3)).toBe('33.3%')
  })
})

describe('getChartData', () => {
  it('returns undefined without items', () => {
    expect(getChartData([], undefined, colors)).toBeUndefined()
  })

  it('computes each share and repeats the slice colors', () => {
    const data = getChartData(items, undefined, colors)!

    expect(data.labels).toEqual(['A', 'B', 'C'])
    expect(data.datasets[0]!.data).toEqual([3, 1, 0])
    expect(data.items.map((i) => i.percent)).toEqual([75, 25, 0])
    expect(data.items.map((i) => i.color)).toEqual([
      '#57e2e2',
      '#647dff',
      '#57e2e2',
    ])
  })

  it('dims every item except the target', () => {
    const data = getChartData(items, items[1], colors)!

    expect(data.items.map((i) => i.color)).toEqual([
      'rgba(87, 226, 226, 0.3)',
      '#647dff',
      'rgba(87, 226, 226, 0.3)',
    ])
    // The hovered slice keeps its own color, never Chart.js's brightened one.
    expect(data.datasets[0]!.hoverBackgroundColor).toEqual([
      '#57e2e2',
      '#647dff',
      '#57e2e2',
    ])
  })
})

describe('getChartOptions', () => {
  const handlers = {
    onSliceClick: vi.fn(),
    onSliceHover: vi.fn(),
    onEmptyHover: vi.fn(),
  }

  it('returns empty options without data', () => {
    expect(
      getChartOptions({ chartData: undefined, colors, ...handlers }),
    ).toEqual({})
  })

  it('warns when clicking outside the slices', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const options = getChartOptions({
      chartData: getChartData(items, undefined, colors),
      colors,
      ...handlers,
    })

    options.onClick!.call(undefined as never, {} as never, [], {} as never)

    expect(warn).toHaveBeenCalledWith('No available data')
    expect(handlers.onSliceClick).not.toHaveBeenCalled()
    warn.mockRestore()
  })
})
