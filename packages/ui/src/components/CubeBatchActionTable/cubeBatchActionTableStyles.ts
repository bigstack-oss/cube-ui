import { cva } from 'class-variance-authority'

export const batchActionTableRow = cva(undefined, {
  variants: {
    isChecked: {
      true: '[&>td]:bg-table-row-selected [&>td]:hover:bg-table-row-selected-hover',
    },
    isDisabled: {
      true: [
        '[&>td]:bg-white [&>td]:hover:bg-white',
        '[&>td]:text-functional-disable-text',
      ],
    },
  },
})
