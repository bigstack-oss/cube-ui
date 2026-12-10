import range from 'lodash/range.js'
import { CubeSkeleton } from '../CubeSkeleton/CubeSkeleton'
import {
  skeleton,
  skeletonItem,
  skeletonLegend,
  skeletonName,
  skeletonPie,
} from './cubePieChartStyles'

const LEGEND_ITEM_COUNT = 24

export const CubePieChartSkeleton = () => {
  return (
    <div className={skeleton()}>
      <CubeSkeleton className={skeletonPie()} />
      <div className={skeletonLegend()}>
        {range(LEGEND_ITEM_COUNT).map((i) => (
          <div key={i} className={skeletonItem()}>
            <div className={skeletonName()}>
              <CubeSkeleton className="size-[6px] rounded-full" />
              <CubeSkeleton className="h-[15px] w-[70px]" />
            </div>
            <CubeSkeleton className="h-[18px] w-[39px]" />
          </div>
        ))}
      </div>
    </div>
  )
}
