import type { ReactNode } from 'react'

type BadgeRowProps = {
  title: string
  children: ReactNode
}

export const BadgeRow = (props: BadgeRowProps) => {
  const { title, children } = props

  return (
    <div className="flex items-center gap-x-8">
      <p className="primary-body2 w-[120px] shrink-0 text-functional-text">
        {title}
      </p>
      <div className="flex items-center gap-x-4">{children}</div>
    </div>
  )
}
