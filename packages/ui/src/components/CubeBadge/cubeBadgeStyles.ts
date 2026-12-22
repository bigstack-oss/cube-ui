import { cva } from 'class-variance-authority'

// The design pads a badge by how many characters it holds: 2.5px for one or
// two, 3.5px for three, 4px for four (`999+`).
export const badge = cva(
  'secondary-body7 inline-flex h-4 min-w-4 shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] font-extrabold',
  {
    variants: {
      disabled: {
        false: 'bg-secondary text-badge-text',
        true: 'bg-secondary-150 text-badge-disabled-text',
      },
      length: {
        short: 'px-[2.5px]',
        medium: 'px-[3.5px]',
        long: 'px-1',
      },
    },
    defaultVariants: {
      disabled: false,
      length: 'short',
    },
  },
)
