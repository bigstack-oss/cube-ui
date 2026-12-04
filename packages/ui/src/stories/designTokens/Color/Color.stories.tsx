import { useContext } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import type { CubeThemeName } from '@theme/tokens/types'
import { StoryLayout } from '@internals/components/StoryLayout/StoryLayout'
import { ColorScale } from './ColorScale'
import { ColorPaletteRow } from './ColorPaletteRow'
import { ColorBox } from './ColorBox'
import { brandColorNames, PinnedThemeContext } from './utils'

const meta: Meta = {
  title: 'Design Tokens/Color Palettes',
}

export default meta

type Story = StoryObj

// Pure content — no StoryLayout wrapper, so each pinned story can own its own.
const ColorSections = () => {
  const theme = useContext(PinnedThemeContext) ?? 'cubeCOS'

  return (
    <>
      <StoryLayout.Section title="Color Palette">
        <div className="flex flex-col gap-y-6">
          <ColorPaletteRow title={brandColorNames[theme]}>
            <ColorBox colorName="Primary" bgClassName="bg-primary" />
            <ColorBox colorName="Secondary" bgClassName="bg-secondary" />
          </ColorPaletteRow>
          <ColorPaletteRow title="Scene Color">
            <ColorBox
              colorName="Theme gradient"
              bgClassName="background-scene-gradient"
            />
            <ColorBox
              colorName="Background / Table-header"
              bgClassName="bg-scene-background"
            />
            <ColorBox
              colorName="White / Surface"
              bgClassName="bg-scene-white"
            />
          </ColorPaletteRow>
          <ColorPaletteRow
            title="Functional Color"
            desc="Supporting secondary colors used in backgrounds, text, separators, and modals."
          >
            <ColorBox colorName="Title" bgClassName="bg-functional-title" />
            <ColorBox colorName="Text" bgClassName="bg-functional-text" />
            <ColorBox
              colorName="Text-light"
              bgClassName="bg-functional-text-light"
            />
            <ColorBox
              colorName="Hover-primary"
              bgClassName="bg-functional-hover-primary"
            />
            <ColorBox
              colorName="Hover-secondary"
              bgClassName="bg-functional-hover-secondary"
            />
            <ColorBox
              colorName="Hover-grey"
              bgClassName="bg-functional-hover-grey"
            />
            <ColorBox
              colorName="Hover-grey-darker"
              bgClassName="bg-functional-hover-grey-darker"
            />
            <ColorBox
              colorName="Border / Divider"
              bgClassName="bg-functional-border-divider"
            />
            <ColorBox
              colorName="Border-darker"
              bgClassName="bg-functional-border-darker"
            />
            <ColorBox colorName="Disable" bgClassName="bg-functional-disable" />
            <ColorBox
              colorName="Disable-text"
              bgClassName="bg-functional-disable-text"
            />
            <ColorBox
              colorName="Disable-light"
              bgClassName="bg-functional-disable-light"
            />
            <ColorBox
              colorName="Skeleton"
              bgClassName="bg-functional-skeleton"
            />
          </ColorPaletteRow>
          <ColorPaletteRow
            title="Status Color"
            desc="Colors used to communicate state."
          >
            <ColorBox colorName="Positive" bgClassName="bg-status-positive" />
            <ColorBox
              colorName="Positive-text"
              bgClassName="bg-status-positive-text"
            />
            <ColorBox colorName="Negative" bgClassName="bg-status-negative" />
            <ColorBox colorName="Warning" bgClassName="bg-status-warning" />
            <ColorBox colorName="Paused" bgClassName="bg-status-paused" />
            <ColorBox
              colorName="Neutral / Active"
              bgClassName="bg-status-neutral"
            />
          </ColorPaletteRow>
          <ColorPaletteRow
            title="Chart Color"
            desc="Colors used in meter charts."
          >
            {Array.from({ length: 32 }, (_, i) => i + 1).map((n) => (
              <ColorBox
                key={n}
                colorName={String(n)}
                // Dynamically generated - the rule can't statically resolve it.
                // eslint-disable-next-line tailwindcss/no-custom-classname
                bgClassName={`bg-chart-${n}`}
              />
            ))}
          </ColorPaletteRow>
          <ColorPaletteRow
            title="Customized Component Color"
            desc="One component's own color, for a product that changes it without changing the functional color."
          >
            <ColorBox
              colorName="Status Label / Neutral"
              bgClassName="bg-status-label-neutral"
            />
            <ColorBox
              colorName="Notification / Neutral border"
              bgClassName="bg-notification-neutral-border"
            />
            <ColorBox
              colorName="Notification / Neutral bg"
              bgClassName="bg-notification-neutral-bg"
            />
            <ColorBox colorName="Message / Bg" bgClassName="bg-message-bg" />
            <ColorBox
              colorName="Message / Tag bg"
              bgClassName="bg-message-tag-bg"
            />
            <ColorBox
              colorName="Message / Tag text"
              bgClassName="bg-message-tag-text"
            />
            <ColorBox
              colorName="Toggle / Checked"
              bgClassName="bg-toggle-checked"
            />
            <ColorBox
              colorName="Toggle / Checked hover"
              bgClassName="bg-toggle-checked-hover"
            />
            <ColorBox
              colorName="Toggle / Checked disabled"
              bgClassName="bg-toggle-checked-disabled"
            />
            <ColorBox
              colorName="Toggle / Checked disabled border"
              bgClassName="bg-toggle-checked-disabled-border"
            />
            <ColorBox
              colorName="Content Switcher / Border"
              bgClassName="bg-content-switcher-border"
            />
            <ColorBox
              colorName="Content Switcher / Hover"
              bgClassName="bg-content-switcher-hover"
            />
            <ColorBox
              colorName="Content Switcher / Selected md"
              bgClassName="bg-content-switcher-selected-md"
            />
            <ColorBox
              colorName="Content Switcher / Radius border"
              bgClassName="bg-content-switcher-radius-border"
            />
            <ColorBox
              colorName="Date Picker / Trigger"
              bgClassName="bg-date-picker-trigger"
            />
            <ColorBox
              colorName="Date Picker / Trigger hover"
              bgClassName="bg-date-picker-trigger-hover"
            />
            <ColorBox
              colorName="Date Picker / Trigger disabled"
              bgClassName="bg-date-picker-trigger-disabled"
            />
            <ColorBox
              colorName="Date Picker / Trigger selected bg"
              bgClassName="bg-date-picker-trigger-selected-bg"
            />
            <ColorBox
              colorName="Date Picker / Trigger selected hover bg"
              bgClassName="bg-date-picker-trigger-selected-hover-bg"
            />
            <ColorBox
              colorName="Date Picker / Trigger selected text"
              bgClassName="bg-date-picker-trigger-selected-text"
            />
            <ColorBox
              colorName="Date Picker / Day hover"
              bgClassName="bg-date-picker-day-hover"
            />
            <ColorBox
              colorName="Date Picker / Day accent"
              bgClassName="bg-date-picker-day-accent"
            />
            <ColorBox
              colorName="Date Picker / Day selected hover"
              bgClassName="bg-date-picker-day-selected-hover"
            />
            <ColorBox
              colorName="Dropdown Filter / Border"
              bgClassName="bg-dropdown-filter-border"
            />
            <ColorBox
              colorName="Dropdown Filter / Selected hover border"
              bgClassName="bg-dropdown-filter-selected-hover-border"
            />
            <ColorBox
              colorName="Dropdown Filter / Disabled border"
              bgClassName="bg-dropdown-filter-disabled-border"
            />
            <ColorBox
              colorName="Dropdown Filter / Selected bg"
              bgClassName="bg-dropdown-filter-selected-bg"
            />
            <ColorBox
              colorName="Dropdown Filter / Selected hover bg"
              bgClassName="bg-dropdown-filter-selected-hover-bg"
            />
            <ColorBox
              colorName="Dropdown Filter / Selected text"
              bgClassName="bg-dropdown-filter-selected-text"
            />
            <ColorBox
              colorName="Dropdown Filter / Search bg"
              bgClassName="bg-dropdown-filter-search-bg"
            />
            <ColorBox
              colorName="Search Bar / Item hover"
              bgClassName="bg-search-bar-item-hover"
            />
            <ColorBox
              colorName="Table / Row selected"
              bgClassName="bg-table-row-selected"
            />
            <ColorBox
              colorName="Table / Row selected hover"
              bgClassName="bg-table-row-selected-hover"
            />
          </ColorPaletteRow>
        </div>
      </StoryLayout.Section>

      <StoryLayout.Section title="Color Scale">
        <div className="flex flex-wrap items-start gap-8">
          <ColorScale title="Primary" category="primary" />
          <ColorScale title="Secondary" category="secondary" />
          <ColorScale title="Dark" category="dark" />
          <ColorScale title="Grey" category="grey" />
          <ColorScale title="Blue" category="blue" />
          <ColorScale title="Green" category="green" />
          <ColorScale title="Yellow" category="yellow" />
          <ColorScale title="Red" category="red" />
        </div>
      </StoryLayout.Section>
    </>
  )
}

// Each story is pinned to one palette via `data-cube-theme` on a wrapper div,
// independent of whatever the toolbar is currently set to — so both pages can
// be opened side by side to compare directly.
const pinnedThemeStory = (theme: CubeThemeName, title: string): Story => ({
  name: theme,
  render: () => (
    // The CubeCOS layer keeps tokens the theme doesn't override at their
    // CubeCOS values, instead of inheriting the toolbar theme's.
    <div data-cube-theme="cubeCOS">
      <div data-cube-theme={theme}>
        <PinnedThemeContext.Provider value={theme}>
          <StoryLayout
            title={title}
            desc={`Color palette for ${theme}. Pinned independently of the toolbar 'Theme' setting.`}
          >
            <ColorSections />
          </StoryLayout>
        </PinnedThemeContext.Provider>
      </div>
    </div>
  ),
})

export const CubeCOS: Story = pinnedThemeStory('cubeCOS', 'CubeCOS Palette')
export const CubeEMP: Story = pinnedThemeStory('cubeEMP', 'CubeEMP Palette')
export const CubeAIR: Story = pinnedThemeStory('cubeAIR', 'CubeAIR Palette')
export const CubeCMP: Story = pinnedThemeStory('cubeCMP', 'CubeCMP Palette')
