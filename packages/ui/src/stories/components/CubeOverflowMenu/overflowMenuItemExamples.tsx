import { MonochromePower, MonochromeWarningAltFilled } from '@icons'
import { CubeOverflowMenu } from '@components/CubeOverflowMenu/CubeOverflowMenu'
import { CubeToggle } from '@components/CubeToggle/CubeToggle'
import type { CubeOverflowMenuItemProps } from '@components/CubeOverflowMenu/cubeOverflowMenuTypes'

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
    title: 'Check mark (leading)',
    renderItem: (state) => ({
      ...common(state),
      leading: <CubeOverflowMenu.CheckMark checked={state.isSelected} />,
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
      // No onClick: the toggle handles the click and the menu stays open.
      onClick: undefined,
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
  {
    title: 'Icon & toggle (trailing)',
    renderItem: (state) => ({
      ...common(state),
      onClick: undefined,
      trailing: (
        <>
          <MonochromePower className="icon-md" />
          <CubeToggle
            checked={state.isSelected || state.disabled}
            disabled={state.disabled}
            aria-label="Option Title"
            onCheckedChange={noop}
          />
        </>
      ),
    }),
  },
]

export const subTextExample: ItemExample = {
  title: 'w/Subtext',
  renderItem: (state) => ({ ...common(state), subText: 'Subtext' }),
}
