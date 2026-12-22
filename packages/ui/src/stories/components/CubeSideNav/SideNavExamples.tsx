import { useState } from 'react'
import {
  MonochromeEvent,
  MonochromeHome01,
  MonochromeIntegration,
  MonochromeMaintenance,
  MonochromeNode,
  MonochromeSettings,
} from '@icons'
import { CubeOverflowMenu } from '@components/CubeOverflowMenu/CubeOverflowMenu'
import { CubeSideNav } from '@components/CubeSideNav/CubeSideNav'
import type { CubeSideNavTone } from '@components/CubeSideNav/cubeSideNavTypes'

const projectGroups = [
  { title: 'Admin', projects: ['Project 1', 'Project 2'] },
  { title: 'Member', projects: ['Project 3', 'Project 4'] },
]

/**
 * The row that opens the list of projects, beside the sidebar. It is the
 * trigger of a `CubeOverflowMenu` that opens to the right.
 */
export const ProjectPicker = () => {
  const [project, setProject] = useState('Project 1')

  return (
    <CubeOverflowMenu
      triggerElement={<CubeSideNav.Picker label={project} isCurrent />}
      placement="right-top"
    >
      {projectGroups.map((group, index) => (
        <div key={group.title}>
          {index > 0 && <CubeOverflowMenu.Divider />}
          <CubeOverflowMenu.Group title={group.title}>
            {group.projects.map((value) => (
              <CubeOverflowMenu.Item
                key={value}
                title={value}
                isSelected={project === value}
                leading={
                  <CubeOverflowMenu.CheckMark checked={project === value} />
                }
                onClick={() => setProject(value)}
              />
            ))}
          </CubeOverflowMenu.Group>
        </div>
      ))}
    </CubeOverflowMenu>
  )
}

/**
 * A group that is open, with the page the user is on and the lists that open
 * beside their rows.
 */
export const AiServicesGroup = () => (
  <CubeSideNav.Group
    label="AI Services"
    Icon={MonochromeIntegration}
    isCurrent
    defaultExpanded
  >
    <CubeSideNav.SubOption label="AI Overview" href="#ai-overview" />
    <CubeSideNav.Flyout label="Model & Catalog" isCurrent notificationCount={2}>
      <CubeSideNav.FlyoutItem label="Model Inbox" isCurrent />
      <CubeSideNav.FlyoutItem label="Offering" />
      <CubeSideNav.FlyoutItem label="Hugging Face" />
      <CubeSideNav.FlyoutItem label="Admission Settings" />
    </CubeSideNav.Flyout>
    <CubeSideNav.Flyout label="Serving">
      <CubeSideNav.FlyoutItem label="Endpoints" />
      <CubeSideNav.FlyoutItem label="Autoscaling" />
    </CubeSideNav.Flyout>
    <CubeSideNav.SubOption label="Agents" href="#agents" />
  </CubeSideNav.Group>
)

/**
 * The navigation of a whole sidebar, as the design draws it: the pickers, the
 * areas in two sections, and a group.
 */
export const SideNavExample = ({ tone }: { tone: CubeSideNavTone }) => (
  <div className="w-[200px]">
    <CubeSideNav aria-label={`Main, ${tone}`} tone={tone}>
      <CubeSideNav.Section>
        <ProjectPicker />
      </CubeSideNav.Section>
      <CubeSideNav.Section>
        <CubeSideNav.Option
          Icon={MonochromeHome01}
          label="Summary"
          href="#summary"
        />
        <CubeSideNav.Option
          Icon={MonochromeNode}
          label="Nodes"
          href="#nodes"
          notificationCount={3}
        />
        <CubeSideNav.Option
          Icon={MonochromeEvent}
          label="Alerts"
          href="#alerts"
        />
      </CubeSideNav.Section>
      <CubeSideNav.Section>
        <CubeSideNav.Option
          Icon={MonochromeMaintenance}
          label="Maintenance"
          href="#maintenance"
        />
        <AiServicesGroup />
        <CubeSideNav.Option
          Icon={MonochromeSettings}
          label="Settings"
          href="#settings"
        />
      </CubeSideNav.Section>
    </CubeSideNav>
  </div>
)
