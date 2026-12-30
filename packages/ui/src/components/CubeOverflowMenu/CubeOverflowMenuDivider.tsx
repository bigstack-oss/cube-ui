import { useContext } from 'react'
import { twMerge } from 'tailwind-merge'
import { CubeOverflowMenuContext } from './cubeOverflowMenuContext'

export const CubeOverflowMenuDivider = () => {
  const { scrollGroups } = useContext(CubeOverflowMenuContext)

  return (
    <div
      role="separator"
      // Scrolling areas have their own padding, so the line sits between them.
      className={twMerge(
        'h-px bg-functional-border-divider',
        scrollGroups ? 'shrink-0' : 'my-2',
      )}
    />
  )
}
