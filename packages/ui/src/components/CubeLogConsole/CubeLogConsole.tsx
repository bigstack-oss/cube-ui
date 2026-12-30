import { twMerge } from 'tailwind-merge'
import type { PropsWithClassName } from '@shared-types/react-types'
import type { CubeTestIdProps } from '@shared-types/test-id-types'
import { testIdOf } from '@utils/testId'
import { useCubeUiTranslation } from '@i18n/useCubeUiTranslation'
import { MonochromeCopy } from '@icons'
import { CubeHyperlink } from '../CubeHyperlink/CubeHyperlink'
import { CubeTooltip } from '../CubeTooltip/CubeTooltip'
import type { CubeLogConsoleCopyVariant } from './cubeLogConsoleTypes'
import {
  copyButton,
  copyIconButton,
  logConsole,
  logConsoleHeader,
  logConsoleLog,
} from './cubeLogConsoleStyles'

export type CubeLogConsoleProps = PropsWithClassName &
  CubeTestIdProps & {
    title?: {
      label: string
      href?: string
    }
    copyTooltip?: string
    /**
     * `icon` shows an icon-only copy button, named by `copyTooltip` (or the
     * default "Click to copy details") for assistive technology.
     * @default 'text'
     */
    copyVariant?: CubeLogConsoleCopyVariant
    logWrapperClassName?: string
    children: string
  }

export const CubeLogConsole = (props: CubeLogConsoleProps) => {
  const {
    title,
    copyTooltip,
    copyVariant = 'text',
    className,
    logWrapperClassName,
    children,
    'data-testid': testIdProp,
  } = props

  const testId = testIdProp || undefined

  const { t } = useCubeUiTranslation()

  const copyLabel = copyTooltip ?? t('component.logConsole.copyDetails')

  const onCopyClick = () => {
    if ('navigator' in window && children) {
      window.navigator.clipboard.writeText(children)
    }
  }

  const renderTitle = () => {
    if (!title) {
      // Empty span used as a placeholder to maintain the layout.
      return <span />
    }

    if (title.href) {
      return (
        <CubeHyperlink
          variant="text-only"
          href={title.href}
          target="_blank"
          data-testid={testIdOf(testId, 'title')}
        >
          {title.label}
        </CubeHyperlink>
      )
    }
    return (
      <span
        className="primary-body2 font-medium text-primary"
        data-testid={testIdOf(testId, 'title')}
      >
        {title.label}
      </span>
    )
  }

  return (
    <div className={twMerge(logConsole(), className)} data-testid={testId}>
      <div className={logConsoleHeader()}>
        {renderTitle()}
        <CubeTooltip
          hoverContent={{
            message: copyLabel,
          }}
          clickContent={{
            message: t('component.logConsole.copied'),
          }}
        >
          {copyVariant === 'icon' ? (
            <button
              type="button"
              className={copyIconButton()}
              aria-label={copyLabel}
              onClick={onCopyClick}
              data-testid={testIdOf(testId, 'copy')}
            >
              <MonochromeCopy className="icon-md" aria-hidden />
            </button>
          ) : (
            <button
              type="button"
              className={copyButton()}
              onClick={onCopyClick}
              data-testid={testIdOf(testId, 'copy')}
            >
              {t('component.logConsole.copy')}
            </button>
          )}
        </CubeTooltip>
      </div>
      <div
        className={twMerge(logConsoleLog(), logWrapperClassName)}
        data-testid={testIdOf(testId, 'log')}
      >
        {children}
      </div>
    </div>
  )
}
