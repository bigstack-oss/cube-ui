import type { PropsWithClassName } from '@shared-types/react-types'
import type { CubeTestIdProps } from '@shared-types/test-id-types'
import { Dot45 } from '../Svgs/Dot45'
import { twMerge } from 'tailwind-merge'

export const CubeDotSpinner45 = (
  props: PropsWithClassName & CubeTestIdProps,
) => {
  const { className, 'data-testid': testId } = props

  return (
    <div
      className={twMerge(
        // The size of container must be equal to the size of dots.
        'relative inline size-4 text-cosmos-primary',
        className,
      )}
      data-testid={testId}
    >
      <Dot45 className="absolute rotate-0 animate-cube-dot-spinner-45-vector-0" />
      <Dot45 className="absolute rotate-45 animate-cube-dot-spinner-45-vector-1" />
      <Dot45 className="absolute rotate-90 animate-cube-dot-spinner-45-vector-2" />
      <Dot45 className="absolute rotate-[135deg] animate-cube-dot-spinner-45-vector-3" />
      <Dot45 className="absolute rotate-180 animate-cube-dot-spinner-45-vector-4" />
      <Dot45 className="absolute rotate-[225deg] animate-cube-dot-spinner-45-vector-5" />
      <Dot45 className="absolute rotate-[270deg] animate-cube-dot-spinner-45-vector-6" />
      <Dot45 className="absolute rotate-[315deg] animate-cube-dot-spinner-45-vector-7" />
    </div>
  )
}
