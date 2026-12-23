import type { ComponentType, ReactNode } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Controls,
  Description,
  Primary,
  Subheading,
  Title,
} from '@storybook/addon-docs/blocks'
import { MonochromeHome01 } from '@icons'
import { CaptionText } from '@internals/components/CaptionText'
import { SubHeading } from '@internals/components/SubHeading'
import { StoryLayout } from '@internals/components/StoryLayout/StoryLayout'
import { PlaygroundLayout } from '@internals/components/StoryLayout/PlaygroundLayout'
import { formatUnionType } from '@internals/utils/formatType'
import type { SvgComponent } from '@components/CubeIcon/cubeIconTypes'
import { CubeSideBarNav } from '@components/CubeSideBarNav/CubeSideBarNav'
import {
  cubeSideBarNavTones,
  type CubeSideBarNavProps,
} from '@components/CubeSideBarNav/cubeSideBarNavTypes'
import {
  AiServicesGroup,
  LongGroup,
  ProjectPicker,
  SideBarNavExample,
} from './SideBarNavExamples'
import { stateRows } from './sideBarNavStateRows'

const rootArgs = ['aria-label', 'tone', 'children']
const rowArgs = [
  'label',
  'Icon',
  'isCurrent',
  'notificationCount',
  'href',
  'onClick',
]
const groupArgs = ['isExpanded', 'defaultExpanded', 'onExpandedChange']

const CubeSideBarNavDocs = () => (
  <>
    <Title />
    <Description />
    <Primary />
    <Subheading>CubeSideBarNav</Subheading>
    <Controls include={rootArgs} />
    <Subheading>
      CubeSideBarNav.Option, .SubOption, .Picker, .Flyout and .FlyoutItem
    </Subheading>
    <Controls include={rowArgs} />
    <Subheading>CubeSideBarNav.Group</Subheading>
    <Controls include={groupArgs} />
  </>
)

// Args follow the compound hierarchy: `CubeSideBarNav`'s props, then the props
// the rows share, then `CubeSideBarNav.Group`'s. `Icon` is for `Option` and
// `Group`; the other parts take the rest.
type CubeSideBarNavStoryArgs = CubeSideBarNavProps & {
  label: string
  Icon?: SvgComponent
  isCurrent?: boolean
  notificationCount?: number
  href?: string
  onClick?: () => void
  isExpanded?: boolean
  defaultExpanded?: boolean
  onExpandedChange?: (isExpanded: boolean) => void
}

