import { cva } from 'class-variance-authority'

export const container = cva(
  // `relative` keeps the visually hidden input inside the label.
  'primary-body2 relative inline-flex w-fit cursor-pointer items-start gap-x-2',
  {
    variants: {
      disabled: {
        true: 'cursor-default',
      },
    },
  },
)

export const iconWrap = cva(
  [
    'shrink-0 rounded-full p-0.5',
    'peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-functional-hover-primary',
    'text-functional-border-darker transition-colors duration-[var(--cube-duration-fast)] peer-hover:text-functional-hover-primary motion-reduce:transition-none',
  ],
  {
    variants: {
      isSelected: {
        true: 'text-primary',
      },
      disabled: {
        true: 'text-functional-disable-text peer-hover:text-functional-disable-text',
      },
    },
  },
)

export const label = cva('max-w-[152px] break-words text-functional-text', {
  variants: {
    disabled: {
      true: 'text-functional-disable-text',
    },
  },
})
