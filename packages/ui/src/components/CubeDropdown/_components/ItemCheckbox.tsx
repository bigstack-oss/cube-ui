import { twMerge } from 'tailwind-merge'
import { CubeCheckbox } from '../../CubeCheckbox/CubeCheckbox'
import type {
  CubeCheckboxColor,
  CubeCheckboxLabelSize,
} from '../../CubeCheckbox/cubeCheckboxTypes'
import type {
  CubeDropdownSize,
  CubeDropdownVariant,
} from '../cubeDropdownTypes'
import { itemCheckbox } from '../cubeDropdownStyles'

type ItemCheckboxProps = {
  id: string
  isActive: boolean
  /**
   * @default false
   */
  isDark?: boolean
  size: CubeDropdownSize
  variant: CubeDropdownVariant
  label: string
  onClick: () => void
  isSelected: boolean
  disabled: boolean
  testId?: string
  testKey?: string
}

export const ItemCheckbox = (props: ItemCheckboxProps) => {
  const {
    id,
    isActive,
    isDark = false,
    size,
    variant,
    label,
    onClick,
    isSelected,
    disabled,
    testId,
    testKey,
  } = props

  const getColor = (): CubeCheckboxColor => {
    if (variant === 'regular') {
      return isDark ? 'primary-dark' : 'primary'
    } else {
      return isDark ? 'secondary-dark' : 'secondary'
    }
  }

  const getLabelSize = (): CubeCheckboxLabelSize => {
    return size === 'md' ? 'sm' : 'xs'
  }

  return (
    // The row is the option and takes the click. Its checkbox only shows the
    // state, so it is inert: no second tab stop, nothing announced twice.
    <div
      id={id}
      role="option"
      aria-selected={isSelected}
      aria-disabled={disabled || undefined}
      aria-label={label}
      className={twMerge(
        itemCheckbox({ size, variant, isSelected, disabled, isActive }),
      )}
      data-testid={testId}
      data-key={testId ? testKey : undefined}
      onClick={onClick}
    >
      <div inert>
        <CubeCheckbox
          label={label}
          labelClassName="truncate"
          disabled={disabled}
          checked={isSelected}
          onChange={() => {}}
          color={getColor()}
          labelSize={getLabelSize()}
        />
      </div>
    </div>
  )
}
