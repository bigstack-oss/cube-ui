import { useId } from 'react'
import upperFirst from 'lodash/upperFirst.js'
import { useCubeUiTranslation } from '@i18n/useCubeUiTranslation'
import { CubeTableInput } from '../CubeTableInput/CubeTableInput'
import { input, inputLabel } from './cubeDatePickerStyles'

type CubeDatePickerInputProps = {
  type: 'start' | 'end'
  value?: string
  placeholder?: string
  testId?: string
}

export const CubeDatePickerInput = (props: CubeDatePickerInputProps) => {
  const { type, value, placeholder, testId } = props

  const { t } = useCubeUiTranslation()

  const typeDisplay = t(`component.datePicker.${type}`)

  const labelId = useId()

  return (
    <div className={input()}>
      <p id={labelId} className={inputLabel()}>
        {upperFirst(typeDisplay)}
      </p>
      <CubeTableInput
        type="text"
        value={value}
        placeholder={placeholder}
        hideErrorIcon={true}
        readOnly
        aria-labelledby={labelId}
        data-testid={testId}
      />
    </div>
  )
}
