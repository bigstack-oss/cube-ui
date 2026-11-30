import type { PropsWithChildren } from 'react'
import type { CubeTestIdProps } from '@shared-types/test-id-types'
import { MonochromeInformationCircleFilled } from '@icons'
import { iconWrap, information } from './cubeInformationStyles'

export type CubeInformationProps = PropsWithChildren<{
  /**
   * @default false
   */
  showIcon?: boolean
}> &
  CubeTestIdProps

export const CubeInformation = (props: CubeInformationProps) => {
  const { children, showIcon = false, 'data-testid': testId } = props

  return (
    <div className={information()} data-testid={testId || undefined}>
      {showIcon && (
        <div className={iconWrap()}>
          <MonochromeInformationCircleFilled className="icon-md" />
        </div>
      )}
      {children}
    </div>
  )
}
