import type { PropsWithClassName } from '@shared-types/react-types'
import type {
  CubeTestIdProps,
  CubeTestKeyProps,
} from '@shared-types/test-id-types'
import type { SvgComponent } from '../CubeIcon/cubeIconTypes'

/**
 * Tag colors are numbered, not named: what each number looks like is up to
 * the theme, so a semantic name (`blue`, `cyan`, ...) would not hold across
 * products.
 */
export const cubeTagColors = [
  'color-1',
  'color-2',
  'color-3',
  'color-4',
  'color-5',
] as const

export const cubeTagVariants = ['filled', 'stroke'] as const

export type CubeTagColor = (typeof cubeTagColors)[number]

export type CubeTagVariant = (typeof cubeTagVariants)[number]

export type CubeTagProps = PropsWithClassName &
  CubeTestIdProps &
  CubeTestKeyProps & {
    children?: string
    /**
     * @default "color-1"
     */
    color?: CubeTagColor
    variant: CubeTagVariant
    /**
     * @default false
     */
    disabled?: boolean
    /**
     * @default false
     */
    isLoading?: boolean
  } & (
    | // The props for the close button and icon are both optional.
    // To allow this, we need to add an empty object to the union type.
    // `NonNullable<unknown>` is used to avoid `{}`.
    NonNullable<unknown>
    | {
        showCloseButton: boolean
        onClose?: () => void
      }
    | { Icon: SvgComponent }
  )
