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
import { CubeSideBarNav } from '@components/CubeSideBarNav/CubeSideBarNav'
import type { CubeSideBarNavTone } from '@components/CubeSideBarNav/cubeSideBarNavTypes'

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
      triggerElement={<CubeSideBarNav.Picker label={project} isCurrent />}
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
  <CubeSideBarNav.Group
    label="AI Services"
    Icon={MonochromeIntegration}
    isCurrent
    defaultExpanded
  >
    <CubeSideBarNav.SubOption label="AI Overview" href="#ai-overview" />
    <CubeSideBarNav.Flyout
      label="Model & Catalog"
      isCurrent
      notificationCount={2}
    >
      <CubeSideBarNav.FlyoutItem label="Model Inbox" isCurrent />
      <CubeSideBarNav.FlyoutItem label="Offering" />
      <CubeSideBarNav.FlyoutItem label="Hugging Face" />
      <CubeSideBarNav.FlyoutItem label="Admission Settings" />
    </CubeSideBarNav.Flyout>
    <CubeSideBarNav.Flyout label="Serving">
      <CubeSideBarNav.FlyoutItem label="Endpoints" />
      <CubeSideBarNav.FlyoutItem label="Autoscaling" />
    </CubeSideBarNav.Flyout>
    <CubeSideBarNav.SubOption label="Agents" href="#agents" />
  </CubeSideBarNav.Group>
)

const longGroupPages = [
  'Overview',
  'Instances',
  'Volumes',
  'Images',
  'Networks',
  'Routers',
  'Floating IPs',
  'Security Groups',
  'Key Pairs',
  'Snapshots',
  'Backups',
  'Quotas',
]

/**
 * A group with twelve pages, closed. Click its header: the pages below it move
 * with it, and the chevron turns.
 */
export const LongGroup = () => (
  <CubeSideBarNav.Group label="Compute" Icon={MonochromeIntegration}>
    {longGroupPages.map((page) => (
      <CubeSideBarNav.SubOption key={page} label={page} href={`#${page}`} />
    ))}
  </CubeSideBarNav.Group>
)

/**
 * The navigation of a whole sidebar, as the design draws it: the pickers, the
 * areas in two sections, and a group.
 */
export const SideBarNavExample = ({ tone }: { tone: CubeSideBarNavTone }) => (
  <div className="w-[200px]">
    <CubeSideBarNav aria-label={`Main, ${tone}`} tone={tone}>
      <CubeSideBarNav.Section>
        <ProjectPicker />
      </CubeSideBarNav.Section>
      <CubeSideBarNav.Section>
        <CubeSideBarNav.Option
          Icon={MonochromeHome01}
          label="Summary"
          href="#summary"
        />
        <CubeSideBarNav.Option
          Icon={MonochromeNode}
          label="Nodes"
          href="#nodes"
          notificationCount={3}
        />
        <CubeSideBarNav.Option
          Icon={MonochromeEvent}
          label="Alerts"
          href="#alerts"
        />
      </CubeSideBarNav.Section>
      <CubeSideBarNav.Section>
        <CubeSideBarNav.Option
          Icon={MonochromeMaintenance}
          label="Maintenance"
          href="#maintenance"
        />
        <AiServicesGroup />
        <CubeSideBarNav.Option
          Icon={MonochromeSettings}
          label="Settings"
          href="#settings"
        />
      </CubeSideBarNav.Section>
    </CubeSideBarNav>
  </div>
)
