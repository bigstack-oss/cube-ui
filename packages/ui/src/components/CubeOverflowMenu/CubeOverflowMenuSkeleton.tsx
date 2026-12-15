import { useContext, useEffect } from 'react'
import { CubeSkeleton } from '../CubeSkeleton/CubeSkeleton'
import { CubeOverflowMenuContext } from './cubeOverflowMenuContext'
import {
  itemLeading,
  itemText,
  itemTrailing,
  skeletonItem,
} from './cubeOverflowMenuStyles'
import type { CubeOverflowMenuSkeletonProps } from './cubeOverflowMenuTypes'

/**
 * Stands in for one item while the menu content loads. Titles and dividers
 * around it stay real, and the menu is marked as busy for screen readers.
 */
export const CubeOverflowMenuSkeleton = (
  props: CubeOverflowMenuSkeletonProps,
) => {
  const { hasSubText = false, hasLeading = false, hasTrailing = false } = props

  const { startLoading } = useContext(CubeOverflowMenuContext)

  useEffect(() => startLoading(), [startLoading])

  return (
    <div className={skeletonItem()}>
      {hasLeading && (
        <div className={itemLeading()}>
          <CubeSkeleton className="size-4" />
        </div>
      )}
      <div className={itemText()}>
        <CubeSkeleton className="h-[18px] w-28" />
        {hasSubText && <CubeSkeleton className="h-[15px] w-28" />}
      </div>
      {hasTrailing && (
        <div className={itemTrailing()}>
          <CubeSkeleton className="size-4" />
        </div>
      )}
    </div>
  )
}
