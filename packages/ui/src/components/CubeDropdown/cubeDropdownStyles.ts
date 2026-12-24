import { cva } from 'class-variance-authority'

// ====================================
// Dropdown Label Style
// ====================================
export const label = cva('primary-body3 font-semibold text-functional-title')

// ====================================
// Dropdown Skeleton Style
// ====================================
export const skeletonContainer = cva('flex w-full flex-col gap-1')

export const skeletonInput = cva('w-full', {
  variants: {
    size: {
      md: 'h-[38px]',
      sm: 'h-[34px]',
    },
  },
})

// ====================================
// Dropdown Trigger Style
// ====================================
export const triggerContainer = cva(
  'primary-body3 flex w-full items-center justify-between gap-x-3 rounded-[5px] border',
  {
    variants: {
      size: {
        md: 'h-[38px] min-w-[116px] max-w-[360px] px-4 py-[10px]',
        sm: 'h-[34px] min-w-[80px] max-w-[240px] px-3 py-2',
      },
      variant: {
        regular: '',
        withFilter: '',
      },
      dropdownOpen: {
        true: '',
        false: '',
      },
      isSelected: {
        true: '',
        false: '',
      },
      disabled: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      // Regular Dropdown
      {
        variant: 'regular',
        dropdownOpen: false,
        isSelected: false,
        disabled: false,
        class: [
          'hover:border-functional-hover-primary',
          'border-functional-border-divider',
          'text-functional-text-light',
          'bg-white',
        ],
      },
      {
        variant: 'regular',
        dropdownOpen: false,
        isSelected: true,
        disabled: false,
        class: [
          'hover:border-functional-hover-primary',
          'border-functional-border-divider',
          'text-functional-text',
          'bg-white',
        ],
      },
      {
        variant: 'regular',
        dropdownOpen: false,
        isSelected: false,
        disabled: true,
        class: [
          'hover:border-functional-border-divider',
          'border-functional-border-divider',
          'text-functional-disable-text',
          'bg-white',
        ],
      },
      {
        variant: 'regular',
        dropdownOpen: false,
        isSelected: true,
        disabled: true,
        class: [
          'hover:border-functional-border-divider',
          'border-functional-border-divider',
          'text-functional-disable-text',
          'bg-white',
        ],
      },
      {
        variant: 'regular',
        dropdownOpen: true,
        isSelected: false,
        disabled: false,
        class: [
          'border-functional-hover-primary',
          'text-functional-text-light',
          'bg-white',
        ],
      },
      {
        variant: 'regular',
        dropdownOpen: true,
        isSelected: true,
        disabled: false,
        class: [
          'border-functional-hover-primary',
          'text-functional-text',
          'bg-white',
        ],
      },
      // Dropdown with filter
      {
        variant: 'withFilter',
        isSelected: false,
        disabled: false,
        class: [
          'hover:border-dropdown-filter-border',
          'border-dropdown-filter-border',
          'text-functional-text',
          'bg-white',
        ],
      },
      {
        variant: 'withFilter',
        isSelected: true,
        disabled: false,
        class: [
          'hover:border-dropdown-filter-selected-hover-border hover:bg-dropdown-filter-selected-hover-bg',
          'border-dropdown-filter-border',
          'text-dropdown-filter-selected-text',
          'bg-dropdown-filter-selected-bg',
        ],
      },
      {
        variant: 'withFilter',
        isSelected: false,
        disabled: true,
        class: [
          'hover:border-dropdown-filter-disabled-border',
          'border-dropdown-filter-disabled-border',
          'text-functional-disable-text',
          'bg-white',
        ],
      },
      {
        variant: 'withFilter',
        isSelected: true,
        disabled: true,
        class: [
          'hover:border-dropdown-filter-disabled-border',
          'border-dropdown-filter-disabled-border',
          'text-functional-disable-text',
          'bg-secondary-0',
        ],
      },
    ],
  },
)

export const triggerIcon = cva(
  'icon-md shrink-0 transition-transform duration-[var(--cube-duration-base)] motion-reduce:transition-none',
  {
    variants: {
      dropdownOpen: {
        true: 'rotate-180',
        false: 'rotate-0',
      },
      disabled: {
        true: 'text-functional-disable-text',
        false: 'text-functional-text',
      },
    },
  },
)

export const triggerCount = cva('primary-body3', {
  variants: {
    variant: {
      regular: '',
      withFilter: '',
    },
    disabled: {
      true: '',
      false: '',
    },
  },
  compoundVariants: [
    {
      variant: 'regular',
      disabled: true,
      class: 'text-functional-disable-text',
    },
    {
      variant: 'regular',
      disabled: false,
      class: 'text-functional-text-light',
    },
    {
      variant: 'withFilter',
      disabled: true,
      class: 'text-functional-disable-text',
    },
    {
      variant: 'withFilter',
      disabled: false,
      class: 'text-dropdown-filter-selected-text',
    },
  ],
})

// The trigger button covers the whole box (`after:inset-0`), so a click
// anywhere opens the menu; the clear button sits above it.
export const triggerButton = cva(
  "flex min-w-0 flex-1 items-center gap-x-3 text-left after:absolute after:inset-0 after:rounded-[5px] after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-functional-hover-primary",
)

