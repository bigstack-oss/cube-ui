import { computeIdealSidePlacement } from '../autoPlacement/computeIdealSidePlacement'
import { splitSidePlacement } from '../splitPlacements'
import type {
  FloatingStyle,
  Offsets,
  SideFit,
  SidePlacement,
  Size,
} from '../types'
import type { ResolvedFloatingStyles } from './FloatingRect'

type SideFloatingRectArgs = {
  anchorDomRect: DOMRect
  size: Size
  placement: SidePlacement
  /** Only `x` is used: the gap between the anchor and the element. */
  offsets?: Offsets
  /**
   * The element caps its height to the room on the side it grows to (it reads
   * `--cube-floating-max-height`). Place it as if it already had that height.
   */
  capHeightToRoom?: boolean
}

/**
 * Places an element beside its anchor: to its left or right, lined up with the
 * anchor's top or bottom edge. When it does not fit, it opens on the other
 * side, or lines up with the other edge, whichever has more room.
 */
export class SideFloatingRect {
  private readonly _anchorDomRect: DOMRect
  private readonly _size: Size
  private readonly _originalPlacement: SidePlacement
  private readonly _gap: number
  private readonly _capHeightToRoom: boolean

  constructor(args: SideFloatingRectArgs) {
    const { anchorDomRect, size, placement, offsets, capHeightToRoom } = args

    this._anchorDomRect = anchorDomRect
    this._size = size
    this._originalPlacement = placement
    this._gap = offsets?.x ?? 0
    this._capHeightToRoom = capHeightToRoom ?? false
  }

  resolveStyles(): ResolvedFloatingStyles<SidePlacement> {
    const anchor = this._anchorDomRect
    const gap = this._gap
    const { clientWidth, clientHeight } = document.documentElement

    const fit: SideFit = {
      left: anchor.left - gap,
      right: clientWidth - anchor.right - gap,
      down: clientHeight - anchor.top,
      up: anchor.bottom,
      width: this._size.width,
      height: this._size.height,
    }

    const idealPlacement = computeIdealSidePlacement(
      this._originalPlacement,
      fit,
    )
    const [side, align] = splitSidePlacement(idealPlacement)

    // The room the element grows into. It depends only on the anchor, so an
    // element capped to it keeps its placement on the next measure.
    const room = Math.max(align === 'top' ? fit.down : fit.up, 0)

    // A capped element is as tall as the room, not as tall as it measured
    // before the cap applied. That matters for a line-up with the bottom,
    // where the position is the anchor's bottom edge minus the height.
    const height = this._capHeightToRoom
      ? Math.min(this._size.height, room)
      : this._size.height

    const left =
      side === 'right'
        ? anchor.right + gap
        : anchor.left - gap - this._size.width
    const top = align === 'top' ? anchor.top : anchor.bottom - height

    const floatingStyle: FloatingStyle = {
      position: 'absolute',
      // Convert the position from viewport-relative coordinates to document-relative coordinates.
      top: top + window.scrollY,
      left: left + window.scrollX,
      '--cube-floating-max-height': `${room}px`,
    }

    return { idealPlacement, floatingStyle, translateX: 0 }
  }
}
