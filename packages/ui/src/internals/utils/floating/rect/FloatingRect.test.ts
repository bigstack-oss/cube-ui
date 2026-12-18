import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import type { Placement } from '../types'
import { FloatingRect } from './FloatingRect'

const VIEWPORT = { width: 1511, height: 760 }

const anchor = (top: number, height = 38): DOMRect =>
  ({
    top,
    bottom: top + height,
    left: 256,
    right: 616,
    width: 360,
    height,
    x: 256,
    y: top,
  }) as DOMRect

const resolve = (
  anchorTop: number,
  menuHeight: number,
  placement: Placement = 'bottom-left',
  extra: { anchorHeight?: number; capHeightToRoom?: boolean } = {},
) =>
  new FloatingRect({
    anchorDomRect: anchor(anchorTop, extra.anchorHeight),
    size: { width: 360, height: menuHeight },
    placement,
    offsets: { y: 8 },
    capHeightToRoom: extra.capHeightToRoom,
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

// Remove the overrides, so the getters of the document come back.
const resetViewport = () => {
  Reflect.deleteProperty(document.documentElement, 'clientWidth')
  Reflect.deleteProperty(document.documentElement, 'clientHeight')
}

describe('FloatingRect vertical placement', () => {
  beforeEach(() => setViewport(VIEWPORT))
  afterEach(resetViewport)

  it('keeps a menu that fits neither side inside the window', () => {
    // 760px window: 430px below the anchor, 276px above it, menu is 442px.
    const { idealPlacement, floatingStyle } = resolve(284, 442)
    expect(idealPlacement).toBe('bottom-left')
    expect(floatingStyle.top).toBe(330)
    expect(floatingStyle['--cube-floating-max-height']).toBe('430px')
  })

  it('opens upward when the top has more room', () => {
    const { idealPlacement, floatingStyle } = resolve(600, 300)
    expect(idealPlacement).toBe('top-left')
    expect(floatingStyle.top).toBe(292)
    expect(floatingStyle['--cube-floating-max-height']).toBe('592px')
  })

  it('keeps the requested side when the menu fits there', () => {
    const { idealPlacement, floatingStyle } = resolve(100, 300)
    expect(idealPlacement).toBe('bottom-left')
    expect(floatingStyle.top).toBe(146)
  })

  it('keeps a top placement that fits', () => {
    const { idealPlacement } = resolve(600, 300, 'top-left')
    expect(idealPlacement).toBe('top-left')
  })

  it('does not move a capped menu on the next measure', () => {
    const first = resolve(284, 442)
    const second = resolve(
      284,
      parseInt(first.floatingStyle['--cube-floating-max-height'] ?? ''),
    )
    expect(second.idealPlacement).toBe(first.idealPlacement)
    expect(second.floatingStyle.top).toBe(first.floatingStyle.top)
  })

  it('never reports a negative room', () => {
    // The anchor fills the window, so there is no room on either side.
    const { floatingStyle } = resolve(0, 442, 'bottom-left', {
      anchorHeight: 800,
    })
    expect(floatingStyle['--cube-floating-max-height']).toBe('0px')
  })
})

describe('FloatingRect capHeightToRoom', () => {
  beforeEach(() => setViewport(VIEWPORT))
  afterEach(resetViewport)

  // 760px window, anchor at 400: 314px below, 392px above, menu is 442px, so
  // the menu flips to the top and is capped to 392px.
  it('positions a capped top placement from the capped height', () => {
    const { idealPlacement, floatingStyle } = resolve(400, 442, 'bottom-left', {
      capHeightToRoom: true,
    })
    expect(idealPlacement).toBe('top-left')
    expect(floatingStyle['--cube-floating-max-height']).toBe('392px')
    // Flush with the top of the window, next to the anchor.
    expect(floatingStyle.top).toBe(0)
  })

  it('positions an element that does not cap itself from its own height', () => {
    const { idealPlacement, floatingStyle } = resolve(400, 442)
    expect(idealPlacement).toBe('top-left')
    expect(floatingStyle.top).toBe(-50)
  })

  it('does not change a menu that fits', () => {
    const capped = resolve(600, 300, 'top-left', { capHeightToRoom: true })
    const plain = resolve(600, 300, 'top-left')
    expect(capped.idealPlacement).toBe(plain.idealPlacement)
    expect(capped.floatingStyle.top).toBe(plain.floatingStyle.top)
  })

  it('does not move a capped top placement on the next measure', () => {
    const first = resolve(400, 442, 'bottom-left', { capHeightToRoom: true })
    const second = resolve(
      400,
      parseInt(first.floatingStyle['--cube-floating-max-height'] ?? ''),
      'bottom-left',
      { capHeightToRoom: true },
    )
    expect(second.idealPlacement).toBe(first.idealPlacement)
    expect(second.floatingStyle.top).toBe(first.floatingStyle.top)
  })
})
