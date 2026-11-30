import { twMerge } from 'tailwind-merge'
import { generalPanelContainer } from './cubeGeneralPanelStyles'
import type { CubeGeneralPanelContainerProps } from './cubeGeneralPanelTypes'

export const CubeGeneralPanelContainer = (
  props: CubeGeneralPanelContainerProps,
) => {
  const { className: classNameProps, children, 'data-testid': testId } = props
  const className = twMerge(generalPanelContainer(), classNameProps)

  return (
    <div className={className} data-testid={testId || undefined}>
      {children}
    </div>
  )
}
