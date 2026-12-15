import { useContext } from 'react'
import { useCubeUiTranslation } from '@i18n/useCubeUiTranslation'
import { testIdOf } from '@utils/testId'
import { CubeUploadTestIdContext } from './cubeUploadContext'
import {
  MonochromeCheckmarkCircleFill,
  MonochromeIncomplete,
  MonochromeX,
} from '@icons'
import {
  cancelButton,
  card,
  errorCloseButton,
  file,
  fileName,
  fileStatusIcon,
  fileText,
} from './cubeUploadStyles'
import type { CubeUploadFileProps } from './cubeUploadTypes'
import { twMerge } from 'tailwind-merge'

export const CubeUploadFile = (props: CubeUploadFileProps) => {
  const { children, disabled = false, onCancel } = props

  const { t } = useCubeUiTranslation()

  const fileTestId = testIdOf(useContext(CubeUploadTestIdContext), 'file')

  const StatusIcon = disabled
    ? MonochromeIncomplete
    : MonochromeCheckmarkCircleFill

  return (
    <div className={twMerge(card(), file())} data-testid={fileTestId}>
      <div className={fileName()}>
        <StatusIcon className={fileStatusIcon({ disabled })} />
        <p className={fileText({ disabled })}>{children}</p>
      </div>
      <button
        type="button"
        className={errorCloseButton()}
        // The legacy file called `onCancel` even while disabled.
        disabled={disabled}
        aria-label={t('component.upload.removeFile', { fileName: children })}
        data-testid={testIdOf(fileTestId, 'cancel')}
        onClick={onCancel}
      >
        <MonochromeX className={cancelButton({ disabled })} aria-hidden />
      </button>
    </div>
  )
}
