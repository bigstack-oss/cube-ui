import { useMemo } from 'react'
import { CubeSideNavContext } from './cubeSideNavContext'
import { nav } from './cubeSideNavStyles'
import type { CubeSideNavProps } from './cubeSideNavTypes'
import { CubeSideNavFlyout } from './CubeSideNavFlyout'
import { CubeSideNavFlyoutItem } from './CubeSideNavFlyoutItem'
import { CubeSideNavGroup } from './CubeSideNavGroup'
import {
  CubeSideNavOption,
  CubeSideNavPicker,
  CubeSideNavSubOption,
} from './CubeSideNavOption'
import { CubeSideNavSection } from './CubeSideNavSection'

export const CubeSideNav = (props: CubeSideNavProps) => {
  const {
    tone = 'light',
    children,
    'aria-label': ariaLabel,
    'data-testid': testId,
  } = props

  const context = useMemo(() => ({ tone, testId }), [tone, testId])

  return (
    <CubeSideNavContext.Provider value={context}>
      <nav
        aria-label={ariaLabel}
        className={nav({ tone })}
        data-testid={testId || undefined}
        data-tone={tone}
      >
        {children}
      </nav>
    </CubeSideNavContext.Provider>
  )
}

CubeSideNav.Section = CubeSideNavSection
CubeSideNav.Option = CubeSideNavOption
CubeSideNav.Group = CubeSideNavGroup
CubeSideNav.SubOption = CubeSideNavSubOption
CubeSideNav.Flyout = CubeSideNavFlyout
CubeSideNav.FlyoutItem = CubeSideNavFlyoutItem
CubeSideNav.Picker = CubeSideNavPicker
