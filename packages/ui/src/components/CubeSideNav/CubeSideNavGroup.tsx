import { useId, useState } from 'react'
import { CubeSideNavRow } from './CubeSideNavRow'
import type { CubeSideNavGroupProps } from './cubeSideNavTypes'

/**
 * An area that opens in place to show its pages. Put `CubeSideNav.SubOption`
 * and `CubeSideNav.Flyout` in it.
 */
export const CubeSideNavGroup = (props: CubeSideNavGroupProps) => {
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
      <CubeSideNavRow
        variant="top"
        Icon={Icon}
        label={label}
        isCurrent={isCurrent}
        isExpanded={isExpanded}
        aria-controls={regionId}
        onClick={toggle}
        data-key={dataKey}
      />
      {/* Hidden, not unmounted: closing keeps the pages' own state. */}
      <div id={regionId} hidden={!isExpanded}>
        {children}
      </div>
    </>
  )
}
