import { menuTitle } from './cubeOverflowMenuStyles'
import type { CubeOverflowMenuTitleProps } from './cubeOverflowMenuTypes'

/**
 * A title on its own. To name the items under it for screen readers, use
 * `CubeOverflowMenu.Group` instead.
 */
export const CubeOverflowMenuTitle = (props: CubeOverflowMenuTitleProps) => {
  const { children } = props

  return <div className={menuTitle()}>{children}</div>
}
