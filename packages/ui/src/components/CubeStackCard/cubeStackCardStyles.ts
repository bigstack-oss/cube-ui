import { cva } from 'class-variance-authority'

export const stackCard = cva([
  'flex w-full flex-col gap-3 rounded-[5px] bg-scene-background p-6',
  'border-l-[5px] border-l-secondary',
  'border-r border-r-functional-border-divider',
  'border-y border-y-functional-border-divider',
  'shadow-xs',
])
