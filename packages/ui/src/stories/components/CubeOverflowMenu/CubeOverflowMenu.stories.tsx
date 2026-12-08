import type { ComponentType, ReactNode } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { twMerge } from 'tailwind-merge'
import { useArgs, useState } from 'storybook/preview-api'
import {
  Controls,
  Description,
  Primary,
  Subheading,
  Title,
} from '@storybook/addon-docs/blocks'
import {
  MonochromeArrowRight,
  MonochromeCheckmarkBold,
  MonochromeHome01,
  MonochromePower,
  MonochromeWarningAltFilled,
} from '@icons'
import { CaptionText } from '@internals/components/CaptionText'
import { SubHeading } from '@internals/components/SubHeading'
import { StoryLayout } from '@internals/components/StoryLayout/StoryLayout'
import { PlaygroundLayout } from '@internals/components/StoryLayout/PlaygroundLayout'
import { formatUnionType } from '@internals/utils/formatType'
import { CubeOverflowMenu } from '@components/CubeOverflowMenu/CubeOverflowMenu'
import {
  cubeOverflowMenuItemTypes,
  type CubeOverflowMenuItemProps,
  type CubeOverflowMenuItemType,
  type CubeOverflowMenuProps,
  type CubeOverflowMenuSkeletonProps,
} from '@components/CubeOverflowMenu/cubeOverflowMenuTypes'
import type { SvgComponent } from '@components/CubeIcon/cubeIconTypes'
import { CubeToggle } from '@components/CubeToggle/CubeToggle'
import { ActionOverflowMenu } from './ActionOverflowMenu'
import { CheckMarkOverflowMenu } from './CheckMarkOverflowMenu'
import { MultipleOverflowMenu } from './MultipleOverflowMenu'
import { NotificationOverflowMenu } from './NotificationOverflowMenu'
import { OverflowMenuFrame } from './OverflowMenuFrame'
import { OverflowMenuItemRow } from './OverflowMenuItemRow'
import {
  buildTypeItem,
  slotContentExamples,
  slotExamples,
  subTextExample,
  typeTitles,
} from './overflowMenuItemExamples'
import { OverflowMenuTrigger } from './OverflowMenuTrigger'
import { SingleOverflowMenu } from './SingleOverflowMenu'

const rootArgs = ['triggerElement', 'children', 'footer']
const itemArgs = [
  'title',
  'subText',
  'isSelected',
  'leading',
  'trailing',
  'disabled',
  'onClick',
  'closeOnClick',
  'type',
  'boldTitle',
  'MenuIcon',
  'isChecked',
  'checked',
  'onCheckedChange',
  'TrailingIcon',
  'element',
]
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
      <Subheading>CubeOverflowMenu.Skeleton</Subheading>
      <Controls include={skeletonArgs} />
    </>
  )
}

const footerOptions = ['none', 'see all events'] as const
type FooterOption = (typeof footerOptions)[number]

const leadingOptions = ['none', 'check mark', 'warning icon'] as const
type LeadingOption = (typeof leadingOptions)[number]

const trailingOptions = ['none', 'action icon', 'toggle'] as const
type TrailingOption = (typeof trailingOptions)[number]

