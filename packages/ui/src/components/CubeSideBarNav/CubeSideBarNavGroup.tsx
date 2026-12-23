import { useId, useState } from 'react'
import { CubeSideBarNavRow } from './CubeSideBarNavRow'
import { groupPages, groupRegion } from './cubeSideBarNavStyles'
import type { CubeSideBarNavGroupProps } from './cubeSideBarNavTypes'

/**
 * An area that opens in place to show its pages. Put `CubeSideBarNav.SubOption`
 * and `CubeSideBarNav.Flyout` in it.
 */
export const CubeSideBarNavGroup = (props: CubeSideBarNavGroupProps) => {
  const {
    label,
    Icon,
    isCurrent = false,
    isExpanded: isExpandedProp,
    defaultExpanded = false,
    onExpandedChange,
    children,
    'data-key': dataKey,
  } = props

  const regionId = useId()
  const [isExpandedState, setIsExpandedState] = useState(defaultExpanded)

  const isExpanded = isExpandedProp ?? isExpandedState

  const toggle = () => {
    const next = !isExpanded
    if (isExpandedProp === undefined) setIsExpandedState(next)
    onExpandedChange?.(next)
  }

  return (
    <>
      <CubeSideBarNavRow
        variant="top"
        Icon={Icon}
        label={label}
        isCurrent={isCurrent}
        isExpanded={isExpanded}
        aria-controls={regionId}
        onClick={toggle}
        data-key={dataKey}
      />
      {/* Closed, not unmounted: closing keeps the pages' own state. A closed
          group is `inert` and `aria-hidden`, so its pages cannot be reached
          with Tab or read, as with `hidden`; they stay in the page so the
          region can shrink around them. */}
      <div
        id={regionId}
        className={groupRegion({ isExpanded })}
        aria-hidden={isExpanded ? undefined : true}
        inert={!isExpanded}
      >
        <div className={groupPages()}>{children}</div>
      </div>
    </>
  )
}
