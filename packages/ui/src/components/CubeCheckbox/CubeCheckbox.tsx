import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
} from 'react'
import { twMerge } from 'tailwind-merge'
import {
  MonochromeCheckbox as CheckboxUnselected,
  MonochromeCheckboxCheckedFilled as CheckboxSelected,
  MonochromeCheckboxUndeterminateFilled as CheckboxIndeterminate,
} from '@icons'
import type { CubeCheckboxProps } from './cubeCheckboxTypes'
import { container, iconWrap, label as labelStyles } from './cubeCheckboxStyles'
import { CubeCheckboxSkeleton } from './CubeCheckboxSkeleton'
import { CubeCheckboxGrid } from './CubeCheckboxGrid'

export const CubeCheckbox = (props: CubeCheckboxProps) => {
  const {
    containerClassName,
    color = 'primary',
    label,
    labelSize = 'md',
    labelClassName,
    id,
    defaultChecked = false,
    checked: controlledChecked,
    onChange: onControlledCheckedChange,
    disabled,
    isLoading = false,
    ref,
    'data-testid': testId,
    'data-key': testKey,
    ...restProps
  } = props

  const [uncontrolledChecked, setUncontrolledChecked] = useState<
    boolean | null
  >(defaultChecked)

  const isControlled = controlledChecked !== undefined

  const effectiveChecked = isControlled
    ? controlledChecked
    : uncontrolledChecked

  const isIndeterminate = effectiveChecked === null

  // `indeterminate` has no HTML attribute, only a DOM property, so it is set
  // here. It reports the checkbox as partially checked ("mixed"). It runs
  // after every render: the input is remounted after the loading skeleton.
  const inputRef = useRef<HTMLInputElement | null>(null)
  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = isIndeterminate
  })

  // Stable, so React does not detach and reattach the ref on every render.
  const setInputRef = useCallback(
    (node: HTMLInputElement | null) => {
      inputRef.current = node
      if (ref) ref.current = node
    },
    [ref],
  )

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) {
      setUncontrolledChecked(event.target.checked)
    }
    onControlledCheckedChange?.(event)
    // A click clears `indeterminate`. If the parent keeps `null`, nothing
    // re-renders to set it again, so restore it here.
    if (isControlled && controlledChecked === null) {
      event.target.indeterminate = true
    }
  }

  const renderIcon = () => {
    const IconComponent = (() => {
      if (isIndeterminate) return CheckboxIndeterminate
      return effectiveChecked ? CheckboxSelected : CheckboxUnselected
    })()

    return (
      <div
        className={twMerge(
          iconWrap({
            color,
            isSelected: effectiveChecked || isIndeterminate,
            disabled,
          }),
        )}
      >
        <IconComponent className="icon-md" />
      </div>
    )
  }

  if (isLoading) return <CubeCheckboxSkeleton />

  return (
    <label
      htmlFor={id}
      className={twMerge(
        container({ labelSize, disabled }),
        containerClassName,
      )}
      data-testid={testId || undefined}
      data-key={testId ? testKey : undefined}
    >
      <input
        {...restProps}
        id={id}
        ref={setInputRef}
        type="checkbox"
        checked={effectiveChecked ?? false}
        onChange={handleChange}
        disabled={disabled}
        className="peer sr-only"
      />
      {renderIcon()}
      {label && (
        <span
          className={twMerge(labelStyles({ color, disabled }), labelClassName)}
        >
          {label}
        </span>
      )}
    </label>
  )
}

CubeCheckbox.Skeleton = CubeCheckboxSkeleton
CubeCheckbox.Grid = CubeCheckboxGrid
