import { getNavigationIndex, getTypeaheadIndex } from './listNavigation'

describe('getNavigationIndex', () => {
  it.each([
    ['ArrowDown', -1, 0],
    ['ArrowDown', 0, 1],
    ['ArrowDown', 2, 0],
    ['ArrowUp', -1, 2],
    ['ArrowUp', 0, 2],
    ['ArrowUp', 2, 1],
    ['Home', 2, 0],
    ['End', 0, 2],
    ['Enter', 0, undefined],
  ])('%s from %i goes to %s', (key, current, expected) => {
    expect(getNavigationIndex(key, current, 3)).toBe(expected)
  })

  it.each([
    ['ArrowDown', -1, 0],
    ['ArrowDown', 1, 2],
    ['ArrowDown', 2, 2],
    ['ArrowUp', -1, 2],
    ['ArrowUp', 2, 1],
    ['ArrowUp', 0, 0],
    ['Home', 2, 0],
    ['End', 0, 2],
  ])(
    'stops at the ends without wrapping: %s from %i goes to %s',
    (key, current, expected) => {
      expect(getNavigationIndex(key, current, 3, false)).toBe(expected)
    },
  )

  it('goes nowhere in an empty list', () => {
    expect(getNavigationIndex('ArrowDown', -1, 0)).toBeUndefined()
  })
})

describe('getTypeaheadIndex', () => {
  const labels = ['Edit', 'Share', 'Stop', 'See all']

  it.each([
    ['one letter goes past the current item', 's', 1, 2],
    ['a repeated letter steps on', 'ss', 2, 3],
    ['and wraps around', 's', 3, 1],
    ['more letters may keep the current item', 'st', 2, 2],
    ['a space is part of the text', 'see a', 0, 3],
    ['case does not matter', 'EDIT', 2, 0],
    ['it starts at the top when nothing is active', 'e', -1, 0],
    ['no match', 'x', 0, undefined],
    ['nothing typed', '', 0, undefined],
  ])('%s', (_, typed, current, expected) => {
    expect(getTypeaheadIndex(labels, typed, current)).toBe(expected)
  })
})
