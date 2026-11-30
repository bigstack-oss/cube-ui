import type { PropsWithChildren } from 'react'
import type { CubeTestIdProps } from '@shared-types/test-id-types'

export type CubeStackCardProps = PropsWithChildren<{
  title: string
  subtext?: string
}> &
  CubeTestIdProps
