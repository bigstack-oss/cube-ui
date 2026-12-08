import type { ComponentType, ReactNode } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { twMerge } from 'tailwind-merge'
import { useState } from 'storybook/preview-api'
import {
  Controls,
  Description,
  Primary,
  Subheading,
  Title,
} from '@storybook/addon-docs/blocks'
import {
  MonochromeArrowRight,
  MonochromePower,
  MonochromeWarningAltFilled,
} from '@icons'
import { CaptionText } from '@internals/components/CaptionText'
import { SubHeading } from '@internals/components/SubHeading'
import { StoryLayout } from '@internals/components/StoryLayout/StoryLayout'
import { PlaygroundLayout } from '@internals/components/StoryLayout/PlaygroundLayout'
import { CubeOverflowMenu } from '@components/CubeOverflowMenu/CubeOverflowMenu'
import type {
  CubeOverflowMenuProps,
  CubeOverflowMenuSkeletonProps,
} from '@components/CubeOverflowMenu/cubeOverflowMenuTypes'
import { CubeToggle } from '@components/CubeToggle/CubeToggle'
import { CloudProviderOverflowMenu } from './CloudProviderOverflowMenu'
import { NotificationOverflowMenu } from './NotificationOverflowMenu'
import { OverflowMenuFrame } from './OverflowMenuFrame'
import { OverflowMenuItemRow } from './OverflowMenuItemRow'
import {
  slotContentExamples,
  slotExamples,
  subTextExample,
} from './overflowMenuItemExamples'
import { OverflowMenuTrigger } from './OverflowMenuTrigger'
import { ProjectOverflowMenu } from './ProjectOverflowMenu'
import { SettingsOverflowMenu } from './SettingsOverflowMenu'
import { UserOverflowMenu } from './UserOverflowMenu'

const rootArgs = ['triggerElement', 'children', 'footer']
const itemArgs = [
  'title',
  'subText',
  'isSelected',
  'disabled',
  'onClick',
  'leading',
  'trailing',
]
const checkMarkArgs = ['checked']
const skeletonArgs = ['hasSubText', 'hasLeading', 'hasTrailing']

const CubeOverflowMenuDocs = () => {
  return (
    <>
      <Title />
      <Description />
      <Primary />
      <Subheading>CubeOverflowMenu</Subheading>
      <Controls include={rootArgs} />
      <Subheading>CubeOverflowMenu.Item</Subheading>
      <Controls include={itemArgs} />
      <Subheading>CubeOverflowMenu.CheckMark</Subheading>
      <Controls include={checkMarkArgs} />
      <Subheading>CubeOverflowMenu.Skeleton</Subheading>
      <Controls include={skeletonArgs} />
    </>
  )
}

const footerOptions = ['none', 'see all events'] as const
type FooterOption = (typeof footerOptions)[number]

const leadingOptions = ['none', 'check mark', 'warning icon'] as const
type LeadingOption = (typeof leadingOptions)[number]

const trailingOptions = [
  'none',
  'action icon',
  'toggle',
  'action icon & toggle',
] as const
type TrailingOption = (typeof trailingOptions)[number]

// Args follow the compound hierarchy: `CubeOverflowMenu`'s props, then
// `CubeOverflowMenu.Item`'s, `CubeOverflowMenu.CheckMark`'s and
// `CubeOverflowMenu.Skeleton`'s. `CubeOverflowMenu.Title`'s only prop is
// `children`, a name the root already owns, and `CubeOverflowMenu.Divider`
// has no props, so neither has a group. `footer`, `leading` and `trailing`
// take a ReactNode, so their controls pick a stand-in that `render` turns into
// an element.
type CubeOverflowMenuStoryArgs = {
  // CubeOverflowMenu
  triggerElement: CubeOverflowMenuProps['triggerElement']
  children: ReactNode
  footer?: FooterOption
  // CubeOverflowMenu.Item
  title: string
  subText?: string
  isSelected?: boolean
  disabled?: boolean
  onClick?: () => void
  leading?: LeadingOption
  trailing?: TrailingOption
  // CubeOverflowMenu.CheckMark
  checked: boolean
  // CubeOverflowMenu.Skeleton
  hasSubText?: boolean
  hasLeading?: boolean
  hasTrailing?: boolean
}

