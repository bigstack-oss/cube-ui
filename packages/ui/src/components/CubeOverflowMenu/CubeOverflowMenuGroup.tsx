import { useId } from 'react'
import { menuTitle } from './cubeOverflowMenuStyles'
import type { CubeOverflowMenuGroupProps } from './cubeOverflowMenuTypes'

/**
 * Items under a title that also names them for screen readers.
 */
export const CubeOverflowMenuGroup = (props: CubeOverflowMenuGroupProps) => {
  const { title, children } = props

  const titleId = useId()

  return (
    <div role="group" aria-labelledby={titleId}>
      <div id={titleId} className={menuTitle()}>
        {title}
      </div>
      {children}
    </div>
  )
}
