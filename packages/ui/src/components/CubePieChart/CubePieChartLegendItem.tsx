import type { CubeTestIdProps } from '@shared-types/test-id-types'
import { testIdOf } from '@utils/testId'
import {
  legendDot,
  legendItem,
  legendLabel,
  legendName,
  legendValue,
} from './cubePieChartStyles'
import type {
  CubePieChartBaseData,
  CubePieChartData,
} from './cubePieChartTypes'
import { formatPercent } from './cubePieChartUtils'

export type CubePieChartLegendItemProps<T extends CubePieChartBaseData> =
  CubeTestIdProps & {
    item: CubePieChartData<T>
    /**
     * The slice color, never dimmed: the item's own opacity dims it.
     */
    dotColor: string
    isBlur: boolean
    /**
     * With it, the item is a button.
     */
    onClick?: () => void
    onHover: () => void
    onLeave: () => void
  }

export const CubePieChartLegendItem = <T extends CubePieChartBaseData>(
  props: CubePieChartLegendItemProps<T>,
) => {
  const {
    item,
    dotColor,
    isBlur,
    onClick,
    onHover,
    onLeave,
    'data-testid': testId,
  } = props

  const content = (
    <>
      <div className={legendName()}>
        <div
          className={legendDot()}
          style={{ backgroundColor: dotColor }}
          aria-hidden
        />
        <p className={legendLabel()}>{item.label}</p>
      </div>
      <p
        className={legendValue()}
        data-testid={testIdOf(testId, 'value')}
        data-key={testId ? item.id : undefined}
      >
        {formatPercent(item.percent)}
      </p>
    </>
  )

  const shared = {
    className: legendItem({ isBlur }),
    onMouseEnter: onHover,
    onMouseLeave: onLeave,
    'data-testid': testIdOf(testId, 'item'),
    'data-key': testId ? item.id : undefined,
  }

  if (onClick) {
    return (
      <button
        type="button"
        {...shared}
        onClick={onClick}
        onFocus={onHover}
        onBlur={onLeave}
      >
        {content}
      </button>
    )
  }

  // Without onClick, hovering an item only highlights its slice; it isn't a
  // control.
  return <div {...shared}>{content}</div>
}
