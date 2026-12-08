import { twMerge } from 'tailwind-merge'
import {
  MonochromeCheckmarkBold,
  MonochromeHome01,
  MonochromePower,
  MonochromeWarningAltFilled,
} from '@icons'
import { CubeToggle } from '@components/CubeToggle/CubeToggle'
import type {
  CubeOverflowMenuItemProps,
  CubeOverflowMenuItemType,
} from '@components/CubeOverflowMenu/cubeOverflowMenuTypes'

const noop = () => {}

export type OverflowMenuItemState = {
  title: string
  /** Whether the item is selected; a check mark shows only then. */
  isSelected: boolean
  disabled: boolean
}

export const overflowMenuItemStates: OverflowMenuItemState[] = [
  { title: 'Default', isSelected: false, disabled: false },
  { title: 'Selected', isSelected: true, disabled: false },
  { title: 'Disabled', isSelected: false, disabled: true },
]

const common = (state: OverflowMenuItemState) => ({
  title: 'Option Title',
  isSelected: state.isSelected,
  disabled: state.disabled,
  onClick: noop,
})

type ItemExample = {
  title: string
  renderItem: (state: OverflowMenuItemState) => CubeOverflowMenuItemProps
}

// Marks where the slot content goes. Its dashed border uses the item's text
// color, so it also shows that a disabled item greys its slots out.
const slotPlaceholder = (
  <span className="block size-4 rounded-sm border border-dashed border-current" />
)

/**
 * Where `leading` and `trailing` content sits around the title.
 */
export const slotExamples: ItemExample[] = [
  { title: 'Basic', renderItem: (state) => common(state) },
  {
    title: 'w/Leading',
    renderItem: (state) => ({ ...common(state), leading: slotPlaceholder }),
  },
  {
    title: 'w/Trailing',
    renderItem: (state) => ({ ...common(state), trailing: slotPlaceholder }),
  },
  {
    title: 'w/Leading & Trailing',
    renderItem: (state) => ({
      ...common(state),
      leading: slotPlaceholder,
      trailing: slotPlaceholder,
    }),
  },
]

/**
 * Common slot content, from the Figma unit variants. Any other element works
 * too.
 */
export const slotContentExamples: ItemExample[] = [
  {
    title: 'Status icon (leading)',
    renderItem: (state) => ({
      ...common(state),
      closeOnClick: false,
      // Hidden, not removed, so titles line up whether checked or not.
      leading: (
        <MonochromeCheckmarkBold
          className={twMerge('icon-md', !state.isSelected && 'invisible')}
        />
      ),
    }),
  },
  {
    title: 'Custom icon (leading)',
    renderItem: (state) => ({
      ...common(state),
      leading: (
        <MonochromeWarningAltFilled className="icon-md text-status-warning" />
      ),
    }),
  },
  {
    title: 'Action icon (trailing)',
    renderItem: (state) => ({
      ...common(state),
      trailing: <MonochromePower className="icon-md" />,
    }),
  },
  {
    title: 'Toggle (trailing)',
    renderItem: (state) => ({
      ...common(state),
      closeOnClick: false,
      trailing: (
        <CubeToggle
          checked={state.isSelected || state.disabled}
          disabled={state.disabled}
          aria-label="Option Title"
          onCheckedChange={noop}
        />
      ),
    }),
  },
]

export const subTextExample: ItemExample = {
  title: 'w/Subtext',
  renderItem: (state) => ({ ...common(state), subText: 'Subtext' }),
}

export const typeTitles: Record<CubeOverflowMenuItemType, string> = {
  plain: 'Plain',
  'menu-icon': 'Menu Icon',
  'check-mark': 'Check Mark',
  toggle: 'Toggle',
  'trailing-icon': 'Trailing Icon',
  'custom-leading-element': 'Custom Leading Element',
}

/**
 * One item of each `type` preset.
 */
export const buildTypeItem = (
  type: CubeOverflowMenuItemType,
  state: OverflowMenuItemState,
): CubeOverflowMenuItemProps => {
  const props = { ...common(state), subText: 'Subtext' }

  switch (type) {
    case 'menu-icon':
      return { ...props, type, MenuIcon: MonochromeHome01 }
    case 'check-mark':
      return { ...props, type, isChecked: state.isSelected }
    case 'toggle':
      return {
        ...props,
        type,
        checked: state.isSelected || state.disabled,
        onCheckedChange: noop,
      }
    case 'trailing-icon':
      return { ...props, type, TrailingIcon: MonochromePower }
    case 'custom-leading-element':
      return {
        ...props,
        type,
        element: (
          <MonochromeWarningAltFilled className="icon-md text-status-warning" />
        ),
      }
    case 'plain':
    default:
      return { ...props, type: 'plain' }
  }
}
