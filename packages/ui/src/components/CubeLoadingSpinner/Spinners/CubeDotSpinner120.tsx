import type { PropsWithClassName } from '@shared-types/react-types'
import type { CubeTestIdProps } from '@shared-types/test-id-types'
import { Dot120 } from '../Svgs/Dot120'
import { twMerge } from 'tailwind-merge'

export const CubeDotSpinner120 = (
  props: PropsWithClassName & CubeTestIdProps,
) => {
  const { className, 'data-testid': testId } = props

  return (
    // The size of container must be equal to the size of dots.
    <div
      className={twMerge(
        'relative inline size-4 text-cosmos-primary',
        className,
      )}
      data-testid={testId}
    >
      <Dot120 className="absolute rotate-0 animate-cube-dot-spinner-120-vector-0" />
      <Dot120 className="absolute rotate-[135deg] animate-cube-dot-spinner-120-vector-1" />
      <Dot120 className="absolute rotate-[270deg] animate-cube-dot-spinner-120-vector-2" />
    </div>
  )
}
