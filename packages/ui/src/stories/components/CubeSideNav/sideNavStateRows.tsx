import type { ReactNode } from 'react'
import { noop } from 'lodash'
import { MonochromeHome01, MonochromeIntegration, MonochromeNode } from '@icons'
import { CubeSideNav } from '@components/CubeSideNav/CubeSideNav'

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
      <CubeSideNav.Option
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
      <CubeSideNav.Option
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
      <CubeSideNav.Group
        label="AI Services"
        Icon={MonochromeIntegration}
        isCurrent={isCurrent}
      />
    ),
  },
  {
    title: 'Group, open',
    render: ({ isCurrent }) => (
      <CubeSideNav.Group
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
      <CubeSideNav.SubOption
        label="AI Overview"
        isCurrent={isCurrent}
        onClick={noop}
      />
    ),
  },
  {
    title: 'Flyout, with a count',
    render: ({ isCurrent }) => (
      <CubeSideNav.Flyout
        label="Model & Catalog"
        notificationCount={2}
        isCurrent={isCurrent}
      >
        <CubeSideNav.FlyoutItem label="Model Inbox" isCurrent />
        <CubeSideNav.FlyoutItem label="Offering" />
      </CubeSideNav.Flyout>
    ),
  },
  {
    title: 'Picker',
    render: ({ isCurrent }) => (
      <CubeSideNav.Picker label="Project 1" isCurrent={isCurrent} />
    ),
  },
]
