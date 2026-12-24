import type { JSX } from 'react'
import { twMerge } from 'tailwind-merge'
import { MonochromeNotification } from '@icons'

type OverflowMenuTriggerProps = JSX.IntrinsicElements['button'] & {
  'aria-label': string
}

/**
 * An icon-only trigger. It passes every prop to its `<button>`, since
 * `CubeOverflowMenu` adds the ones that describe the menu.
 */
export const OverflowMenuTrigger = (props: OverflowMenuTriggerProps) => {
  return (
    <button
      type="button"
      {...props}
      className={twMerge(
        'group flex size-[34px] items-center justify-center',
        'cursor-pointer rounded-[5px]',
        'transition-colors duration-[var(--cube-duration-fast)] hover:bg-functional-hover-secondary motion-reduce:transition-none',
      )}
    >
      <MonochromeNotification
        aria-hidden
        className="icon-md text-primary group-hover:text-functional-hover-primary"
      />
    </button>
  )
}
