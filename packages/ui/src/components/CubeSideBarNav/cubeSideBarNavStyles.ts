import { cva } from 'class-variance-authority'

export const nav = cva('flex w-full flex-col', {
  variants: {
    tone: {
      light: 'bg-scene-white text-functional-text',
      dark: 'bg-functional-text text-scene-white',
    },
  },
})

/**
 * A block of options, split from the next by a line.
 */
export const section = cva('py-4 [&:not(:last-child)]:border-b', {
  variants: {
    tone: {
      light: 'border-functional-border-divider',
      dark: 'border-functional-border-darker',
    },
  },
})

export const option = cva(
  [
    'secondary-body2 flex w-full items-center gap-[10px] px-[22px] py-[7px]',
    'cursor-pointer text-left transition-colors',
    'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-300',
  ],
  {
    variants: {
      tone: { light: '', dark: '' },
      // `top` is an area, `sub` a page in a group, `subParent` a page that
      // opens a list beside it, `picker` the row that opens a list beside it.
      variant: { top: '', sub: '', subParent: '', picker: '' },
      isCurrent: { true: 'font-semibold', false: 'font-medium' },
    },
    compoundVariants: [
      {
        tone: 'dark',
        isCurrent: false,
        class: 'text-scene-white hover:bg-functional-text-light',
      },
      {
        tone: 'light',
        isCurrent: false,
        class: 'text-functional-text hover:bg-side-bar-nav-hover',
      },
      // The light tone's current area follows the theme: a tint with primary
      // text in CubeCOS, a solid primary fill with white text in CubeCMP.
      {
        tone: 'light',
        variant: ['top', 'picker'],
        isCurrent: true,
        class: 'bg-side-bar-nav-current text-side-bar-nav-current-text',
      },
      {
        tone: 'dark',
        variant: ['top', 'picker'],
        isCurrent: true,
        class: 'bg-primary text-scene-white',
      },
      {
        variant: ['sub', 'subParent'],
        isCurrent: true,
        class: 'bg-primary-100 text-functional-text',
      },
    ],
  },
)

/**
 * Keeps the labels of every kind of row on one line, whether or not it has an
 * icon.
 */
export const optionLeading = cva(
  'flex size-[18px] shrink-0 items-center justify-center',
)

export const optionLabel = cva('min-w-0 flex-1 break-words')
