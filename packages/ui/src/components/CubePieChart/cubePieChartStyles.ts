import { cva } from 'class-variance-authority'

export const chart = cva(
  'flex flex-wrap items-center justify-center gap-y-3 px-5 py-3',
  {
    variants: {
      // More than 12 items need a third legend column; put the legend under
      // the pie instead of beside it.
      layout: {
        row: 'flex-row',
        column: 'flex-col',
      },
    },
    defaultVariants: {
      layout: 'row',
    },
  },
)

/**
 * The width is set to `380px` to ensure Canvas has enough space for tooltip
 * rendering, especially to prevent content (e.g., long instance IDs) from
 * being clipped. It is a workaround until a more flexible layout is
 * implemented.
 */
export const canvas = cva('h-[220px] w-[380px] shrink-0')

export const legend = cva('grid grid-flow-col grid-rows-6 gap-x-9')

export const legendItem = cva(
  'grid w-full grid-cols-4 items-center gap-2 px-2 py-[6px] text-left',
  {
    variants: {
      isBlur: {
        true: 'opacity-30',
        false: '',
      },
    },
    defaultVariants: {
      isBlur: false,
    },
  },
)

export const legendName = cva('col-span-3 flex items-center gap-1')

export const legendDot = cva('size-[6px] rounded-full')

export const legendLabel = cva('primary-body5 text-functional-text')

export const legendValue = cva(
  'primary-body3 col-span-1 text-right font-medium text-functional-text',
)

export const empty = cva('flex w-full flex-col items-center px-4 py-6')

export const emptyIcon = cva('icon-xl m-2.5 text-functional-text')

export const emptyText = cva('primary-body2 text-functional-text-light')

export const skeleton = cva('flex items-center justify-center gap-11 px-5 py-3')

export const skeletonPie = cva('size-[220px] shrink-0 rounded-full')

export const skeletonLegend = cva('grid grid-cols-4 gap-x-9')

export const skeletonItem = cva(
  'grid h-[30px] w-[143px] grid-cols-3 items-center gap-2 px-2 py-[6px]',
)

export const skeletonName = cva('col-span-2 flex items-center gap-1')