const meta: Meta<CubeSideBarNavStoryArgs> = {
  title: 'Molecules/Side Bar Nav',
  component: CubeSideBarNav as ComponentType<CubeSideBarNavStoryArgs>,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component:
          'The navigation inside a sidebar, as the CMP Design System 2026 draws it. Put `CubeSideBarNav.Section` blocks in it, split by a line, and in them: `CubeSideBarNav.Option` (an area, with its icon), `CubeSideBarNav.Group` (an area that opens in place to show `CubeSideBarNav.SubOption` pages and `CubeSideBarNav.Flyout` rows), and `CubeSideBarNav.Picker`. The sidebar around it (logo, time, links) is yours. It is 200px wide in the design; the navigation fills the width it is given.\n\n**Links:** a row with an `href` is a link, so it opens in a new tab with a modified click. With an `onClick` as well, a plain click calls it instead of following the link, so a router can navigate.\n\n**Flyout:** `CubeSideBarNav.Flyout` is a row that opens a short list of pages beside it, 8px away. The list opens while the pointer is over the row or the list, and on a click or Enter, which keeps it open until Esc, a press elsewhere, or a second click. Opened with the keyboard, focus moves to its first item.\n\n**Picker:** `CubeSideBarNav.Picker` is the row whose label is what is chosen now. Use it as the `triggerElement` of a `CubeOverflowMenu` with `placement="right-top"`; the menu brings the list, the check marks and the keyboard handling.\n\n**Tones:** `tone="dark"` is for the dark grey sidebar, `tone="light"` (the default) for white.\n\n**Test IDs:** `data-testid` goes on the `<nav>`; its parts get `<test-id>-option` (every row, with `data-key`: the label, unless it passes one), `-menu` (a flyout list) and `-item` (a flyout item, with `data-key`). See Overview / Test IDs.',
      },
      page: CubeSideBarNavDocs,
    },
  },
  argTypes: {
    'aria-label': {
      description:
        'Names the navigation for screen readers, for example "Main".',
      table: { type: { summary: 'string' } },
      control: 'text',
    },
    tone: {
      description:
        '`dark` for a sidebar on the dark grey, `light` for one on white.',
      table: { type: { summary: formatUnionType(cubeSideBarNavTones) } },
      defaultValue: { summary: 'light' },
      control: 'select',
      options: cubeSideBarNavTones,
    },
    children: {
      description: '`CubeSideBarNav.Section` blocks, or rows directly.',
      table: { type: { summary: 'ReactNode' } },
      control: { disable: true },
    },
    label: {
      description: 'The row text. For a picker, what is chosen now.',
      table: { type: { summary: 'string' } },
      control: 'text',
    },
    Icon: {
      description:
        'The icon of an area, in `CubeSideBarNav.Option` and `CubeSideBarNav.Group`. The other rows take none.',
      table: { type: { summary: 'SvgComponent' } },
      control: { disable: true },
    },
    isCurrent: {
      description:
        'Where the user is: the row is in the primary color, and a link is marked `aria-current="page"`. For a group or a flyout, the user is in one of its pages.',
      table: { type: { summary: 'boolean' } },
      defaultValue: { summary: 'false' },
      control: 'boolean',
    },
    notificationCount: {
      description:
        'Shown as a badge when not 0; above 999 it shows "999+". Use a non-negative integer. Not for a picker.',
      table: { type: { summary: 'number' } },
      defaultValue: { summary: '0' },
      control: 'number',
    },
    href: {
      description:
        'Makes the row a link. With an `onClick`, a plain click calls it instead of following the link; a click with Ctrl, Cmd, Shift or Alt, or with the middle button, follows it as the browser does. Not for a picker or a group.',
      table: { type: { summary: 'string' } },
      control: 'text',
    },
    onClick: {
      description: 'Called when the row is clicked.',
      table: { type: { summary: '(event: MouseEvent) => void' } },
      control: { disable: true },
    },
    isExpanded: {
      description:
        'Controls whether the group is open. Pass it with `onExpandedChange`.',
      table: { type: { summary: 'boolean' } },
      control: 'boolean',
    },
    defaultExpanded: {
      description:
        'Whether the group starts open, when `isExpanded` is not set.',
      table: { type: { summary: 'boolean' } },
      defaultValue: { summary: 'false' },
      control: 'boolean',
    },
    onExpandedChange: {
      description:
        'Called with the new state when the group header is clicked.',
      table: { type: { summary: '(isExpanded: boolean) => void' } },
      control: { disable: true },
    },
  },
}

export default meta

type Story = StoryObj<CubeSideBarNavStoryArgs>

export const Playground: Story = {
  tags: ['!dev'],
  decorators: [
    (Story) => (
      <PlaygroundLayout>
        <Story />
      </PlaygroundLayout>
    ),
  ],
  args: {
    'aria-label': 'Main',
    tone: 'dark',
    label: 'Summary',
    isCurrent: true,
    notificationCount: 2,
    href: '',
    defaultExpanded: true,
  },
  // The row args apply to the first option; the rest is static context.
  render: function Render(args) {
    return (
      <div className="w-[200px]">
        <CubeSideBarNav aria-label={args['aria-label']} tone={args.tone}>
          <CubeSideBarNav.Section>
            <ProjectPicker />
          </CubeSideBarNav.Section>
          <CubeSideBarNav.Section>
            <CubeSideBarNav.Option
              Icon={MonochromeHome01}
              label={args.label}
              isCurrent={args.isCurrent}
              notificationCount={args.notificationCount}
              href={args.href || undefined}
              onClick={args.onClick}
            />
            <CubeSideBarNav.Group
              label="AI Services"
              Icon={MonochromeHome01}
              isExpanded={args.isExpanded}
              defaultExpanded={args.defaultExpanded}
              onExpandedChange={args.onExpandedChange}
            >
              <CubeSideBarNav.SubOption label="AI Overview" />
              <CubeSideBarNav.Flyout label="Model & Catalog">
                <CubeSideBarNav.FlyoutItem label="Model Inbox" />
                <CubeSideBarNav.FlyoutItem label="Offering" />
              </CubeSideBarNav.Flyout>
            </CubeSideBarNav.Group>
          </CubeSideBarNav.Section>
        </CubeSideBarNav>
      </div>
    )
  },
}

