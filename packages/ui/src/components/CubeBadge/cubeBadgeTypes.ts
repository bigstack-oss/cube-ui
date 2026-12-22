import type { PropsWithClassName } from '@shared-types/react-types'
import type { CubeTestIdProps } from '@shared-types/test-id-types'

export type CubeBadgeProps = PropsWithClassName &
  CubeTestIdProps & {
    /**
     * The number to show, a non-negative integer. A number above `max` shows
     * as `<max>+`.
     */
    count: number
    /**
     * The largest number shown as it is. A badge is a short pill, so a long
     * number is cut to `<max>+` instead of growing. The padding is designed for
     * up to four characters (`999+`), so a larger `max` makes a wider pill.
     * @default 999
     */
    max?: number
    /**
     * @default false
     */
    disabled?: boolean
  }
