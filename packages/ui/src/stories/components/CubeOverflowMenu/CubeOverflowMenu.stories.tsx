import { Fragment, type ComponentType, type ReactNode } from 'react'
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
import { formatUnionType } from '@internals/utils/formatType'
import { StoryLayout } from '@internals/components/StoryLayout/StoryLayout'
import { PlaygroundLayout } from '@internals/components/StoryLayout/PlaygroundLayout'
import { CubeOverflowMenu } from '@components/CubeOverflowMenu/CubeOverflowMenu'
import {
  type CubeOverflowMenuPlacement,
  type CubeOverflowMenuProps,
  type CubeOverflowMenuSkeletonProps,
  cubeOverflowMenuPlacements,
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
import { ScrollGroupsOverflowMenu } from './ScrollGroupsOverflowMenu'
import { SearchableOverflowMenu } from './SearchableOverflowMenu'
import { ProjectOverflowMenu } from './ProjectOverflowMenu'
import { SettingsOverflowMenu } from './SettingsOverflowMenu'
import { UserOverflowMenu } from './UserOverflowMenu'

const rootArgs = [
  'triggerElement',
  'children',
  'footer',
  'search',
  'scrollGroups',
  'placement',
]
const itemArgs = [
  'title',
  'subText',
  'isSelected',
  'disabled',
  'onClick',
  'closeOnClick',
  'leading',
  'trailing',
]
const searchArgs = ['label', 'value', 'onChange', 'placeholder', 'resultCount']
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
      <Subheading>CubeOverflowMenu.Search</Subheading>
      <Controls include={searchArgs} />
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
// `CubeOverflowMenu.Skeleton`'s. `CubeOverflowMenu.Group`'s `title` and
// `children` and `CubeOverflowMenu.Title`'s `children` are names already taken
// above, and `CubeOverflowMenu.Divider` has no props, so none has a group. `footer`, `leading` and `trailing`
// take a ReactNode, so their controls pick a stand-in that `render` turns into
// an element.
type CubeOverflowMenuStoryArgs = {
  // CubeOverflowMenu
  triggerElement: CubeOverflowMenuProps['triggerElement']
  children: ReactNode
  footer?: FooterOption
  search?: ReactNode
  scrollGroups?: boolean
  placement?: CubeOverflowMenuPlacement
  // CubeOverflowMenu.Item
  title: string
  subText?: string
  isSelected?: boolean
  disabled?: boolean
  onClick?: () => void
  closeOnClick?: boolean
  leading?: LeadingOption
  trailing?: TrailingOption
  // CubeOverflowMenu.Search
  label?: string
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
  resultCount?: number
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
          'Overflow menus open a floating list of actions or options from a button, grouped with `CubeOverflowMenu.Group` and dividers. An item shows a title and optional subtext, with any content before (`leading`) and after (`trailing`) it: `CubeOverflowMenu.CheckMark`, an icon, a `CubeToggle` or anything else. That content is for show: the whole item is what is clicked. Running an item closes the menu, unless it sets `closeOnClick={false}`, as an item that is switched on and off does. A `footer` stays pinned below the list, which scrolls once the menu is 442px tall. `placement` sets where it opens: below or above the trigger, or beside it for a trigger in a sidebar. While items load, `CubeOverflowMenu.Skeleton` stands in for each one, next to real titles and dividers.\n\n**Scrolling groups:** with `scrollGroups`, every `CubeOverflowMenu.Group` scrolls on its own once it is taller than five items and its title (204px), and the menu holds no scroll of its own; the arrow keys still cross from one group to the next.\n\n**Search:** a menu with many items takes a `search` field (`CubeOverflowMenu.Search`) pinned above the list. The menu does not filter; the product keeps the text and decides which items to draw, in the browser or on a server. With it the menu opens with focus in the field, Down and Up move from the field to the first and last item (and back from the ends of the list), typing in the field never jumps to an item, and Esc clears the text first and closes the menu when the field is empty.\n\n**Keyboard:** Enter, Space or Down opens the menu on its first item. Up, Down, Home, End and typing a title move; Enter or Space runs the item. Esc closes the menu and returns to the button; Tab closes it and moves on. `triggerElement` must be a `<button>` with a name. Give an item `isSelected` (`true` or `false`) when it can be selected or switched, so screen readers say whether it is checked.\n\n**In a clickable table row:** a click on an item also reaches `onRowClick`, as a click on the trigger does; stop it in a wrapper around the menu.\n\n**Test IDs:** `CubeOverflowMenu` renders no element of its own, so `data-testid` only names its parts: `<test-id>-trigger` (unless the trigger has its own test ID), `-menu`, `-search` (the search field) and `-item` (each with `data-key`, the item title unless it passes one). See Overview / Test IDs.',
      },
      page: CubeOverflowMenuDocs,
    },
  },
  argTypes: {
    triggerElement: {
      description:
        'The button that opens the menu: a `<button>` with a name, such as a `CubeButton`. A custom component must pass all its props to its `<button>`, since the menu adds `ref`, `id`, `onClick`, `onKeyDown` and `aria-*`. Its own `id` is kept, and its own `ref`, `onClick` and `onKeyDown` still run.',
      table: { type: { summary: 'ReactElement' } },
      control: { disable: true },
    },
    children: {
      description:
        'The menu content: `CubeOverflowMenu.Item`, `CubeOverflowMenu.Group`, `CubeOverflowMenu.Title`, `CubeOverflowMenu.Divider` and `CubeOverflowMenu.Skeleton` elements. It scrolls once the menu is 442px tall. A menu cannot hold other controls, such as an input: the arrow keys do not reach them.',
      table: { type: { summary: 'ReactNode' } },
      control: { disable: true },
    },
    footer: {
      description:
        'Content pinned below the scrolling list, after a divider, usually one `CubeOverflowMenu.Item` (for example, "See all events"). Use an item rather than a button, which the arrow keys do not reach.',
      table: { type: { summary: 'ReactNode' } },
      control: 'select',
      options: footerOptions,
    },
    search: {
      description:
        'A `CubeOverflowMenu.Search` field pinned above the list, for a menu with many items. The menu does not filter: the field reports what was typed, and the product decides which items to draw, in the browser or on a server. The menu then opens with focus in the field.',
      table: { type: { summary: 'ReactNode' } },
      control: { disable: true },
    },
    scrollGroups: {
      description:
        "Makes every `CubeOverflowMenu.Group` an area that scrolls on its own once it is taller than five items and a title (204px), with the area's title scrolling along. The menu then holds no scroll of its own: it is as tall as its areas, down to the room the window leaves, where the areas shrink. Put a `CubeOverflowMenu.Divider` between the areas. Without it, one list scrolls for all the groups.",
      table: { type: { summary: 'boolean' } },
      defaultValue: { summary: 'false' },
      control: 'boolean',
    },
    placement: {
      description:
        'Where the menu opens. `bottom-left`, `bottom-right`, `top-left` and `top-right` open below or above the trigger, lined up with its left or right edge. `right-top`, `right-bottom`, `left-top` and `left-bottom` open beside it, 8px away, lined up with its top or bottom edge: use them for a trigger in a sidebar. A menu that does not fit opens on the other side, or lines up with the other edge, where there is more room.',
      table: {
        type: { summary: formatUnionType(cubeOverflowMenuPlacements) },
      },
      defaultValue: { summary: 'bottom-left' },
      control: 'select',
      options: cubeOverflowMenuPlacements,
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
        'Set it, to `true` or `false`, on an item that can be selected or switched: screen readers then say whether it is checked. `true` also renders the title in semibold. Leave it out for an action.',
      table: { type: { summary: 'boolean' } },
      control: 'boolean',
    },
    disabled: {
      description:
        'Greys the item out and ignores clicks. The arrow keys still reach it, so it can be read.',
      table: { type: { summary: 'boolean' } },
      defaultValue: { summary: 'false' },
      control: 'boolean',
    },
    onClick: {
      description:
        'Called when the item is clicked, or run with Enter or Space. The menu closes first and focus returns to the trigger, unless `closeOnClick` is `false`. An item without `onClick` only shows information.',
      table: { type: { summary: '() => void' } },
      control: { disable: true },
    },
    closeOnClick: {
      description:
        'Set to `false` to keep the menu open after a click, for an item that is switched on and off in place.',
      table: { type: { summary: 'boolean' } },
      defaultValue: { summary: 'true' },
      control: 'boolean',
    },
    leading: {
      description:
        "Content before the title, such as `CubeOverflowMenu.CheckMark` or an icon. It inherits the item's text color, so an icon using `currentColor` greys out with a disabled item. It is for show only: it cannot be clicked or hovered, so a tooltip in it does not open, and screen readers skip it. Put an explanation in `subText`.",
      table: { type: { summary: 'ReactNode' } },
      control: 'select',
      options: leadingOptions,
    },
    trailing: {
      description:
        'Content after the title, such as an action icon or a `CubeToggle`. Several elements, in a fragment, sit in a row. It is for show only: it cannot be clicked or hovered, so a tooltip in it does not open, and screen readers skip it. Put an explanation in `subText`. For a toggle, the whole item is the switch: set `isSelected`, `onClick` and `closeOnClick={false}`.',
      table: { type: { summary: 'ReactNode' } },
      control: 'select',
      options: trailingOptions,
    },
    label: {
      description:
        'The field\'s name for screen readers, such as "Search projects". Also its placeholder, unless `placeholder` is set.',
      table: { type: { summary: 'string' } },
      control: { disable: true },
    },
    value: {
      description:
        'The text in the field. The product keeps it, as for any input.',
      table: { type: { summary: 'string' } },
      control: { disable: true },
    },
    onChange: {
      description:
        "Called with the new text on every change, and with `''` for Escape.",
      table: { type: { summary: '(value: string) => void' } },
      control: { disable: true },
    },
    placeholder: {
      description: 'Shown while the field is empty. Defaults to `label`.',
      table: { type: { summary: 'string' } },
      control: { disable: true },
    },
    resultCount: {
      description:
        'How many items the list shows now. It is announced to screen readers when it changes ("3 results", "No results"). Leave it out when the product cannot tell, and nothing is announced.',
      table: { type: { summary: 'number' } },
      control: { disable: true },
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
    triggerElement: <OverflowMenuTrigger aria-label="Open menu" />,
    footer: 'see all events',
    placement: 'bottom-left',
    title: 'Option Title 1',
    subText: 'Subtext',
    isSelected: true,
    disabled: false,
    onClick: () => {},
    closeOnClick: true,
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
    const [selected, setSelected] = useState(2)

    const toggle = (
      <CubeToggle
        checked={args.isSelected ?? false}
        disabled={args.disabled}
        aria-label={args.title}
        onCheckedChange={() => {}}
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
        placement={args.placement}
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
        <CubeOverflowMenu.Group title="Catalog Title">
          <CubeOverflowMenu.Item
            title={args.title}
            subText={args.subText}
            isSelected={args.isSelected}
            disabled={args.disabled}
            leading={leading}
            trailing={trailing}
            onClick={args.onClick}
            closeOnClick={args.closeOnClick}
          />
        </CubeOverflowMenu.Group>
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
        <CubeOverflowMenu.Group title="Loading">
          <CubeOverflowMenu.Skeleton
            hasSubText={args.hasSubText}
            hasLeading={args.hasLeading}
            hasTrailing={args.hasTrailing}
          />
        </CubeOverflowMenu.Group>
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

// The eight positions, as the design's Popover lays them out: above or below
// the trigger, then beside it.
const placementGroups: {
  title: string
  placements: CubeOverflowMenuPlacement[]
}[] = [
  { title: 'Below', placements: ['bottom-left', 'bottom-right'] },
  { title: 'Above', placements: ['top-left', 'top-right'] },
  { title: 'Right', placements: ['right-top', 'right-bottom'] },
  { title: 'Left', placements: ['left-top', 'left-bottom'] },
]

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
        <StoryLayout.Section title="Search">
          <div className="flex flex-col gap-y-6">
            <CaptionText>
              A menu with many items takes a search field above the list. The
              menu does not filter: the field reports what was typed, and the
              product decides which items to draw. Open this one and type.
            </CaptionText>
            <SearchableOverflowMenu />
            <CaptionText>
              The field stays above the list while the list scrolls.
            </CaptionText>
            <OverflowMenuFrame
              search={
                <CubeOverflowMenu.Search
                  label="Search projects"
                  value=""
                  onChange={() => {}}
                  resultCount={longList.length}
                />
              }
            >
              {longList.map((title) => (
                <CubeOverflowMenu.Item key={title} title={title} />
              ))}
            </OverflowMenuFrame>
            <CaptionText>
              With no result, the product draws an item that says so.
            </CaptionText>
            <OverflowMenuFrame
              search={
                <CubeOverflowMenu.Search
                  label="Search projects"
                  value="zzz"
                  onChange={() => {}}
                  resultCount={0}
                />
              }
            >
              <CubeOverflowMenu.Item title="No results" />
            </OverflowMenuFrame>
          </div>
        </StoryLayout.Section>
        <StoryLayout.Section title="Scrolling Groups">
          <div className="flex flex-col gap-y-6">
            <CaptionText>
              With <code>scrollGroups</code>, each group scrolls on its own once
              it is taller than five items and its title, and the menu holds no
              scroll of its own. The search field stays pinned above. Open this
              one, scroll the groups, and type.
            </CaptionText>
            <ScrollGroupsOverflowMenu />
            <OverflowMenuFrame
              scrollGroups
              search={
                <CubeOverflowMenu.Search
                  label="Search projects"
                  value=""
                  onChange={() => {}}
                  resultCount={20}
                />
              }
            >
              {['Admin', 'Member'].map((title, index) => (
                <Fragment key={title}>
                  {index > 0 && <CubeOverflowMenu.Divider />}
                  <CubeOverflowMenu.Group title={title}>
                    {Array.from({ length: 10 }, (_, i) => (
                      <CubeOverflowMenu.Item
                        key={i}
                        title={`Project ${index * 10 + i + 1}`}
                      />
                    ))}
                  </CubeOverflowMenu.Group>
                </Fragment>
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
        <StoryLayout.Section title="Placements">
          <div className="grid grid-cols-[96px_repeat(2,240px)] items-center gap-x-12 gap-y-6 pb-32">
            {placementGroups.map(({ title, placements }) => (
              <Fragment key={title}>
                <SubHeading>{title}</SubHeading>
                {placements.map((placement) => (
                  <div key={placement} className="flex items-center gap-x-2">
                    <CubeOverflowMenu
                      triggerElement={
                        <OverflowMenuTrigger aria-label={placement} />
                      }
                      placement={placement}
                    >
                      <CubeOverflowMenu.Item title="Option Title 1" />
                      <CubeOverflowMenu.Item title="Option Title 2" />
                      <CubeOverflowMenu.Item title="Option Title 3" />
                    </CubeOverflowMenu>
                    <CaptionText>{placement}</CaptionText>
                  </div>
                ))}
              </Fragment>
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