export const Gallery: Story = {
  tags: ['!autodocs'],
  parameters: {
    actions: { disable: true },
    controls: { disable: true },
    interactions: { disable: true },
    options: {
      rightPanelWidth: 0,
      bottomPanelHeight: 0,
    },
  },
  render: () => {
    return (
      <StoryLayout title="Side Bar Nav">
        <StoryLayout.Section title="Tones">
          <div className="flex gap-x-12">
            {cubeSideBarNavTones.map((tone) => (
              <div key={tone} className="flex flex-col gap-y-3">
                <SubHeading>{tone}</SubHeading>
                <SideBarNavExample tone={tone} />
              </div>
            ))}
          </div>
        </StoryLayout.Section>
        <StoryLayout.Section title="States">
          <div className="grid grid-cols-[200px_200px_200px] items-center gap-x-12 gap-y-4">
            <span />
            <SubHeading>Default</SubHeading>
            <SubHeading>Current</SubHeading>
            {stateRows.map(({ title, render }) => (
              <StateRows key={title} title={title}>
                {render}
              </StateRows>
            ))}
          </div>
          <CaptionText className="mt-6">
            Hover: a dark row turns grey, a light row turns light blue.
          </CaptionText>
        </StoryLayout.Section>
        <StoryLayout.Section title="Layouts">
          <div className="flex gap-x-12">
            <div className="flex flex-col gap-y-3">
              <SubHeading>Group with flyouts</SubHeading>
              <div className="w-[200px] bg-functional-text">
                <CubeSideBarNav aria-label="Group" tone="dark">
                  <CubeSideBarNav.Section>
                    <AiServicesGroup />
                  </CubeSideBarNav.Section>
                </CubeSideBarNav>
              </div>
            </div>
            <div className="flex flex-col gap-y-3">
              <SubHeading>Long group, closed</SubHeading>
              <div className="w-[200px]">
                <CubeSideBarNav aria-label="Long group">
                  <CubeSideBarNav.Section>
                    <LongGroup />
                    <CubeSideBarNav.Option
                      Icon={MonochromeHome01}
                      label="Settings"
                    />
                  </CubeSideBarNav.Section>
                </CubeSideBarNav>
              </div>
            </div>
            <div className="flex flex-col gap-y-3">
              <SubHeading>Picker</SubHeading>
              <div className="w-[200px]">
                <CubeSideBarNav aria-label="Picker" tone="dark">
                  <CubeSideBarNav.Section>
                    <ProjectPicker />
                  </CubeSideBarNav.Section>
                </CubeSideBarNav>
              </div>
            </div>
          </div>
        </StoryLayout.Section>
      </StoryLayout>
    )
  },
}

const StateRows = (props: {
  title: string
  children: (state: { isCurrent: boolean }) => ReactNode
}) => {
  const { title, children } = props

  return (
    <>
      <SubHeading>{title}</SubHeading>
      {([false, true] as const).map((isCurrent) => (
        <div key={String(isCurrent)} className="flex">
          <CubeSideBarNav
            aria-label={`${title}, ${isCurrent ? 'current' : 'default'}`}
            tone="dark"
          >
            {children({ isCurrent })}
          </CubeSideBarNav>
        </div>
      ))}
    </>
  )
}
