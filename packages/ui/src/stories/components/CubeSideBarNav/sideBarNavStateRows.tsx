import type { ReactNode } from 'react'
import { noop } from 'lodash'
import { MonochromeHome01, MonochromeIntegration, MonochromeNode } from '@icons'
import { CubeSideBarNav } from '@components/CubeSideBarNav/CubeSideBarNav'

/**
 * One row of each kind, in both states, for the States section.
 */
export const stateRows: {
  title: string
  render: (props: { isCurrent: boolean }) => ReactNode
}[] = [
  {
    title: 'Option',
    render: ({ isCurrent }) => (
      <CubeSideBarNav.Option
        Icon={MonochromeHome01}
        label="Summary"
        isCurrent={isCurrent}
        onClick={noop}
      />
    ),
  },
  {
    title: 'Option, with a count',
    render: ({ isCurrent }) => (
      <CubeSideBarNav.Option
        Icon={MonochromeNode}
        label="Nodes"
        notificationCount={1000}
        isCurrent={isCurrent}
        onClick={noop}
      />
    ),
  },
  {
    title: 'Group, closed',
    render: ({ isCurrent }) => (
      <CubeSideBarNav.Group
        label="AI Services"
        Icon={MonochromeIntegration}
        isCurrent={isCurrent}
      />
    ),
  },
  {
    title: 'Group, open',
    render: ({ isCurrent }) => (
      <CubeSideBarNav.Group
        label="AI Services"
        Icon={MonochromeIntegration}
        isCurrent={isCurrent}
        defaultExpanded
      />
    ),
  },
  {
    title: 'Sub option',
    render: ({ isCurrent }) => (
      <CubeSideBarNav.SubOption
        label="AI Overview"
        isCurrent={isCurrent}
        onClick={noop}
      />
    ),
  },
  {
    title: 'Flyout, with a count',
    render: ({ isCurrent }) => (
      <CubeSideBarNav.Flyout
        label="Model & Catalog"
        notificationCount={2}
        isCurrent={isCurrent}
      >
        <CubeSideBarNav.FlyoutItem label="Model Inbox" isCurrent />
        <CubeSideBarNav.FlyoutItem label="Offering" />
      </CubeSideBarNav.Flyout>
    ),
  },
  {
    title: 'Picker',
    render: ({ isCurrent }) => (
      <CubeSideBarNav.Picker label="Project 1" isCurrent={isCurrent} />
    ),
  },
]
