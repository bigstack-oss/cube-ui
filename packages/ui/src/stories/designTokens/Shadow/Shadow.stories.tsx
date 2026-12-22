import type { Meta, StoryObj } from '@storybook/react-vite'
import { StoryLayout } from '@internals/components/StoryLayout/StoryLayout'

const meta: Meta = {
  title: 'Design Tokens/Shadow',
}

export default meta

type Story = StoryObj

export const Shadow: Story = {
  render: () => (
    <StoryLayout
      title="Shadow"
      useSceneBgColor
      desc="One shadow, the same in every theme. It lifts a surface off the page: menus, panels, cards, toasts and the toggle thumb."
    >
      <StoryLayout.Section title="shadow-xs">
        <div className="flex flex-col gap-y-2">
          <div className="h-[80px] w-[200px] rounded-[5px] bg-scene-white shadow-xs" />
          <p className="primary-body2 font-medium text-functional-text">
            shadow-xs
          </p>
          <p className="primary-body2 text-functional-text-light">
            0 0 2px 0 rgba(0, 0, 0, 0.2)
          </p>
        </div>
      </StoryLayout.Section>
    </StoryLayout>
  ),
}
