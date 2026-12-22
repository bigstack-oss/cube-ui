import { isSidePlacement, splitSidePlacement } from './splitPlacements'
import type { FloatingPlacement } from './types'

describe('isSidePlacement', () => {
  it.each<FloatingPlacement>([
    'left-top',
    'left-bottom',
    'right-top',
    'right-bottom',
  ])('%s is beside the anchor', (placement) => {
    expect(isSidePlacement(placement)).toBe(true)
  })

  it.each<FloatingPlacement>([
    'top-left',
    'top-center',
    'top-follow-cursor',
    'bottom-left',
    'bottom-right',
  ])('%s is above or below the anchor', (placement) => {
    expect(isSidePlacement(placement)).toBe(false)
  })
})

describe('splitSidePlacement', () => {
  it('splits the side from the line-up', () => {
    expect(splitSidePlacement('right-top')).toEqual(['right', 'top'])
    expect(splitSidePlacement('left-bottom')).toEqual(['left', 'bottom'])
  })
})
