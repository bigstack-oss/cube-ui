import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { StoryLayout } from '@internals/components/StoryLayout/StoryLayout'

const meta: Meta = {
  title: 'Design Tokens/Motion',
}

export default meta

type Story = StoryObj

// The class of each token is written out in full, so Tailwind finds it.
const durations = [
  {
    name: 'fast',
    variable: '--cube-duration-fast',
    value: '100ms',
    use: 'A color or a state changes: hover, checked, pressed.',
    motionClass: 'duration-[var(--cube-duration-fast)]',
  },
  {
    name: 'base',
    variable: '--cube-duration-base',
    value: '200ms',
    use: 'Something moves or changes size: a chevron turns, a panel opens.',
    motionClass: 'duration-[var(--cube-duration-base)]',
  },
  {
    name: 'slow',
    variable: '--cube-duration-slow',
    value: '300ms',
    use: 'A large surface changes: a panel slides, an area resizes.',
    motionClass: 'duration-[var(--cube-duration-slow)]',
  },
]

const easings = [
  {
    name: 'ease-out',
    variable: '--cube-ease-out',
    value: 'cubic-bezier(0, 0, 0.2, 1)',
    use: 'Something appears or enters.',
    motionClass: 'ease-[var(--cube-ease-out)]',
  },
  {
    name: 'ease-in-out',
    variable: '--cube-ease-in-out',
    value: 'cubic-bezier(0.4, 0, 0.2, 1)',
    use: 'Something moves from one place to another. The default of `transition-*`.',
    motionClass: 'ease-[var(--cube-ease-in-out)]',
  },
]

/** A bar that slides along its track each time it is clicked. */
const Demo = ({ motionClass }: { motionClass: string }) => {
  const [isMoved, setIsMoved] = useState(false)

  return (
    <button
      type="button"
      aria-label="Play"
      className="h-[24px] w-[200px] rounded-[5px] bg-functional-hover-grey p-[3px] text-left"
      onClick={() => setIsMoved((was) => !was)}
    >
      <span
        className={`block h-[18px] w-[40px] rounded-[3px] bg-primary transition-transform motion-reduce:transition-none ${motionClass} ${isMoved ? 'translate-x-[152px]' : ''}`}
      />
    </button>
  )
}

type Token = (typeof durations)[number]

const TokenRow = ({
  token,
  demoClass,
}: {
  token: Token
  demoClass: string
}) => (
  <div className="flex items-center gap-x-6">
    <div className="flex w-[360px] flex-col gap-y-1">
      <p className="primary-body2 font-medium text-functional-text">
        {token.name}
      </p>
      <p className="primary-body2 text-functional-text-light">
        {token.variable}: {token.value}
      </p>
      <p className="primary-body2 text-functional-text-light">{token.use}</p>
    </div>
    <Demo motionClass={demoClass} />
  </div>
)

export const Motion: Story = {
  render: () => (
    <StoryLayout
      title="Motion"
      desc="How long things move, and how they ease. The same in every theme. Use them as arbitrary values, such as duration-[var(--cube-duration-base)], with motion-reduce:transition-none beside every transition so a user who asked for less motion gets the final state at once. The values are placeholders until the design answers."
    >
      <StoryLayout.Section title="Durations">
        <div className="flex flex-col gap-y-6">
          {durations.map((token) => (
            <TokenRow
              key={token.name}
              token={token}
              demoClass={`ease-[var(--cube-ease-in-out)] ${token.motionClass}`}
            />
          ))}
        </div>
      </StoryLayout.Section>
      <StoryLayout.Section title="Easings">
        <div className="flex flex-col gap-y-6">
          {easings.map((token) => (
            <TokenRow
              key={token.name}
              token={token}
              demoClass={`duration-[var(--cube-duration-slow)] ${token.motionClass}`}
            />
          ))}
        </div>
      </StoryLayout.Section>
    </StoryLayout>
  ),
}
