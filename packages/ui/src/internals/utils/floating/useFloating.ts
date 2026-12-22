import { type RefObject, useContext, useMemo, useRef } from 'react'
import { UseFloatingExternalContext } from './externalContext'
import { FloatingRect, type ResolvedFloatingStyles } from './rect/FloatingRect'
import { SideFloatingRect } from './rect/SideFloatingRect'
import { useElementDomRect } from './rect/useElementDomRect'
import { isSidePlacement } from './splitPlacements'
import type {
  FloatingPlacement,
  Offsets,
  Placement,
  SidePlacement,
} from './types'

export type UseFloating<
  Anchor extends HTMLElement,
  Element extends HTMLElement,
  P extends FloatingPlacement = Placement,
> = {
  anchorRef: RefObject<Anchor | null>
  elementRef: RefObject<Element | null>
  resolvedStyles: ResolvedFloatingStyles<P> | undefined
}

export type UseFloatingOptions<
  Anchor extends HTMLElement,
  P extends FloatingPlacement = Placement,
> = {
  isOpen: boolean
  /**
   * A controlled anchor reference for cases where the anchor element
   * and the floating element are not in the same hierarchy.
   */
  anchorRef?: RefObject<Anchor | null>
  /**
   * Above or below the anchor (`bottom-left`), or beside it (`right-top`).
   */
  placement: P
  offsets?: Offsets
  /**
   * Used to calculate the X-position of the floating element when
   * horizontal placement is set to `follow-cursor`.
   * @default 0
   */
  mouseX?: number
  /**
   * Set it for an element that caps its height to `--cube-floating-max-height`,
   * so a top placement is positioned from the capped height.
   * @default false
   */
  capHeightToRoom?: boolean
}

const createInvisibleFloatingStyles = (
  originalPlacement: FloatingPlacement,
): ResolvedFloatingStyles<FloatingPlacement> => ({
  idealPlacement: originalPlacement,
  floatingStyle: {
    position: 'absolute',
    visibility: 'hidden',
    top: '-9999px',
    left: '-9999px',
  },
  translateX: 0,
})

// The overloads keep `idealPlacement` precise: an edge placement in gives an
// edge placement out, so a tooltip never has to handle a side placement.
export function useFloating<
  Anchor extends HTMLElement = HTMLDivElement,
  Element extends HTMLElement = HTMLDivElement,
>(
  options: UseFloatingOptions<Anchor, Placement>,
): UseFloating<Anchor, Element, Placement>
export function useFloating<
  Anchor extends HTMLElement = HTMLDivElement,
  Element extends HTMLElement = HTMLDivElement,
>(
  options: UseFloatingOptions<Anchor, SidePlacement>,
): UseFloating<Anchor, Element, SidePlacement>
export function useFloating<
  Anchor extends HTMLElement = HTMLDivElement,
  Element extends HTMLElement = HTMLDivElement,
>(
  options: UseFloatingOptions<Anchor, FloatingPlacement>,
): UseFloating<Anchor, Element, FloatingPlacement>
export function useFloating<
  Anchor extends HTMLElement = HTMLDivElement,
  Element extends HTMLElement = HTMLDivElement,
>(
  options: UseFloatingOptions<Anchor, FloatingPlacement>,
): UseFloating<Anchor, Element, FloatingPlacement> {
  const {
    isOpen,
    anchorRef: anchorRefOption,
    placement,
    offsets,
    mouseX = 0,
    capHeightToRoom = false,
  } = options

  const anchorRef = useRef<Anchor>(null)
  const elementRef = useRef<Element>(null)

  const { scrollableRootSelector } = useContext(UseFloatingExternalContext)

  const anchorRect = useElementDomRect(
    anchorRefOption ?? anchorRef,
    scrollableRootSelector,
  )
  const elementRect = useElementDomRect(elementRef, scrollableRootSelector)

  const resolvedStyles = useMemo<
    ResolvedFloatingStyles<FloatingPlacement> | undefined
  >(() => {
    if (!anchorRect || !elementRect) return undefined

    if (!isOpen) return createInvisibleFloatingStyles(placement)

    const size = {
      width: elementRect.width,
      height: elementRect.height,
    }

    if (isSidePlacement(placement)) {
      return new SideFloatingRect({
        anchorDomRect: anchorRect,
        size,
        placement,
        offsets,
        capHeightToRoom,
      }).resolveStyles()
    }

    const floatingRect = new FloatingRect({
      anchorDomRect: anchorRect,
      size,
      placement,
      offsets,
      mouseX,
      capHeightToRoom,
    })

    return floatingRect.resolveStyles()
  }, [
    isOpen,
    anchorRect,
    elementRect,
    placement,
    offsets,
    mouseX,
    capHeightToRoom,
  ])

  return {
    anchorRef,
    elementRef,
    resolvedStyles,
  }
}
