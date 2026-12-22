import type { CSSProperties } from 'react'

export type VerticalPlacement = 'top' | 'bottom'

export type HorizontalPlacement = 'left' | 'center' | 'right' | 'follow-cursor'

export type Placement = `${VerticalPlacement}-${HorizontalPlacement}`

/** The side of the anchor a floating element opens on. */
export type SidePlacementSide = 'left' | 'right'

/** The anchor edge a floating element beside the anchor lines up with. */
export type SidePlacementAlign = 'top' | 'bottom'

/**
 * Beside the anchor, as the design's Popover "Position" Left or Right with its
 * "Align" Top or Bottom: `right-top` opens to the right of the anchor, with
 * the top edges lined up.
 */
export type SidePlacement = `${SidePlacementSide}-${SidePlacementAlign}`

/** Every placement `useFloating` takes. */
export type FloatingPlacement = Placement | SidePlacement

/**
 * The gap between the anchor and the floating element. For a `SidePlacement`
 * only `x` is used, as the gap beside the anchor.
 */
export type Offsets = {
  x?: number
  y?: number
}

export type FloatingStyle = Pick<
  CSSProperties,
  'position' | 'visibility' | 'top' | 'left'
> & {
  /** Room on the chosen side; a floating element may cap its height to it. */
  '--cube-floating-max-height'?: string
}

/** Room for the floating element above and below its anchor, in px. */
export type VerticalSpace = {
  above: number
  below: number
}

/** The room around the anchor and the height of the floating element. */
export type VerticalFit = VerticalSpace & { height: number }

/**
 * The room around the anchor for an element beside it, in px, and the size of
 * that element. `down` is the room from the anchor's top edge to the bottom of
 * the window, and `up` the room from its bottom edge to the top.
 */
export type SideFit = {
  left: number
  right: number
  down: number
  up: number
  width: number
  height: number
}

export type XBoundary = {
  left: number
  right: number
}

export type YBoundary = {
  top: number
  bottom: number
}

export type XYBoundary = XBoundary & YBoundary

export type Size = {
  width: number
  height: number
}