// Args follow the compound hierarchy: `CubeOverflowMenu`'s props, then
// `CubeOverflowMenu.Item`'s. `CubeOverflowMenu.Title`'s only prop is
// `children`, a name the root already owns, and `CubeOverflowMenu.Divider`
// has no props, so neither has a group. Item props that only apply to some
// item types are listed with the type they belong to in their description.
// `footer`, `leading` and `trailing` take a ReactNode, so their controls pick
// a stand-in that `render` turns into an element.
type CubeOverflowMenuStoryArgs = {
  // CubeOverflowMenu
  triggerElement: CubeOverflowMenuProps['triggerElement']
  children: ReactNode
  footer?: FooterOption
  // CubeOverflowMenu.Item
  title: string
  subText?: string
  isSelected?: boolean
  leading?: LeadingOption
  trailing?: TrailingOption
  disabled?: boolean
  onClick?: () => void
  closeOnClick?: boolean
  type?: CubeOverflowMenuItemType
  boldTitle?: boolean
  MenuIcon?: SvgComponent
  isChecked?: boolean
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
  TrailingIcon?: SvgComponent
  element?: ReactNode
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
          'Overflow menus open a floating list of actions or options from a trigger element, grouped with titles and dividers. An item shows a title and optional subtext, with any content before (`leading`) and after (`trailing`) it: a status icon, an action icon, a `CubeToggle` or anything else. The `type` presets still fill these for you. A `footer` stays pinned below the list, which scrolls once the menu is 442px tall. While items load, `CubeOverflowMenu.Skeleton` stands in for each one, next to real titles and dividers.\n\n**Test IDs:** `CubeOverflowMenu` renders no element of its own, so `data-testid` only names its parts: `<test-id>-trigger` (unless the trigger has its own test ID), `-menu` and `-item` (each with `data-key`, the item title unless it passes one). See Overview / Test IDs.',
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
        'The menu content: `CubeOverflowMenu.Item`, `CubeOverflowMenu.Title` and `CubeOverflowMenu.Divider` elements. It scrolls once the menu is 442px tall.',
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
    leading: {
      description:
        "Items without a `type`: any content before the title, such as a status icon. It inherits the item's text color, so an icon using `currentColor` greys out with a disabled item.",
      table: { type: { summary: 'ReactNode' } },
      control: 'select',
      options: leadingOptions,
    },
    trailing: {
      description:
        'Items without a `type`: any content after the title, such as an action icon or a `CubeToggle` (which needs its own `disabled` and `aria-label`).',
      table: { type: { summary: 'ReactNode' } },
      control: 'select',
      options: trailingOptions,
    },
    disabled: {
      description: 'Greys the item out and ignores clicks.',
      table: { type: { summary: 'boolean' } },
      defaultValue: { summary: 'false' },
      control: 'boolean',
    },
    onClick: {
      description:
        'Called when the item is clicked. The menu then closes unless `closeOnClick` is false.',
      table: { type: { summary: '() => void' } },
      control: { disable: true },
    },
    closeOnClick: {
      description:
        'Whether a click closes the menu. Set it to false for a choice or a switch the user may change again.',
      table: { type: { summary: 'boolean' } },
      defaultValue: {
        summary: 'false for check-mark and toggle items, true otherwise',
      },
      control: 'boolean',
    },
    type: {
      description:
        'A preset that fills the content around the title instead of `leading` / `trailing`, and decides which of the type-specific props below apply. Leave it unset to use `leading` / `trailing`.',
      table: { type: { summary: formatUnionType(cubeOverflowMenuItemTypes) } },
      control: 'select',
      options: ['none', ...cubeOverflowMenuItemTypes],
      mapping: { none: undefined },
    },
    boldTitle: {
      description: 'Renders the title in semibold, like `isSelected`.',
      table: { type: { summary: 'boolean' } },
      defaultValue: { summary: 'false' },
      control: 'boolean',
    },
    MenuIcon: {
      description:
        '`menu-icon` only: the icon shown in a tile before the title.',
      table: { type: { summary: 'SvgComponent' } },
      control: { disable: true },
    },
    isChecked: {
      description: '`check-mark` only: whether the check mark is shown.',
      table: { type: { summary: 'boolean' } },
      control: 'boolean',
    },
    checked: {
      description: '`toggle` only: whether the trailing toggle is on.',
      table: { type: { summary: 'boolean' } },
      control: 'boolean',
    },
    onCheckedChange: {
      description: '`toggle` only: called with the next value when toggled.',
      table: { type: { summary: '(checked: boolean) => void' } },
      control: { disable: true },
    },
    TrailingIcon: {
      description: '`trailing-icon` only: the icon shown after the title.',
      table: { type: { summary: 'SvgComponent' } },
      control: { disable: true },
    },
    element: {
      description:
        '`custom-leading-element` only: any element shown before the title.',
      table: { type: { summary: 'ReactNode' } },
      control: { disable: true },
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

const renderLeading = (option: LeadingOption | undefined, checked: boolean) => {
  switch (option) {
    case 'check mark':
      return (
        <MonochromeCheckmarkBold
          className={checked ? 'icon-md' : 'icon-md invisible'}
        />
      )
    case 'warning icon':
      return (
        <MonochromeWarningAltFilled className="icon-md text-status-warning" />
      )
    default:
      return undefined
  }
}

const buildItemProps = (
  args: CubeOverflowMenuStoryArgs,
  onToggle: (checked: boolean) => void,
  onCheck: () => void,
): CubeOverflowMenuItemProps => {
  const {
    title,
    isSelected,
    boldTitle,
    subText,
    disabled,
    onClick,
    closeOnClick,
  } = args
  const common = {
    title,
    isSelected,
    boldTitle,
    subText,
    disabled,
    onClick,
    closeOnClick,
  }

  switch (args.type) {
    case undefined:
      return {
        ...common,
        leading: renderLeading(args.leading, !!isSelected),
        trailing:
          args.trailing === 'action icon' ? (
            <MonochromePower className="icon-md" />
          ) : args.trailing === 'toggle' ? (
            <CubeToggle
              checked={!!args.checked}
              disabled={disabled}
              aria-label={title}
              onCheckedChange={onToggle}
            />
          ) : undefined,
      }
    case 'menu-icon':
      return {
        ...common,
        type: 'menu-icon',
        MenuIcon: args.MenuIcon ?? MonochromeHome01,
      }
    case 'check-mark':
      return {
        ...common,
        type: 'check-mark',
        isChecked: !!args.isChecked,
        onClick: onCheck,
      }
    case 'toggle':
      return {
        ...common,
        type: 'toggle',
        checked: !!args.checked,
        onCheckedChange: onToggle,
      }
    case 'trailing-icon':
      return {
        ...common,
        type: 'trailing-icon',
        TrailingIcon: args.TrailingIcon ?? MonochromePower,
      }
    case 'custom-leading-element':
      return {
        ...common,
        type: 'custom-leading-element',
        element: args.element,
      }
    case 'plain':
    default:
      return { ...common, type: 'plain' }
  }
}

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
    leading: 'check mark',
    trailing: 'action icon',
    disabled: false,
    onClick: () => {},
    boldTitle: false,
    hasSubText: true,
    hasLeading: true,
    hasTrailing: false,
    MenuIcon: MonochromeHome01,
    isChecked: true,
    checked: true,
    TrailingIcon: MonochromePower,
    element: (
      <MonochromeWarningAltFilled className="icon-md text-status-warning" />
    ),
  },
  // `CubeOverflowMenu.Item` args apply to the first item and
  // `CubeOverflowMenu.Skeleton` args to the last one; the rest is static
  // context. Toggle / check-mark changes write back to the Controls.
  render: function Render(args) {
    const [, updateArgs] = useArgs()
    const [selected, setSelected] = useState(2)

    const itemProps = buildItemProps(
      args,
      (checked) => updateArgs({ checked }),
      () => updateArgs({ isChecked: !args.isChecked }),
    )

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
        <CubeOverflowMenu.Item {...itemProps} />
        <CubeOverflowMenu.Divider />
        {[2, 3].map((value) => (
          <CubeOverflowMenu.Item
            key={value}
            title={`Option Title ${value}`}
            isSelected={selected === value}
            closeOnClick={false}
            leading={renderLeading('check mark', selected === value)}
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

// Complete menus ported from the old Gallery; each opens from its trigger.
const composedMenus = [
  { title: 'Single', Menu: SingleOverflowMenu },
  { title: 'Multiple', Menu: MultipleOverflowMenu },
  { title: 'Check Mark', Menu: CheckMarkOverflowMenu },
  { title: 'Action', Menu: ActionOverflowMenu },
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
        <StoryLayout.Section title="Types">
          <div className="flex flex-col gap-y-6">
            <OverflowMenuItemRow.Header />
            {cubeOverflowMenuItemTypes.map((type) => (
              <OverflowMenuItemRow
                key={type}
                title={typeTitles[type]}
                renderItem={(state) => buildTypeItem(type, state)}
              />
            ))}
          </div>
        </StoryLayout.Section>
        <StoryLayout.Section title="Title & Divider">
          <OverflowMenuFrame>
            <CubeOverflowMenu.Title>Catalog Title 1</CubeOverflowMenu.Title>
            <CubeOverflowMenu.Item
              type="plain"
              title="Option Title 1"
              subText="Subtext"
            />
            <CubeOverflowMenu.Item
              type="plain"
              title="Option Title 2"
              subText="Subtext"
            />
            <CubeOverflowMenu.Divider />
            <CubeOverflowMenu.Title>Catalog Title 2</CubeOverflowMenu.Title>
            <CubeOverflowMenu.Item
              type="plain"
              title="Option Title 3"
              subText="Subtext"
            />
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
