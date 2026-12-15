import { twMerge } from 'tailwind-merge'
import { MonochromeX } from '@icons'
import { useCubeUiTranslation } from '@i18n/useCubeUiTranslation'
import { testIdOf } from '@utils/testId'
import type { CubeTagProps } from './cubeTagTypes'
import { closeButton, closeButtonWrap, tag } from './cubeTagStyles'
import { CubeTagSkeleton } from './CubeTagSkeleton'

export const CubeTag = (props: CubeTagProps) => {
  const {
    className,
    children,
    color = 'color-1',
    variant,
    disabled = false,
    isLoading = false,
    'data-testid': testIdProp,
    'data-key': testKey,
  } = props

  const { t } = useCubeUiTranslation()

  const testId = testIdProp || undefined

  const hasIcon = 'Icon' in props
  const hasCloseButton = 'showCloseButton' in props && props.showCloseButton

  const renderIcon = () => {
    if (!hasIcon) {
      return undefined
    }

    const { Icon } = props
    return <Icon className="icon-xs" />
  }

  const renderCloseButton = () => {
    if (!hasCloseButton) {
      return undefined
    }

    const { onClose: onCloseProp } = props

    const onClose = () => {
      if (!disabled) {
        onCloseProp?.()
      }
    }

    return (
      <button
        type="button"
        className={closeButtonWrap()}
        disabled={disabled}
        aria-label={
          children
            ? t('component.tag.remove', { label: children })
            : t('component.tag.removeTag')
        }
        data-testid={testIdOf(testId, 'close')}
        onClick={onClose}
      >
        <MonochromeX className={closeButton({ disabled })} aria-hidden />
      </button>
    )
  }

  if (isLoading) return <CubeTagSkeleton hasIcon={hasIcon || hasCloseButton} />

  return (
    <span
      className={twMerge(
        tag({
          color,
          variant,
          hasCloseButton,
          hasIcon,
          disabled,
        }),
        className,
      )}
      data-testid={testId}
      data-key={testId ? testKey : undefined}
    >
      {renderIcon()}
      {children}
      {renderCloseButton()}
    </span>
  )
}

CubeTag.Skeleton = CubeTagSkeleton
