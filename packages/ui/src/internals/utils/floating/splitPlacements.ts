import type {
  FloatingPlacement,
  HorizontalPlacement,
  Placement,
  SidePlacement,
  SidePlacementAlign,
  SidePlacementSide,
  VerticalPlacement,
} from './types'

// TODO: Add unit tests.
export const splitPlacements = (
  placement: Placement,
): [VerticalPlacement, HorizontalPlacement] => {
  const [verticalPlacement, ...horizontalPlacementParts] = placement.split('-')
  const horizontalPlacement = horizontalPlacementParts.join('-')
  return [verticalPlacement, horizontalPlacement] as [
    VerticalPlacement,
    HorizontalPlacement,
  ]
}

/** A placement beside the anchor starts with the side: `right-top`. */
export const isSidePlacement = (
  placement: FloatingPlacement,
): placement is SidePlacement =>
  placement.startsWith('left-') || placement.startsWith('right-')

export const splitSidePlacement = (
  placement: SidePlacement,
): [SidePlacementSide, SidePlacementAlign] => {
  const [side, align] = placement.split('-')
  return [side, align] as [SidePlacementSide, SidePlacementAlign]
}
