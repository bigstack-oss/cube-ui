import { describe, expect, it } from 'vitest'
import { cubeTheme } from './cubeTheme'
import type {
  BackgroundColorClass,
  BorderColorClass,
  FillColorClass,
  StrokeColorClass,
} from './cubeTheme'

describe('cubeTheme colors', () => {
  it('names the brand colors after their scale, not a product', () => {
    expect(cubeTheme.colors).not.toHaveProperty('cosmos')
    expect(cubeTheme.colors.primary.DEFAULT).toBe(
      'var(--cube-color-primary-DEFAULT)',
    )
    expect(cubeTheme.colors.secondary.DEFAULT).toBe(
      'var(--cube-color-secondary-DEFAULT)',
    )
  })

  it('accepts a scale DEFAULT without a suffix in the color class types', () => {
    // Checked by `tsc`: these must compile.
    const classes: [FillColorClass, StrokeColorClass, BackgroundColorClass] = [
      'fill-secondary',
      'stroke-primary',
      'bg-primary',
    ]
    // @ts-expect-error - the `cosmos` group is gone.
    const removed: FillColorClass = 'fill-cosmos-primary'
    // @ts-expect-error - Tailwind has no `-DEFAULT` suffix class.
    const suffixed: FillColorClass = 'fill-primary-DEFAULT'

    expect([...classes, removed, suffixed]).toHaveLength(5)
  })

  it('keeps component tokens out of the public color class types', () => {
    // Component tokens belong to one component and may be removed, so
    // consumers can't use them through these types. Tailwind still has them.
    // @ts-expect-error - component token
    const border: BorderColorClass = 'border-toggle-checked'
    // @ts-expect-error - component token
    const fill: FillColorClass = 'fill-date-picker-day-accent'
    // @ts-expect-error - component token
    const bg: BackgroundColorClass = 'bg-table-row-selected'

    expect([border, fill, bg]).toHaveLength(3)
    expect(cubeTheme.colors).toHaveProperty('toggle.checked')
  })
})
