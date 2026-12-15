import { MonochromeLogout } from '@icons'
import { CubeOverflowMenu } from '@components/CubeOverflowMenu/CubeOverflowMenu'
import { OverflowMenuTrigger } from './OverflowMenuTrigger'

// Clicking an item only closes the menu in the Gallery.
const onItemClick = () => {}

/**
 * Actions, one with an action icon.
 */
export const UserOverflowMenu = () => {
  return (
    <CubeOverflowMenu
      triggerElement={<OverflowMenuTrigger aria-label="User" />}
    >
      <CubeOverflowMenu.Item title="Admin" subText="admin@example.com" />
      <CubeOverflowMenu.Divider />
      <CubeOverflowMenu.Item title="User Settings" onClick={onItemClick} />
      <CubeOverflowMenu.Item
        title="Sign Out"
        trailing={<MonochromeLogout className="icon-md" />}
        onClick={onItemClick}
      />
    </CubeOverflowMenu>
  )
}
