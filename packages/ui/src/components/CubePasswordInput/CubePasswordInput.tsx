import { useState } from 'react'
import { type CubeInputProps, CubeInput } from '../CubeInput/CubeInput'
import { MonochromeView as View, MonochromeViewOff as ViewOff } from '@icons'
import { useCubeUiTranslation } from '@i18n/useCubeUiTranslation'
import { testIdOf } from '@utils/testId'

export type CubePasswordInputProps = Omit<
  CubeInputProps,
  'trailingIcon' | 'trailingButton' | 'type'
> & {
  /**
   * @default false
   */
  initialShowPassword?: boolean
}

export const CubePasswordInput = (props: CubePasswordInputProps) => {
  const { initialShowPassword = false, disabled, ...restProps } = props

  const { t } = useCubeUiTranslation()

  const [showPassword, setShowPassword] = useState<boolean>(initialShowPassword)

  const handleShowHide = () => {
    setShowPassword((prev) => !prev)
  }

  const IconComponent = showPassword ? View : ViewOff

  return (
    <CubeInput
      {...restProps}
      type={showPassword ? 'text' : 'password'}
      disabled={disabled}
      trailingButton={{
        icon: <IconComponent />,
        // The name says what a press does, so it needs no `aria-pressed`.
        label: showPassword
          ? t('component.passwordInput.hide')
          : t('component.passwordInput.show'),
        onClick: handleShowHide,
        'data-testid': testIdOf(restProps['data-testid'], 'toggle'),
      }}
    />
  )
}
