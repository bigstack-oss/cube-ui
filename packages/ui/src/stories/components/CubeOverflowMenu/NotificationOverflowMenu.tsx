import { MonochromeArrowRight, MonochromeWarningAltFilled } from '@icons'
import { CubeOverflowMenu } from '@components/CubeOverflowMenu/CubeOverflowMenu'
import { OverflowMenuTrigger } from './OverflowMenuTrigger'

// Clicking an item only closes the menu in the Gallery.
const onItemClick = () => {}

// More events than fit, so the list scrolls under the pinned footer.
const events = Array.from({ length: 10 }, (_, index) => ({
  id: `event-${index + 1}`,
  title: 'admin failed to update the resource usage',
  subText: `${(index + 1) * 3} minutes ago`,
}))

export const NotificationOverflowMenu = () => {
  return (
    <CubeOverflowMenu
      triggerElement={<OverflowMenuTrigger aria-label="Notifications" />}
      footer={
        <CubeOverflowMenu.Item
          title="See all events"
          trailing={<MonochromeArrowRight className="icon-md" />}
          onClick={onItemClick}
        />
      }
    >
      <CubeOverflowMenu.Group title="Recent Events">
        {events.map((event) => (
          <CubeOverflowMenu.Item
            key={event.id}
            title={event.title}
            subText={event.subText}
            leading={
              <MonochromeWarningAltFilled className="icon-md text-status-warning" />
            }
            onClick={onItemClick}
          />
        ))}
      </CubeOverflowMenu.Group>
    </CubeOverflowMenu>
  )
}
