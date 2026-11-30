import type { PropsWithClassName } from '@shared-types/react-types'
import type { CubeTestIdProps } from '@shared-types/test-id-types'

export const cubeLoadingSpinnerVariants = ['dot45', 'dot120', 'cube'] as const

export type CubeLoadingSpinnerVariant =
  (typeof cubeLoadingSpinnerVariants)[number]

export type CubeLoadingSpinnerProps = PropsWithClassName &
  CubeTestIdProps & {
    variant: CubeLoadingSpinnerVariant
  }
