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
    'cursor-pointer text-left transition-colors duration-[var(--cube-duration-fast)] motion-reduce:transition-none',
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

// The motion of a group opening and closing: `base` duration with `ease-out`
// (the motion tokens, placeholders until the design answers).
// `motion-reduce` turns the motion off, so the group then opens and closes at
// once. A transition does not run on the first render, so a group that starts
// open is simply open.

/**
 * The region of a group. Its one row of the grid is 0fr when closed and 1fr
 * when open, so its height goes between nothing and the height of the pages
 * without measuring them.
 */
export const groupRegion = cva(
  'grid transition-[grid-template-rows] duration-[var(--cube-duration-base)] ease-[var(--cube-ease-out)] motion-reduce:transition-none',
  {
    variants: {
      isExpanded: {
        true: 'grid-rows-[1fr]',
        false: 'grid-rows-[0fr]',
      },
    },
  },
)

/** The pages of a group: clipped, so they are cut off as the region shrinks. */
export const groupPages = cva('min-h-0 overflow-hidden')

/** The chevron of a group header: one icon, turned half a turn when open. */
export const groupChevron = cva(
  'size-4 shrink-0 transition-transform duration-[var(--cube-duration-base)] ease-[var(--cube-ease-out)] motion-reduce:transition-none',
  {
    variants: {
      isExpanded: {
        true: 'rotate-180',
        false: '',
      },
    },
  },
)
