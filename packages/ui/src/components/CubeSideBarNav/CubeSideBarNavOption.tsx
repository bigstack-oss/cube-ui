import { CubeSideBarNavRow } from './CubeSideBarNavRow'
import type {
  CubeSideBarNavOptionProps,
  CubeSideBarNavPickerProps,
  CubeSideBarNavSubOptionProps,
} from './cubeSideBarNavTypes'

/**
 * An area of the product: its icon, its name and, if there is something to
 * look at, a count.
 */
export const CubeSideBarNavOption = (props: CubeSideBarNavOptionProps) => {
  return <CubeSideBarNavRow variant="top" {...props} />
}

/**
 * A page inside a `CubeSideBarNav.Group`: no icon, with the label lined up with
 * the labels above it.
 */
export const CubeSideBarNavSubOption = (
  props: CubeSideBarNavSubOptionProps,
) => {
  return <CubeSideBarNavRow variant="sub" {...props} />
}

/**
 * The row that opens a list beside it. Use it as the `triggerElement` of a
 * `CubeOverflowMenu` with `placement="right-top"`.
 */
export const CubeSideBarNavPicker = (props: CubeSideBarNavPickerProps) => {
  return <CubeSideBarNavRow variant="picker" {...props} />
}