const meta: Meta<CubeOverflowMenuStoryArgs> = {
  title: 'Organisms/Overflow Menu',
  component: CubeOverflowMenu as ComponentType<CubeOverflowMenuStoryArgs>,
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    docs: {
      description: {
        component:
          'Overflow menus open a floating list of actions or options from a trigger element, grouped with titles and dividers. An item shows a title and optional subtext, with any content before (`leading`) and after (`trailing`) it: `CubeOverflowMenu.CheckMark`, an icon, a `CubeToggle` or anything else. Clicking an item with `onClick` runs it and closes the menu; an item without `onClick` keeps the menu open, so a toggle in it can be switched again. A `footer` stays pinned below the list, which scrolls once the menu is 442px tall. While items load, `CubeOverflowMenu.Skeleton` stands in for each one, next to real titles and dividers.\n\n**Test IDs:** `CubeOverflowMenu` renders no element of its own, so `data-testid` only names its parts: `<test-id>-trigger` (unless the trigger has its own test ID), `-menu` and `-item` (each with `data-key`, the item title unless it passes one). See Overview / Test IDs.',
      },
      page: CubeOverflowMenuDocs,
    },
  },
  argTypes: {
    triggerElement: {
      description:
        'The element that toggles the menu. It receives a `ref` and an `onClick`; its own `ref` and `onClick` still run.',
      table: { type: { summary: 'ReactElement' } },
      control: { disable: true },
    },
    children: {
      description:
        'The menu content: `CubeOverflowMenu.Item`, `CubeOverflowMenu.Title`, `CubeOverflowMenu.Divider` and `CubeOverflowMenu.Skeleton` elements. It scrolls once the menu is 442px tall.',
      table: { type: { summary: 'ReactNode' } },
      control: { disable: true },
    },
    footer: {
      description:
        'Content pinned below the scrolling list, after a divider, usually one `CubeOverflowMenu.Item` (for example, "See all events").',
      table: { type: { summary: 'ReactNode' } },
      control: 'select',
      options: footerOptions,
    },
    title: {
      description: 'The item text.',
      table: { type: { summary: 'string' } },
      control: 'text',
    },
    subText: {
      description: 'Secondary text below the title.',
      table: { type: { summary: 'string' } },
      control: 'text',
    },
    isSelected: {
      description:
        'Marks the item as selected, which renders its title in semibold.',
      table: { type: { summary: 'boolean' } },
      defaultValue: { summary: 'false' },
      control: 'boolean',
    },
    disabled: {
      description: 'Greys the item out and ignores clicks.',
      table: { type: { summary: 'boolean' } },
      defaultValue: { summary: 'false' },
      control: 'boolean',
    },
    onClick: {
      description:
        'Called when the item is clicked; the menu then closes. Without it, clicking the item keeps the menu open, so a control in it (such as a `CubeToggle`) can be used again.',
      table: { type: { summary: '() => void' } },
      control: { disable: true },
    },
    leading: {
      description:
        "Content before the title, such as `CubeOverflowMenu.CheckMark` or an icon. It inherits the item's text color, so an icon using `currentColor` greys out with a disabled item.",
      table: { type: { summary: 'ReactNode' } },
      control: 'select',
      options: leadingOptions,
    },
    trailing: {
      description:
        'Content after the title, such as an action icon or a `CubeToggle` (which needs its own `disabled` and `aria-label`). Several elements, in a fragment, sit in a row.',
      table: { type: { summary: 'ReactNode' } },
      control: 'select',
      options: trailingOptions,
    },
    checked: {
      description:
        'Shows the check mark. Unchecked, it stays invisible but keeps its space, so the titles line up.',
      table: { type: { summary: 'boolean' } },
      control: 'boolean',
    },
    hasSubText: {
      description: 'Adds a bar for the subtext.',
      table: { type: { summary: 'boolean' } },
      defaultValue: { summary: 'false' },
      control: 'boolean',
    },
    hasLeading: {
      description: 'Adds a square before the title, for `leading` content.',
      table: { type: { summary: 'boolean' } },
      defaultValue: { summary: 'false' },
      control: 'boolean',
    },
    hasTrailing: {
      description: 'Adds a square after the title, for `trailing` content.',
      table: { type: { summary: 'boolean' } },
      defaultValue: { summary: 'false' },
      control: 'boolean',
    },
  },
}

export default meta

