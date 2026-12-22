import type { SideFit, SidePlacement } from '../types'
import { computeIdealSidePlacement } from './computeIdealSidePlacement'

// Plenty of room everywhere for a 160 x 100 element, unless a test narrows it.
const roomy: SideFit = {
  left: 500,
  right: 500,
  down: 500,
  up: 500,
  width: 160,
  height: 100,
}

const ideal = (placement: SidePlacement, fit: Partial<SideFit>) =>
  computeIdealSidePlacement(placement, { ...roomy, ...fit })

describe('computeIdealSidePlacement', () => {
  it.each<SidePlacement>([
    'right-top',
    'right-bottom',
    'left-top',
    'left-bottom',
  ])('keeps %s when the element fits', (placement) => {
    expect(ideal(placement, {})).toBe(placement)
  })

  it('opens on the left when it does not fit on the right and the left has more room', () => {
    expect(ideal('right-top', { right: 60, left: 400 })).toBe('left-top')
  })

  it('opens on the right when it does not fit on the left and the right has more room', () => {
    expect(ideal('left-bottom', { left: 60, right: 400 })).toBe('right-bottom')
  })

  it('stays on its side when neither side fits and the other has no more room', () => {
    expect(ideal('right-top', { right: 120, left: 80 })).toBe('right-top')
  })

  it('lines up with the bottom when it does not fit below the top edge and there is more room above', () => {
    expect(ideal('right-top', { down: 60, up: 400 })).toBe('right-bottom')
  })

  it('lines up with the top when it does not fit above the bottom edge and there is more room below', () => {
    expect(ideal('left-bottom', { up: 60, down: 400 })).toBe('left-top')
  })

  it('keeps the line-up when neither edge fits and the other has no more room', () => {
    expect(ideal('right-top', { down: 70, up: 50 })).toBe('right-top')
  })

  it('flips the side and the line-up on their own', () => {
    expect(
      ideal('right-top', { right: 60, left: 400, down: 60, up: 400 }),
    ).toBe('left-bottom')
  })
})
