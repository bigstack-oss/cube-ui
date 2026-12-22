import { twMerge } from 'tailwind-merge'
import type { CubeBadgeProps } from './cubeBadgeTypes'
import { badge } from './cubeBadgeStyles'

const lengthOf = (text: string) => {
  if (text.length <= 2) return 'short'
  return text.length === 3 ? 'medium' : 'long'
}

export const CubeBadge = (props: CubeBadgeProps) => {
  const {
    className,
    count,
    max = 999,
    disabled = false,
    'data-testid': testIdProp,
  } = props

  const text = count > max ? `${max}+` : String(count)

  return (
    <span
      className={twMerge(
        badge({ disabled, length: lengthOf(text) }),
        className,
      )}
      data-testid={testIdProp || undefined}
    >
      {text}
    </span>
  )
}
