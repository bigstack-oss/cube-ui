import { twMerge } from 'tailwind-merge'
import { useCubeUiTranslation } from '@i18n/useCubeUiTranslation'
import type { CubeDropdownSize, CubeDropdownType } from '../cubeDropdownTypes'
import { itemNoData } from '../cubeDropdownStyles'

type ItemNoDataProps = {
  id: string
  size: CubeDropdownSize
  type: CubeDropdownType
  testId?: string
}

export const ItemNoData = (props: ItemNoDataProps) => {
  const { id, size, type, testId } = props

  const { t } = useCubeUiTranslation()

  return (
    // An option that cannot be chosen, so it is announced with the listbox.
    <div
      id={id}
      role="option"
      aria-selected={false}
      aria-disabled
      className={twMerge(itemNoData({ size, type }))}
      data-testid={testId}
    >
      {t('component.common.noData')}
    </div>
  )
}
