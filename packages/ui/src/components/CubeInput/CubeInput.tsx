import {
  cloneElement,
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type MouseEvent,
} from 'react'
import { twMerge } from 'tailwind-merge'
import { MonochromeWarningFilled } from '@icons'
import type { CubeTestIdProps } from '@shared-types/test-id-types'
import { testIdOf } from '@utils/testId'
import type { SvgElement } from '../CubeIcon'
import { CubeInputSkeleton } from './CubeInputSkeleton'
import {
  footer,
  input,
  customIcon as customIconStyles,
  trailingButton as trailingButtonStyles,
  trailingSlot,
} from './cubeInputStyles'

/** A button in the input's trailing slot, such as a show / hide password toggle. */
export type CubeInputTrailingButton = {
  /** The icon shown; it is styled like `trailingIcon` and hidden from screen readers. */
  icon: SvgElement
  /** The button's accessible name; say what it does ("Show Password"). */
  label: string
  onClick: (event: MouseEvent<HTMLButtonElement>) => void
  'data-testid'?: string
}

export type CubeInputProps = InputHTMLAttributes<HTMLInputElement> & {
  /**
   * @default false
   */
  isLoading?: boolean
  label?: string
  tooltip?: React.ReactNode
  helpMessage?: string
  errorMessage?: string | boolean
  /** A decorative icon at the trailing edge. */
  trailingIcon?: SvgElement
  /** A button at the trailing edge, used instead of `trailingIcon`. It is disabled with the input. */
  trailingButton?: CubeInputTrailingButton
} & CubeTestIdProps

export const CubeInput = Object.assign(
  forwardRef<HTMLInputElement, CubeInputProps>((props: CubeInputProps, ref) => {
    const {
      className,
      required = false,
      isLoading = false,
      label,
      tooltip,
      helpMessage,
      errorMessage,
      trailingIcon,
      trailingButton,
      disabled,
      ...restProps
    } = props

    const defaultId = useId()
    const inputId = restProps.id || defaultId
    const footerId = useId()

    const isError = !!errorMessage && typeof errorMessage === 'string'
    const hasFooter = !!helpMessage || isError
    const hasIcon = !!trailingIcon || !!trailingButton
    const describedBy =
      [restProps['aria-describedby'], hasFooter ? footerId : undefined]
        .filter(Boolean)
        .join(' ') || undefined

    const renderLabel = () => {
      if (!label && !tooltip) return null

      if (isLoading) return <CubeInputSkeleton type="label" />

      return (
        <div className="primary-body2 flex items-center space-x-1">
          <label
            htmlFor={inputId}
            className="font-semibold text-functional-title"
          >
            {label}
          </label>
          {required && <span className="text-status-negative">*</span>}
          {tooltip}
        </div>
      )
    }

    const renderIcon = () => {
      if (isLoading) return null

      const errorIcon = (() => {
        if (!isError) return null

        return (
          <MonochromeWarningFilled
            className="icon-md text-status-negative"
            aria-hidden
          />
        )
      })()

      const styleIcon = (icon: SvgElement) =>
        cloneElement(icon, {
          className: twMerge(
            icon.props.className,
            // Overrides icon size, color, and cursor style within the input.
            customIconStyles({ disabled }),
          ),
        })

      const customIcon = (() => {
        if (trailingButton) {
          const { icon, label: buttonLabel, onClick } = trailingButton
          return (
            <button
              type="button"
              aria-label={buttonLabel}
              aria-controls={inputId}
              disabled={disabled}
              onClick={onClick}
              data-testid={trailingButton['data-testid'] || undefined}
              className={trailingButtonStyles()}
            >
              {cloneElement(styleIcon(icon), { 'aria-hidden': true })}
            </button>
          )
        }

        if (!trailingIcon) return null

        return styleIcon(trailingIcon)
      })()

      return (
        <span className={trailingSlot({ hasButton: !!trailingButton })}>
          {errorIcon}
          {customIcon}
        </span>
      )
    }

    const renderInput = () => {
      if (isLoading) return <CubeInputSkeleton type="input" />

      return (
        <input
          {...restProps}
          data-testid={restProps['data-testid'] || undefined}
          id={inputId}
          aria-invalid={isError || restProps['aria-invalid']}
          aria-describedby={describedBy}
          ref={ref}
          disabled={disabled}
          className={twMerge(input({ isError, disabled, hasIcon }), className)}
          required={required}
        />
      )
    }

    const renderFooter = () => {
      if (!hasFooter) return null

      if (isLoading) return <CubeInputSkeleton type="footer" />

      return (
        <div
          id={footerId}
          className={twMerge(footer({ isError }))}
          data-testid={testIdOf(
            restProps['data-testid'],
            isError ? 'error' : 'help',
          )}
        >
          {isError ? errorMessage : helpMessage}
        </div>
      )
    }

    return (
      <div className="flex min-w-[202px] flex-col gap-1">
        {renderLabel()}
        <div className="flex flex-col gap-1.5">
          <div className="relative flex items-center">
            {renderInput()}
            {renderIcon()}
          </div>
          {renderFooter()}
        </div>
      </div>
    )
  }),
  { Skeleton: CubeInputSkeleton },
)

CubeInput.displayName = 'CubeInput'
