import { useMemo } from 'react'
import { CubeSideBarNavContext } from './cubeSideBarNavContext'
import { nav } from './cubeSideBarNavStyles'
import type { CubeSideBarNavProps } from './cubeSideBarNavTypes'
import { CubeSideBarNavFlyout } from './CubeSideBarNavFlyout'
import { CubeSideBarNavFlyoutItem } from './CubeSideBarNavFlyoutItem'
import { CubeSideBarNavGroup } from './CubeSideBarNavGroup'
import {
  CubeSideBarNavOption,
  CubeSideBarNavPicker,
  CubeSideBarNavSubOption,
} from './CubeSideBarNavOption'
import { CubeSideBarNavSection } from './CubeSideBarNavSection'

export const CubeSideBarNav = (props: CubeSideBarNavProps) => {
  const {
    tone = 'light',
    children,
    'aria-label': ariaLabel,
    'data-testid': testId,
  } = props

  const context = useMemo(() => ({ tone, testId }), [tone, testId])

  return (
    <CubeSideBarNavContext.Provider value={context}>
      <nav
        aria-label={ariaLabel}
        className={nav({ tone })}
        data-testid={testId || undefined}
        data-tone={tone}
      >
        {children}
      </nav>
    </CubeSideBarNavContext.Provider>
  )
}

CubeSideBarNav.Section = CubeSideBarNavSection
CubeSideBarNav.Option = CubeSideBarNavOption
CubeSideBarNav.Group = CubeSideBarNavGroup
CubeSideBarNav.SubOption = CubeSideBarNavSubOption
CubeSideBarNav.Flyout = CubeSideBarNavFlyout
CubeSideBarNav.FlyoutItem = CubeSideBarNavFlyoutItem
CubeSideBarNav.Picker = CubeSideBarNavPicker
