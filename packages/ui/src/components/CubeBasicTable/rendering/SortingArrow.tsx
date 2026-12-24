import { MonochromeArrowDown, MonochromeArrowsSwitchVertical01 } from '@icons'
import { cva } from 'class-variance-authority'
import type { ClassValue } from 'class-variance-authority/types'
import { twMerge } from 'tailwind-merge'
import type { SortDirection } from '../sorting/sortingUtils'

export type SortingArrowProps = {
  direction: SortDirection
}

const arrow = cva(
  [
    'icon-md',
    // The header button around the arrow carries the hover.
    'text-functional-text-light group-hover/sort:text-functional-hover-primary',
  ],
  {
    variants: {
      direction: {
        ascending: 'rotate-180',
        descending: 'rotate-0',
      } satisfies Record<NonNullable<SortDirection>, ClassValue>,
      isSelected: {
        true: 'text-functional-text transition-transform duration-[var(--cube-duration-base)] motion-reduce:transition-none',
      },
    },
  },
)

/** Decorative: the header's button does the sorting and `aria-sort` states the order. */
export const SortingArrow = (props: SortingArrowProps) => {
  const { direction } = props

  const Icon = !direction
    ? MonochromeArrowsSwitchVertical01
    : MonochromeArrowDown

  return (
    <Icon
      className={twMerge(
        arrow({
          direction,
          isSelected: !!direction,
        }),
      )}
      aria-hidden
    />
  )
}
