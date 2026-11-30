import type { PropsWithClassName } from '@shared-types/react-types'
import type { CubeTestIdProps } from '@shared-types/test-id-types'
import { CubeLeft } from '../Svgs/CubeLeft'
import { CubeRight } from '../Svgs/CubeRight'
import { CubeTop } from '../Svgs/CubeTop'
import { twMerge } from 'tailwind-merge'

export const CubeLogoSpinner = (
  props: PropsWithClassName & CubeTestIdProps,
) => {
  const { className, 'data-testid': testId } = props

  return (
    // The size of container must be equal to the size of dots.
    <div
      className={twMerge(
        'relative inline size-[30px] text-functional-text',
        className,
      )}
      data-testid={testId}
    >
      <CubeLeft className="absolute animate-cube-spinner-vector-0" />
      <CubeTop className="absolute animate-cube-spinner-vector-1" />
      <CubeRight className="absolute animate-cube-spinner-vector-2" />
    </div>
  )
}
