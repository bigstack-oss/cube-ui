import {
  type ButtonHTMLAttributes,
  type MouseEvent,
  useContext,
  useId,
  useRef,
} from 'react'
import { twMerge } from 'tailwind-merge'
import { MonochromeChevronDown, MonochromeXSmall } from '@icons'
import { useCubeUiTranslation } from '@i18n/useCubeUiTranslation'
import { testIdOf } from '@utils/testId'
import { CubeDropdownContext } from './cubeDropdownContext'
import {
  triggerButton,
  triggerClearButton,
  triggerClearWrap,
  triggerContainer,
  triggerCount,
  triggerIcon,
} from './cubeDropdownStyles'

export type CubeDropdownTriggerProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'disabled'
> & {
  children?: string
  placeholder?: string
}

export const CubeDropdownTrigger = (props: CubeDropdownTriggerProps) => {
  const { children, placeholder, className } = props

  const {
    dropdownOpen,
    toggleDropdownOpen,
    floatingProps,
    size,
    type,
    variant,
    selectedItems,
    disabled,
    onClearSelection,
    labelId,
    testId,
  } = useContext(CubeDropdownContext)

  const { t } = useCubeUiTranslation()

  const triggerRef = useRef<HTMLButtonElement>(null)

  const triggerId = useId()

  const isSelected = selectedItems.length > 0

  const placeholderText = placeholder ?? t('component.dropdown.choose')

  const displayText = isSelected ? children : placeholderText

  const renderSelectedItemCount = () => {
    if (type === 'radio' || !isSelected) return null
    return (
      <p className={twMerge(triggerCount({ variant, disabled }), 'shrink-0')}>
        {`(${selectedItems.length})`}
      </p>
    )
  }

  const renderClearButton = () => {
    const handleClearClick = (e: MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation()
      onClearSelection?.()
      // The clear button goes away with the selection; keep focus on the trigger.
      triggerRef.current?.focus()
    }

    // A disabled dropdown shows no clear button, as before (its icon was hidden).
    if (
      type === 'checkbox' &&
      variant === 'withFilter' &&
      isSelected &&
      !disabled
    )
      return (
        <button
          type="button"
          className={triggerClearWrap()}
          aria-label={t('component.dropdown.clear')}
          data-testid={testIdOf(testId, 'clear')}
          onClick={handleClearClick}
        >
          <MonochromeXSmall className={triggerClearButton()} aria-hidden />
        </button>
      )

    return null
  }

  // The box is a <div>, so the clear button is not nested in the trigger
  // button. Both are inside the anchor, so a clear does not count as an
  // outside click.
  return (
    <div
      ref={floatingProps.anchorRef}
      className={twMerge(
        triggerContainer({
          size,
          variant,
          dropdownOpen,
          isSelected,
          disabled,
        }),
        'relative gap-x-2',
        className,
      )}
    >
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        // Named by the label, then its own text: "Fruit Banana".
        aria-labelledby={labelId ? `${labelId} ${triggerId}` : undefined}
        disabled={disabled}
        data-testid={testIdOf(testId, 'trigger')}
        onClick={toggleDropdownOpen}
        className={triggerButton()}
      >
        <span className="w-full truncate">{displayText}</span>
        {renderSelectedItemCount()}
      </button>
      {renderClearButton()}
      <MonochromeChevronDown
        className={twMerge(triggerIcon({ dropdownOpen, disabled }))}
        aria-hidden
      />
    </div>
  )
}
