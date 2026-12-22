import { useId, useState } from 'react'
import { CubeSideBarNavRow } from './CubeSideBarNavRow'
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
      {/* Hidden, not unmounted: closing keeps the pages' own state. */}
      <div id={regionId} hidden={!isExpanded}>
        {children}
      </div>
    </>
  )
}
