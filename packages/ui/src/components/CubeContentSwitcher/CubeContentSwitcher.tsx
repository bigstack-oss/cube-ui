import { twMerge } from 'tailwind-merge'
import { CubeContentSwitcherContext } from './cubeContentSwitcherContext'
import { CubeContentSwitcherItem } from './CubeContentSwitcherItem'
import { CubeContentSwitcherSkeleton } from './CubeContentSwitcherSkeleton'
import type { CubeContentSwitcherProps } from './cubeContentSwitcherTypes'

export const CubeContentSwitcher = (props: CubeContentSwitcherProps) => {
  const {
    className: classNameProp,
    children,
    variant = 'default',
    'data-testid': testIdProp,
  } = props

  const testId = testIdProp || undefined

  // Check the defaulted `variant`: a caller may leave it out.
  const getSize = () => {
    if (variant !== 'default') {
      return undefined
    }
    return ('size' in props ? props.size : undefined) ?? 'md'
  }

  const size = getSize()

  const className = twMerge('flex w-fit', classNameProp)

  return (
    <CubeContentSwitcherContext.Provider value={{ variant, size, testId }}>
      <div className={className} data-testid={testId}>
        {children}
      </div>
    </CubeContentSwitcherContext.Provider>
  )
}

CubeContentSwitcher.Item = CubeContentSwitcherItem
CubeContentSwitcher.Skeleton = CubeContentSwitcherSkeleton
