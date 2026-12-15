import { useContext } from 'react'
import { twMerge } from 'tailwind-merge'
import { useCubeUiTranslation } from '@i18n/useCubeUiTranslation'
import { testIdOf } from '@utils/testId'
import { MonochromeX } from '@icons'
import { CubeProgressBar } from '../CubeProgressBar/CubeProgressBar'
import { CubeUploadTestIdContext } from './cubeUploadContext'
import {
  abortIcon,
  card,
  errorCloseButton,
  progressBar,
  progressBarHeader,
  truncatedText,
} from './cubeUploadStyles'
import type { CubeUploadProgressBarProps } from './cubeUploadTypes'

export const CubeUploadProgressBar = (props: CubeUploadProgressBarProps) => {
  const { fileName, progress, onAbortClick } = props

  const { t } = useCubeUiTranslation()

  const progressTestId = testIdOf(
    useContext(CubeUploadTestIdContext),
    'progress',
  )

  return (
    <div
      className={twMerge(progressBar(), card())}
      data-testid={progressTestId}
    >
      <div className={progressBarHeader()}>
        <div className={twMerge('w-full', truncatedText())}>{fileName}</div>
        <button
          type="button"
          className={errorCloseButton()}
          aria-label={t('component.upload.cancelUpload', { fileName })}
          data-testid={testIdOf(progressTestId, 'abort')}
          onClick={onAbortClick}
        >
          <MonochromeX className={abortIcon()} aria-hidden />
        </button>
      </div>
      <CubeProgressBar progress={progress} color="bg-chart-2" />
    </div>
  )
}
