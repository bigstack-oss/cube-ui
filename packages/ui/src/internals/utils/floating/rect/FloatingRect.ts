import { computeIdealPlacement } from '../autoPlacement/computeIdealPlacement'
import { splitPlacements } from '../splitPlacements'
import type {
  FloatingPlacement,
  FloatingStyle,
  Offsets,
  Placement,
  Size,
  VerticalSpace,
  XBoundary,
  XYBoundary,
} from '../types'
import { computeFloatingBoundary } from './computeFloatingBoundary'
import { computeTranslateX } from './computeTranslateX'

interface IFloatingRect {
  resolveStyles: () => ResolvedFloatingStyles
}

type FloatingRectArgs = {
  anchorDomRect: DOMRect
  size: Size
  placement: Placement
  offsets?: Partial<Offsets>
  mouseX?: number
  /**
   * The element caps its height to the room on the side it opens on (it reads
   * `--cube-floating-max-height`). Place it as if it already had that height.
   */
  capHeightToRoom?: boolean
}

export type ResolvedFloatingStyles<P extends FloatingPlacement = Placement> = {
  idealPlacement: P
  floatingStyle: FloatingStyle
  translateX: number
}

// TODO: Add unit tests for the horizontal placement (`translateX`,
// `follow-cursor`). The vertical placement is covered by `FloatingRect.test.ts`.
export class FloatingRect implements IFloatingRect {
  private readonly _anchorDomRect: DOMRect
  private readonly _size: Size
  private readonly _originalPlacement: Placement
  private readonly _offsets: Offsets | undefined = undefined
  private readonly _mouseX: number = 0
  private readonly _capHeightToRoom: boolean

  constructor(args: FloatingRectArgs) {
    const { anchorDomRect, size, placement, offsets, mouseX, capHeightToRoom } =
      args

    this._anchorDomRect = anchorDomRect
    this._size = size
    this._originalPlacement = placement
    this._offsets = offsets
    this._mouseX = mouseX ?? 0
    this._capHeightToRoom = capHeightToRoom ?? false
  }

  resolveStyles(): ResolvedFloatingStyles {
    const floatingBoundary = computeFloatingBoundary(
      this._anchorDomRect,
      this._size,
      this._originalPlacement,
      this._offsets,
      this._mouseX,
    )

    const overflowPx = this.computeOverflowPx(floatingBoundary)

    const verticalSpace = this.computeVerticalSpace()

    const idealPlacement = computeIdealPlacement(
      this._originalPlacement,
      overflowPx,
      { ...verticalSpace, height: this._size.height },
    )

    const room = Math.max(
      splitPlacements(idealPlacement)[0] === 'bottom'
        ? verticalSpace.below
        : verticalSpace.above,
      0,
    )

    // A capped element is as tall as the room, not as tall as it measured
    // before the cap applied. That matters for a top placement, where the
    // position is the anchor's edge minus the height.
    const height = this._capHeightToRoom
      ? Math.min(this._size.height, room)
      : this._size.height

    const finalBoundary = computeFloatingBoundary(
      this._anchorDomRect,
      { ...this._size, height },
      idealPlacement,
      this._offsets,
      this._mouseX,
    )

    const translateX = computeTranslateX(idealPlacement, overflowPx)

    const floatingStyle: FloatingStyle = {
      position: 'absolute',
      // Convert the position from viewport-relative coordinates to document-relative coordinates.
      top: finalBoundary.top + window.scrollY,
      left: finalBoundary.left + window.scrollX + translateX,
      // Room on the chosen side. It depends only on the anchor, so a menu
      // capped to it keeps its placement on the next measure.
      '--cube-floating-max-height': `${room}px`,
    }

    return {
      idealPlacement,
      floatingStyle,
      translateX,
    }
  }

  private computeVerticalSpace(): VerticalSpace {
    const yOffset = this._offsets?.y ?? 0
    return {
      above: this._anchorDomRect.top - yOffset,
      below:
        document.documentElement.clientHeight -
        this._anchorDomRect.bottom -
        yOffset,
    }
  }

  private computeOverflowPx(floatingBoundary: XYBoundary): XBoundary {
    const { left } = floatingBoundary
    const { clientWidth } = document.documentElement
    return {
      right: Math.max(floatingBoundary.right - clientWidth, 0),
      left: left < 0 ? Math.abs(left) : 0,
    }
  }
}
