import { twMerge } from 'tailwind-merge'
import type {
  CubeDropdownSize,
  CubeDropdownVariant,
} from '../cubeDropdownTypes'
import { itemRadio } from '../cubeDropdownStyles'

type ItemRadioProps = {
  id: string
  isActive: boolean
  size: CubeDropdownSize
  variant: CubeDropdownVariant
  label: string
  onClick: () => void
  isSelected: boolean
  disabled: boolean
  testId?: string
  testKey?: string
}

export const ItemRadio = (props: ItemRadioProps) => {
  const {
    id,
    isActive,
    size,
    variant,
    label,
    onClick,
    isSelected,
    disabled,
    testId,
    testKey,
  } = props
  return (
    <div
      id={id}
      role="option"
      aria-selected={isSelected}
      aria-disabled={disabled || undefined}
      className={twMerge(
        itemRadio({ size, variant, isSelected, disabled, isActive }),
      )}
      data-testid={testId}
      data-key={testKey}
      onClick={onClick}
    >
      {label}
    </div>
  )
}
