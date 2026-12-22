import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import type { SidePlacement } from '../types'
import { SideFloatingRect } from './SideFloatingRect'

const VIEWPORT = { width: 1511, height: 760 }
const GAP = 8
const MENU = { width: 160, height: 100 }

const anchor = ({
  left = 100,
  top = 200,
  width = 34,
  height = 34,
}: { left?: number; top?: number; width?: number; height?: number } = {}) =>
  ({
    left,
    top,
    width,
    height,
    right: left + width,
    bottom: top + height,
    x: left,
    y: top,
  }) as DOMRect

const resolve = (
  placement: SidePlacement,
  {
    anchorRect = anchor(),
    height = MENU.height,
    capHeightToRoom,
    offsets = { x: GAP },
  }: {
    anchorRect?: DOMRect
    height?: number
    capHeightToRoom?: boolean
    offsets?: { x?: number; y?: number }
  } = {},
) =>
  new SideFloatingRect({
    anchorDomRect: anchorRect,
    size: { width: MENU.width, height },
    placement,
    offsets,
    capHeightToRoom,
  }).resolveStyles()

const setViewport = ({ width, height }: { width: number; height: number }) => {
  Object.defineProperty(document.documentElement, 'clientWidth', {
    configurable: true,
    value: width,
  })
  Object.defineProperty(document.documentElement, 'clientHeight', {
    configurable: true,
    value: height,
  })
}

// Scroll the page, and return a function that puts the scroll position back.
const scrollPage = (x: number, y: number) => {
  const originals = {
    scrollX: Object.getOwnPropertyDescriptor(window, 'scrollX'),
    scrollY: Object.getOwnPropertyDescriptor(window, 'scrollY'),
  }
  Object.defineProperty(window, 'scrollX', { configurable: true, value: x })
  Object.defineProperty(window, 'scrollY', { configurable: true, value: y })
  return () => {
    for (const [key, descriptor] of Object.entries(originals)) {
      if (descriptor) Object.defineProperty(window, key, descriptor)
      else Reflect.deleteProperty(window, key)
    }
  }
}

// Remove the overrides, so the getters of the document come back.
const resetViewport = () => {
  Reflect.deleteProperty(document.documentElement, 'clientWidth')
  Reflect.deleteProperty(document.documentElement, 'clientHeight')
}

describe('SideFloatingRect', () => {
  beforeEach(() => setViewport(VIEWPORT))
  afterEach(resetViewport)

  it('opens to the right of the anchor, with the top edges lined up', () => {
    // Anchor: left 100, right 134, top 200, bottom 234.
    const { idealPlacement, floatingStyle, translateX } = resolve('right-top')

    expect(idealPlacement).toBe('right-top')
    expect(floatingStyle).toMatchObject({
      position: 'absolute',
      left: 142,
      top: 200,
    })
    expect(translateX).toBe(0)
  })

  it('lines the bottom edges up for right-bottom', () => {
    const { idealPlacement, floatingStyle } = resolve('right-bottom')

    expect(idealPlacement).toBe('right-bottom')
    expect(floatingStyle.left).toBe(142)
    expect(floatingStyle.top).toBe(134)
  })

  it('opens to the left of the anchor', () => {
    const rect = anchor({ left: 800 })
    const top = resolve('left-top', { anchorRect: rect })
    const bottom = resolve('left-bottom', { anchorRect: rect })

    expect(top.idealPlacement).toBe('left-top')
    expect(top.floatingStyle.left).toBe(632)
    expect(top.floatingStyle.top).toBe(200)
    expect(bottom.idealPlacement).toBe('left-bottom')
    expect(bottom.floatingStyle.left).toBe(632)
    expect(bottom.floatingStyle.top).toBe(134)
  })

  it('uses the x offset as the gap and ignores the y offset', () => {
    const { floatingStyle } = resolve('right-top', {
      offsets: { x: 20, y: 50 },
    })

    expect(floatingStyle.left).toBe(154)
    expect(floatingStyle.top).toBe(200)
  })

  it('opens on the left when there is no room on the right', () => {
    // Anchor right edge at 1434: 69px to the right, 1392px to the left.
    const { idealPlacement, floatingStyle } = resolve('right-top', {
      anchorRect: anchor({ left: 1400 }),
    })

    expect(idealPlacement).toBe('left-top')
    expect(floatingStyle.left).toBe(1232)
  })

  it('opens on the right when there is no room on the left', () => {
    // Anchor left edge at 100, so 92px to the left, 1369px to the right.
    const { idealPlacement, floatingStyle } = resolve('left-top')

    expect(idealPlacement).toBe('right-top')
    expect(floatingStyle.left).toBe(142)
  })

  it('lines up with the bottom edge when there is no room below the top edge', () => {
    // Anchor top 700: 60px below it, 734px above its bottom edge.
    const { idealPlacement, floatingStyle } = resolve('right-top', {
      anchorRect: anchor({ top: 700 }),
      height: 300,
    })

    expect(idealPlacement).toBe('right-bottom')
    expect(floatingStyle.top).toBe(434)
    expect(floatingStyle['--cube-floating-max-height']).toBe('734px')
  })

  it('lines up with the top edge when there is no room above the bottom edge', () => {
    // Anchor bottom 60: 700px below its top edge.
    const { idealPlacement, floatingStyle } = resolve('right-bottom', {
      anchorRect: anchor({ top: 26 }),
      height: 300,
    })

    expect(idealPlacement).toBe('right-top')
    expect(floatingStyle.top).toBe(26)
    expect(floatingStyle['--cube-floating-max-height']).toBe('734px')
  })

  it('publishes the room it grows into', () => {
    const top = resolve('right-top')
    const bottom = resolve('right-bottom')

    // 760 - 200 below the top edge; 234 above the bottom edge.
    expect(top.floatingStyle['--cube-floating-max-height']).toBe('560px')
    expect(bottom.floatingStyle['--cube-floating-max-height']).toBe('234px')
  })

  it('places a capped element from its capped height', () => {
    // Anchor top 600, bottom 634. Neither edge fits 700px, and 634px above is
    // the most room, so it stays lined up with the bottom.
    const rect = anchor({ top: 600 })
    const capped = resolve('right-bottom', {
      anchorRect: rect,
      height: 700,
      capHeightToRoom: true,
    })
    const uncapped = resolve('right-bottom', {
      anchorRect: rect,
      height: 700,
    })

    expect(capped.idealPlacement).toBe('right-bottom')
    expect(capped.floatingStyle.top).toBe(0)
    expect(capped.floatingStyle['--cube-floating-max-height']).toBe('634px')
    expect(uncapped.floatingStyle.top).toBe(-66)
  })

  it('keeps its placement once the element is capped to the room', () => {
    const rect = anchor({ top: 500 })
    const first = resolve('right-top', {
      anchorRect: rect,
      height: 600,
      capHeightToRoom: true,
    })
    // The next measure sees the capped height, which equals the room.
    const second = resolve('right-top', {
      anchorRect: rect,
      height: 534,
      capHeightToRoom: true,
    })

    expect(second.idealPlacement).toBe(first.idealPlacement)
    expect(second.floatingStyle.top).toBe(first.floatingStyle.top)
  })

  it('places the element in document coordinates on a scrolled page', () => {
    const restoreScroll = scrollPage(30, 400)
    try {
      // The anchor rect is relative to the window; the element is positioned
      // relative to the document, so the scroll position is added.
      const { floatingStyle } = resolve('right-top')

      expect(floatingStyle.left).toBe(142 + 30)
      expect(floatingStyle.top).toBe(200 + 400)
    } finally {
      restoreScroll()
    }
  })
})