export const triggerClearWrap = cva('relative z-[1] flex shrink-0 items-center')

export const triggerClearButton = cva('icon-md text-functional-text-light')

// ====================================
// Dropdown Menu Style
// ====================================
export const menu = cva(
  [
    'cube-scrollbar z-10 overflow-y-auto rounded-[5px] border bg-white py-2',
    'shadow-xs',
  ],
  {
    variants: {
      size: {
        md: 'max-h-[min(442px,var(--cube-floating-max-height,442px))] min-w-[116px] max-w-[360px]',
        sm: 'max-h-[min(390px,var(--cube-floating-max-height,390px))] min-w-[80px] max-w-[240px]',
      },
      dropdownOpen: { false: 'invisible' },
    },
  },
)

// ====================================
// Dropdown Filter Style
// ====================================
export const filterContainer = cva('relative flex shrink-0 items-center', {
  variants: {
    size: {
      md: '',
      sm: '',
    },
    type: {
      radio: '',
      checkbox: '',
    },
  },
  compoundVariants: [
    { size: 'md', type: 'radio', class: 'px-[24px] py-[10px]' },
    { size: 'md', type: 'checkbox', class: 'px-[22px] py-[11px]' },
    { size: 'sm', type: 'radio', class: 'px-[24px] py-[9px]' },
    { size: 'sm', type: 'checkbox', class: 'px-[16px] py-[9.5px]' },
  ],
})

export const filterInput = cva([
  'primary-body2 w-full rounded-[5px] px-4 py-[7px] outline-none',
  'bg-dropdown-filter-search-bg text-functional-text placeholder:text-functional-text-light',
])

export const filterIcon = cva(
  'icon-md absolute shrink-0 text-functional-text',
  {
    variants: {
      size: {
        md: '',
        sm: '',
      },
      type: {
        radio: '',
        checkbox: '',
      },
    },
    compoundVariants: [
      { size: 'md', type: 'radio', class: 'right-[40px]' },
      { size: 'md', type: 'checkbox', class: 'right-[38px]' },
      { size: 'sm', type: 'radio', class: 'right-[40px]' },
      { size: 'sm', type: 'checkbox', class: 'right-[32px]' },
    ],
  },
)

// ====================================
// Dropdown Item Style
// ====================================
// The option that the keyboard is on: the hover color, plus an outline so it
// shows without a pointer.
const activeOption =
  'bg-functional-hover-grey outline outline-2 -outline-offset-2 outline-functional-hover-primary'

export const itemRadio = cva(
  'cursor-pointer truncate text-functional-text hover:bg-functional-hover-grey',
  {
    variants: {
      size: {
        md: 'primary-body3',
        sm: 'primary-body4',
      },
      variant: {
        regular: '',
        withFilter: '',
      },
      isSelected: {
        true: 'font-semibold',
      },
      isActive: {
        true: activeOption,
      },
      disabled: {
        true: 'cursor-default text-functional-disable-text hover:bg-white',
      },
    },
    compoundVariants: [
      { size: 'md', variant: 'regular', class: 'px-[24px] py-[10px]' },
      { size: 'md', variant: 'withFilter', class: 'px-[24px] py-[10px]' },
      { size: 'sm', variant: 'regular', class: 'px-[24px] py-[9px]' },
      { size: 'sm', variant: 'withFilter', class: 'px-[24px] py-[9px]' },
    ],
  },
)

export const itemCheckbox = cva(
  'cursor-pointer truncate text-functional-text hover:bg-functional-hover-grey',
  {
    variants: {
      size: {
        md: 'primary-body3',
        sm: 'primary-body4',
      },
      variant: {
        regular: '',
        withFilter: '',
      },
      isSelected: {
        true: 'font-semibold',
      },
      isActive: {
        true: activeOption,
      },
      disabled: {
        true: 'cursor-default text-functional-disable-text hover:bg-white',
      },
    },
    compoundVariants: [
      { size: 'md', variant: 'regular', class: 'px-[22px] py-[11px]' },
      { size: 'md', variant: 'withFilter', class: 'px-[22px] py-[11px]' },
      { size: 'sm', variant: 'regular', class: 'px-[16px] py-[9.5px]' },
      { size: 'sm', variant: 'withFilter', class: 'px-[16px] py-[9.5px]' },
    ],
  },
)

export const itemNoData = cva('text-functional-text', {
  variants: {
    // The row is announced as the active option, so it shows it too. It cannot
    // be chosen, so it has no hover color to match.
    isActive: {
      true: 'outline outline-2 -outline-offset-2 outline-functional-hover-primary',
    },
    size: {
      md: 'primary-body3',
      sm: 'primary-body4',
    },
    type: {
      radio: '',
      checkbox: '',
    },
  },
  compoundVariants: [
    { size: 'md', type: 'radio', class: 'px-[24px] py-[10px]' },
    { size: 'md', type: 'checkbox', class: 'px-[22px] py-[11px]' },
    { size: 'sm', type: 'radio', class: 'px-[24px] py-[9px]' },
    { size: 'sm', type: 'checkbox', class: 'px-[16px] py-[9.5px]' },
  ],
})
