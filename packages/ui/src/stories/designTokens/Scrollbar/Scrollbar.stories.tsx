import type { Meta, StoryObj } from '@storybook/react-vite'
import { StoryLayout } from '@internals/components/StoryLayout/StoryLayout'

const meta: Meta = {
  title: 'Design Tokens/Scrollbar',
}

export default meta

type Story = StoryObj

const tokens = [
  {
    variable: '--cube-scrollbar-size',
    value: '8px',
    use: 'The width of the bar (the height of a horizontal one). It takes this much layout width.',
  },
  {
    variable: '--cube-scrollbar-gap',
    value: '2px',
    use: 'The space on each side of the thumb, so the thumb is the size minus two gaps: 4 px.',
  },
  {
    variable: '--cube-scrollbar-thumb',
    value: 'rgb(169 175 188 / 0.8)',
    use: 'The thumb: #A9AFBC at 80 %. There is no track.',
  },
]

const lines = Array.from({ length: 24 }, (_, i) => `Line ${i + 1}`)

const List = ({ className }: { className: string }) => (
  <ul
    className={`h-[160px] w-[240px] overflow-y-auto rounded-[5px] border border-functional-border-divider py-2 ${className}`}
  >
    {lines.map((line) => (
      <li key={line} className="primary-body2 px-4 py-1">
        {line}
      </li>
    ))}
  </ul>
)

export const Scrollbar: Story = {
  render: () => (
    <StoryLayout
      title="Scrollbar"
      desc="The scrollbar of the CMP Design System: a 4 px rounded thumb on no track. Put the cube-scrollbar class on every element that scrolls (overflow-auto, overflow-y-auto, overflow-x-auto, a textarea); a test fails for a scrolling class list without it (not in story files). Styling the scrollbar turns off macOS's overlay scrollbars, so there the bar is always visible and takes 8 px. The values are placeholders until the design answers, and the Figma keeps 5 px between the thumb and the edge, where this keeps 2 px so the bar costs the content less room."
    >
      <StoryLayout.Section title="Tokens">
        <div className="flex flex-col gap-y-4">
          {tokens.map((token) => (
            <div key={token.variable} className="flex flex-col gap-y-1">
              <p className="primary-body2 font-medium text-functional-text">
                {token.variable}: {token.value}
              </p>
              <p className="primary-body2 text-functional-text-light">
                {token.use}
              </p>
            </div>
          ))}
        </div>
      </StoryLayout.Section>
      <StoryLayout.Section title="On a light surface">
        <div className="flex gap-x-8">
          <div className="flex flex-col gap-y-2">
            <p className="primary-body2 text-functional-text-light">
              cube-scrollbar
            </p>
            <List className="cube-scrollbar bg-scene-white text-functional-text" />
          </div>
          <div className="flex flex-col gap-y-2">
            <p className="primary-body2 text-functional-text-light">
              The browser's own, for comparison
            </p>
            <List className="bg-scene-white text-functional-text" />
          </div>
        </div>
      </StoryLayout.Section>
      <StoryLayout.Section title="On a dark surface">
        <List className="cube-scrollbar bg-functional-text text-scene-white" />
      </StoryLayout.Section>
      <StoryLayout.Section title="Horizontal">
        <div className="cube-scrollbar primary-body3 w-[320px] overflow-x-auto whitespace-pre rounded-[5px] bg-dark-700 px-6 py-4 text-functional-border-darker">
          {'A long line that does not wrap, so the bar runs along the bottom: '.repeat(
            3,
          )}
        </div>
      </StoryLayout.Section>
    </StoryLayout>
  ),
}
