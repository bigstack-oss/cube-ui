import { splitSidePlacement } from '../splitPlacements'
import type {
  SideFit,
  SidePlacement,
  SidePlacementAlign,
  SidePlacementSide,
} from '../types'

/**
 * Flips the side, and the line-up, of an element beside its anchor, when it
 * does not fit where it was asked to open and the other way has more room.
 */
export const computeIdealSidePlacement = (
  placement: SidePlacement,
  fit: SideFit,
): SidePlacement => {
  const [side, align] = splitSidePlacement(placement)

  const newSide = shouldFlipSide(side, fit) ? flipSide(side) : side
  const newAlign = shouldFlipAlign(align, fit) ? flipAlign(align) : align

  return `${newSide}-${newAlign}`
}

// Flip only when the element does not fit and the other side has more room.
const shouldFlipSide = (
  side: SidePlacementSide,
  { left, right, width }: SideFit,
): boolean => {
  const [own, other] = side === 'right' ? [right, left] : [left, right]
  return width > own && other > own
}

// Lined up with the top, the element grows down from the anchor's top edge;
// lined up with the bottom, it grows up from the anchor's bottom edge.
const shouldFlipAlign = (
  align: SidePlacementAlign,
  { down, up, height }: SideFit,
): boolean => {
  const [own, other] = align === 'top' ? [down, up] : [up, down]
  return height > own && other > own
}

const flipSide = (side: SidePlacementSide): SidePlacementSide =>
  side === 'right' ? 'left' : 'right'

const flipAlign = (align: SidePlacementAlign): SidePlacementAlign =>
  align === 'top' ? 'bottom' : 'top'
