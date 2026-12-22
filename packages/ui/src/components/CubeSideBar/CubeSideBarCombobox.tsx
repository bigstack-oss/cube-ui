import { useMemo } from 'react'
import { useCubeUiTranslation } from '@i18n/useCubeUiTranslation'
import { CubeSideNavContext } from '../CubeSideNav/cubeSideNavContext'
import { CubeSideNavOption } from '../CubeSideNav/CubeSideNavOption'
import { CubeSideNavSection } from '../CubeSideNav/CubeSideNavSection'
import { nav } from '../CubeSideNav/cubeSideNavStyles'
import type { CubeSideBarProps } from './cubeSideBarTypes'

type CubeSideBarComboboxProps = Pick<CubeSideBarProps, 'options'> & {
  testId?: string
}

/**
 * The options of the bar are the rows of a light `CubeSideNav`, so a bar and a
 * nav share one row (a button, with a focus ring) and one set of colors.
 *
 * The `<nav>` takes no test ID of its own: the bar's root has the ID, and the
 * rows keep `<bar ID>-option`, so the context carries the bar's ID.
 */
export const CubeSideBarCombobox = (props: CubeSideBarComboboxProps) => {
  const { options, testId } = props

  const { t } = useCubeUiTranslation()

  const context = useMemo(() => ({ tone: 'light' as const, testId }), [testId])

  return (
    <CubeSideNavContext.Provider value={context}>
      <nav
        aria-label={t('component.sideBar.navigation')}
        className={nav({ tone: 'light' })}
      >
        <CubeSideNavSection>
          {options.map((option) => (
            <CubeSideNavOption
              key={option.label}
              label={option.label}
              Icon={option.Icon}
              isCurrent={option.isSelected}
              notificationCount={option.notificationCount}
              onClick={option.onClick}
              data-key={option['data-key']}
            />
          ))}
        </CubeSideNavSection>
      </nav>
    </CubeSideNavContext.Provider>
  )
}