type Story = StoryObj<CubeOverflowMenuStoryArgs>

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
    triggerElement: <OverflowMenuTrigger />,
    footer: 'see all events',
    title: 'Option Title 1',
    subText: 'Subtext',
    isSelected: true,
    disabled: false,
    onClick: () => {},
    leading: 'check mark',
    trailing: 'action icon',
    checked: true,
    hasSubText: true,
    hasLeading: true,
    hasTrailing: false,
  },
  // `CubeOverflowMenu.Item` and `CubeOverflowMenu.CheckMark` args apply to the
  // first item, `CubeOverflowMenu.Skeleton` args to the last row; the rest is
  // static context.
  render: function Render(args) {
    const [isToggleOn, setIsToggleOn] = useState(true)
    const [selected, setSelected] = useState(2)

    const toggle = (
      <CubeToggle
        checked={isToggleOn}
        disabled={args.disabled}
        aria-label={args.title}
        onCheckedChange={setIsToggleOn}
      />
    )

    const leading = {
      none: undefined,
      'check mark': <CubeOverflowMenu.CheckMark checked={args.checked} />,
      'warning icon': (
        <MonochromeWarningAltFilled className="icon-md text-status-warning" />
      ),
    }[args.leading ?? 'none']

    const trailing = {
      none: undefined,
      'action icon': <MonochromePower className="icon-md" />,
      toggle,
      'action icon & toggle': (
        <>
          <MonochromePower className="icon-md" />
          {toggle}
        </>
      ),
    }[args.trailing ?? 'none']

    return (
      <CubeOverflowMenu
        triggerElement={args.triggerElement}
        footer={
          args.footer === 'see all events' ? (
            <CubeOverflowMenu.Item
              title="See all events"
              trailing={<MonochromeArrowRight className="icon-md" />}
              onClick={() => {}}
            />
          ) : undefined
        }
      >
        <CubeOverflowMenu.Title>Catalog Title</CubeOverflowMenu.Title>
        <CubeOverflowMenu.Item
          title={args.title}
          subText={args.subText}
          isSelected={args.isSelected}
          disabled={args.disabled}
          leading={leading}
          trailing={trailing}
          onClick={args.onClick}
        />
        <CubeOverflowMenu.Divider />
        {[2, 3].map((value) => (
          <CubeOverflowMenu.Item
            key={value}
            title={`Option Title ${value}`}
            isSelected={selected === value}
            leading={
              <CubeOverflowMenu.CheckMark checked={selected === value} />
            }
            onClick={() => setSelected(value)}
          />
        ))}
        <CubeOverflowMenu.Divider />
        <CubeOverflowMenu.Title>Loading</CubeOverflowMenu.Title>
        <CubeOverflowMenu.Skeleton
          hasSubText={args.hasSubText}
          hasLeading={args.hasLeading}
          hasTrailing={args.hasTrailing}
        />
      </CubeOverflowMenu>
    )
  },
}

// More items than fit, so the Max Height and Footer frames scroll.
const longList = Array.from(
  { length: 15 },
  (_, index) => `Option Title ${index + 1}`,
)

// One skeleton item per Figma unit variant, then a skeleton menu.
const skeletonExamples: {
  title: string
  props: CubeOverflowMenuSkeletonProps
}[] = [
  { title: 'Default', props: {} },
  { title: 'w/Subtext', props: { hasSubText: true } },
  { title: 'w/Leading', props: { hasLeading: true } },
  { title: 'w/Trailing', props: { hasTrailing: true } },
]

const skeletonRowClassName = 'grid grid-cols-5 items-center gap-x-12'

