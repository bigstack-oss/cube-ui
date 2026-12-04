import { cva } from 'class-variance-authority'

export const track = cva(
  'flex h-[20px] w-9 items-center rounded-full border border-transparent transition-colors',
  {
    variants: {
      checked: {
        true: 'bg-toggle-checked',
        false: 'bg-functional-disable-text',
      },
      disabled: {
        false: 'cursor-pointer',
        true: 'cursor-default',
      },
    },
    compoundVariants: [
      // Not disabled
      {
        checked: true,
        disabled: false,
        className: 'hover:bg-toggle-checked-hover',
      },
      {
        checked: false,
        disabled: false,
        className: 'hover:bg-grey-400',
      },
      // Disabled
      {
        checked: true,
        disabled: true,
        className:
          'border-toggle-checked-disabled-border bg-toggle-checked-disabled',
      },
      {
        checked: false,
        disabled: true,
        className: 'border-functional-disable bg-grey-150',
      },
    ],
  },
)

export const thumb = cva(
  'size-[18px] rounded-full bg-scene-white shadow-[0_0_2px_0_rgba(0,0,0,0.2)] transition-transform',
  {
    variants: {
      checked: {
        true: 'translate-x-4',
        false: 'translate-x-0',
      },
    },
  },
)

export const label = cva('primary-body4 text-functional-text', {
  variants: {
    disabled: {
      false: 'cursor-pointer',
      true: 'cursor-default',
    },
  },
})
