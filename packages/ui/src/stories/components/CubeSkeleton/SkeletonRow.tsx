import type { PropsWithChildren } from 'react'
import { SubHeading } from '@internals/components/SubHeading'

export type SkeletonRowProps = PropsWithChildren<{
  title: string
}>

export const SkeletonRow = (props: SkeletonRowProps) => {
  const { children, title } = props

  return (
    <div className="flex items-center gap-x-10">
      <SubHeading className="w-24">{title}</SubHeading>
      {children}
    </div>
  )
}