// Complete menus from the design's usage examples; each opens from its trigger.
const composedMenus = [
  { title: 'Cloud Provider', Menu: CloudProviderOverflowMenu },
  { title: 'User', Menu: UserOverflowMenu },
  { title: 'Project', Menu: ProjectOverflowMenu },
  { title: 'Settings', Menu: SettingsOverflowMenu },
  { title: 'Notification', Menu: NotificationOverflowMenu },
]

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
      <StoryLayout title="Overflow Menu">
        <StoryLayout.Section title="Leading & Trailing">
          <div className="flex flex-col gap-y-6">
            <OverflowMenuItemRow.Header />
            {slotExamples.map(({ title, renderItem }) => (
              <OverflowMenuItemRow
                key={title}
                title={title}
                renderItem={renderItem}
              />
            ))}
          </div>
        </StoryLayout.Section>
        <StoryLayout.Section title="Leading & Trailing Content">
          <div className="flex flex-col gap-y-6">
            <CaptionText>
              Common content for the two slots, from the design. Any element
              works.
            </CaptionText>
            <OverflowMenuItemRow.Header />
            {slotContentExamples.map(({ title, renderItem }) => (
              <OverflowMenuItemRow
                key={title}
                title={title}
                renderItem={renderItem}
              />
            ))}
          </div>
        </StoryLayout.Section>
        <StoryLayout.Section title="Subtext">
          <div className="flex flex-col gap-y-6">
            <OverflowMenuItemRow.Header />
            <OverflowMenuItemRow
              title={subTextExample.title}
              renderItem={subTextExample.renderItem}
            />
          </div>
        </StoryLayout.Section>
        <StoryLayout.Section title="Title & Divider">
          <OverflowMenuFrame>
            <CubeOverflowMenu.Title>Catalog Title 1</CubeOverflowMenu.Title>
            <CubeOverflowMenu.Item title="Option Title 1" subText="Subtext" />
            <CubeOverflowMenu.Item title="Option Title 2" subText="Subtext" />
            <CubeOverflowMenu.Divider />
            <CubeOverflowMenu.Title>Catalog Title 2</CubeOverflowMenu.Title>
            <CubeOverflowMenu.Item title="Option Title 3" subText="Subtext" />
          </OverflowMenuFrame>
        </StoryLayout.Section>
        <StoryLayout.Section title="Max Height">
          <div className="flex flex-col gap-y-6">
            <CaptionText>
              The menu is at most 442px tall. Longer content scrolls inside it,
              with the browser&apos;s scrollbar.
            </CaptionText>
            <OverflowMenuFrame>
              <CubeOverflowMenu.Title>Catalog Title</CubeOverflowMenu.Title>
              {longList.map((title) => (
                <CubeOverflowMenu.Item key={title} title={title} />
              ))}
            </OverflowMenuFrame>
          </div>
        </StoryLayout.Section>
        <StoryLayout.Section title="Footer">
          <div className="flex flex-col gap-y-6">
            <CaptionText>
              The footer stays below the list while the list scrolls.
            </CaptionText>
            <OverflowMenuFrame
              footer={
                <CubeOverflowMenu.Item
                  title="See all events"
                  trailing={<MonochromeArrowRight className="icon-md" />}
                  onClick={() => {}}
                />
              }
            >
              <CubeOverflowMenu.Title>Recent Events</CubeOverflowMenu.Title>
              {longList.map((title, index) => (
                <CubeOverflowMenu.Item
                  key={title}
                  title="admin failed to update the resource usage"
                  subText={`${(index + 1) * 3} minutes ago`}
                />
              ))}
            </OverflowMenuFrame>
          </div>
        </StoryLayout.Section>
        <StoryLayout.Section title="Composed Menus">
          <div className="flex flex-col gap-y-6">
            {composedMenus.map(({ title, Menu }) => (
              <div
                key={title}
                className="grid grid-cols-5 items-center gap-x-12"
              >
                <SubHeading className="col-span-1">{title}</SubHeading>
                <div>
                  <Menu />
                </div>
              </div>
            ))}
          </div>
        </StoryLayout.Section>
        <StoryLayout.Section title="Skeleton">
          <div className="flex flex-col gap-y-6">
            <div className={skeletonRowClassName}>
              {skeletonExamples.map(({ title }) => (
                <SubHeading key={title}>{title}</SubHeading>
              ))}
              <SubHeading>w/Title & Divider</SubHeading>
            </div>
            <div className={twMerge(skeletonRowClassName, 'items-start')}>
              {skeletonExamples.map(({ title, props }) => (
                <OverflowMenuFrame key={title}>
                  <CubeOverflowMenu.Skeleton {...props} />
                </OverflowMenuFrame>
              ))}
              <OverflowMenuFrame>
                <CubeOverflowMenu.Title>Catalog Title</CubeOverflowMenu.Title>
                <CubeOverflowMenu.Skeleton />
                <CubeOverflowMenu.Skeleton />
                <CubeOverflowMenu.Divider />
                <CubeOverflowMenu.Skeleton />
                <CubeOverflowMenu.Skeleton />
              </OverflowMenuFrame>
            </div>
          </div>
        </StoryLayout.Section>
      </StoryLayout>
    )
  },
}
