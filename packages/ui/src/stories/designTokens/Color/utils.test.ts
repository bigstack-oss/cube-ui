import { resolveThemeColor } from './utils'

describe('resolveThemeColor', () => {
  let warn: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
  })

  afterEach(() => {
    warn.mockRestore()
  })

  it.each([
    'bg-primary-500',
    'bg-primary',
    'bg-functional-hover-grey-darker',
    'bg-toggle-checked-hover',
    // Group names with a hyphen: the group is not just the first word.
    'bg-content-switcher-border',
    'bg-date-picker-trigger-selected-bg',
    'bg-status-label-neutral',
  ])('finds the token for %s', (bgClassName) => {
    expect(() => resolveThemeColor(bgClassName)).not.toThrow()
    expect(warn).not.toHaveBeenCalled()
  })

  it('warns instead of throwing for an unknown color group', () => {
    expect(resolveThemeColor('bg-unknown-group-500')).toBeUndefined()
    expect(warn).toHaveBeenCalledWith(
      'Invalid bgClassName: bg-unknown-group-500',
    )
  })
})
