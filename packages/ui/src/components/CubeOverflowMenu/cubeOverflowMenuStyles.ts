import { cva } from 'class-variance-authority'

export const menu = cva([
  'z-10 flex max-h-[min(442px,var(--cube-floating-max-height,442px))] flex-col overflow-hidden',
  'rounded-[5px] border border-functional-border-divider bg-scene-white',
  'shadow-xs',
])

/**
 * The menu content, which scrolls once the menu reaches its maximum height.
 */
export const menuList = cva('cube-scrollbar min-h-0 overflow-y-auto py-2')

/**
 * Pinned below the list, so it stays visible while the list scrolls.
 */
export const menuFooter = cva(
  'shrink-0 border-t border-functional-border-divider py-2',
)

/**
 * Pinned above the list, so the field stays visible while the list scrolls.
 */
export const menuSearch = cva(
  'relative flex shrink-0 items-center border-b border-functional-border-divider px-6 py-2.5',
)

// The border shows hover and focus, as in CubeInput and CubeSearchBar.
export const menuSearchInput = cva([
  'primary-body2 h-[34px] w-full rounded-[5px] border border-transparent py-[7px] pl-4 pr-10',
  'bg-dropdown-filter-search-bg text-functional-text placeholder:text-functional-text-light',
  'outline-none hover:border-functional-hover-primary focus:border-functional-hover-primary',
])

export const menuSearchIcon = cva(
  'icon-md pointer-events-none absolute right-[34px] shrink-0 text-functional-text',
)

/**
 * The part that holds the list and the footer, once the search field takes the
 * menu's own role away from the outer element.
 */
export const menuBody = cva('flex min-h-0 flex-col')

export const menuTitle = cva(
  'primary-body4 truncate px-[22px] pb-1 pt-2 text-functional-text-light',
)

export const itemContainer = cva(
  [
    'flex items-center gap-x-1',
    'min-w-40 max-w-[360px] px-6',
    'bg-transparent transition-colors duration-[var(--cube-duration-fast)] motion-reduce:transition-none',
    // Inside the item, since the menu clips what goes past its edge.
    '-outline-offset-2',
  ],
  {
    variants: {
      isClickable: {
        true: 'cursor-pointer',
        false: 'cursor-default',
      },
      disabled: {
        true: 'group cursor-default',
        false: 'hover:bg-functional-hover-grey',
      },
    },
  },
)

export const skeletonItem = cva([
  'flex items-center gap-x-1',
  'min-w-40 max-w-[360px] px-6',
])

const slot = [
  'flex shrink-0 items-center gap-x-3.5 self-stretch',
  'text-functional-text group-[.group]:text-functional-disable-text',
]

export const itemLeading = cva([...slot, 'pr-[11px]'])

export const itemTrailing = cva([...slot, 'pl-2.5'])

export const itemText = cva(
  'flex grow flex-col justify-center gap-y-0.5 overflow-hidden py-[7px]',
)

export const itemTitle = cva(
  'primary-body3 truncate text-functional-title group-[.group]:text-functional-disable-text',
)

export const itemSubText = cva(
  'primary-body5 truncate text-functional-text-light group-[.group]:text-functional-disable-text',
)
