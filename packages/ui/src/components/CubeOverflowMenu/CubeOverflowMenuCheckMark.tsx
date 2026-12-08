import { twMerge } from 'tailwind-merge'
import { MonochromeCheckmarkBold } from '@icons'
import type { CubeOverflowMenuCheckMarkProps } from './cubeOverflowMenuTypes'

/**
 * A check mark for an item's `leading` slot. Unchecked, it stays invisible but
 * keeps its space, so checked and unchecked titles line up.
 */
export const CubeOverflowMenuCheckMark = (
  props: CubeOverflowMenuCheckMarkProps,
) => {
  const { checked } = props

  return (
    <MonochromeCheckmarkBold
      aria-hidden
      className={twMerge('icon-md', !checked && 'invisible')}
    />
  )
}
