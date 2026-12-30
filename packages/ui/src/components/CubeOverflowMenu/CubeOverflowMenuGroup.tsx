import { useContext, useId } from 'react'
import { CubeOverflowMenuContext } from './cubeOverflowMenuContext'
import { menuScrollArea, menuTitle } from './cubeOverflowMenuStyles'
import type { CubeOverflowMenuGroupProps } from './cubeOverflowMenuTypes'

/**
 * Items under a title that also names them for screen readers.
 */
export const CubeOverflowMenuGroup = (props: CubeOverflowMenuGroupProps) => {
  const { title, children } = props

  const titleId = useId()
  const { scrollGroups } = useContext(CubeOverflowMenuContext)

  return (
    <div
      role="group"
      aria-labelledby={titleId}
      className={scrollGroups ? menuScrollArea() : undefined}
    >
      <div id={titleId} className={menuTitle()}>
        {title}
      </div>
      {children}
    </div>
  )
}
