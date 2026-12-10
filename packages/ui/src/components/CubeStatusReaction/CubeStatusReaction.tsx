import upperFirst from 'lodash/upperFirst.js'
import { twMerge } from 'tailwind-merge'
import {
  MonochromeCheckmarkBold,
  MonochromeCheckmarkCircleFill,
  MonochromeCrossFill,
} from '@icons'
import type { SvgComponent } from '../CubeIcon/cubeIconTypes'
import type {
  CubeStatusReactionProps,
  CubeStatusReactionType,
} from './cubeStatusReactionTypes'
import { computeStatusType } from './cubeStatusReactionUtils'
import { statusReaction } from './cubeStatusReactionStyles'
import { useCubeStatusReactionTranslation } from './useCubeStatusReactionTranslation'
import { CubeStatusReactionSkeleton } from './CubeStatusReactionSkeleton'

const iconMap: Record<CubeStatusReactionType, SvgComponent> = {
  neutral: MonochromeCheckmarkBold,
  success: MonochromeCheckmarkCircleFill,
  warning: MonochromeCrossFill,
}

export const CubeStatusReaction = (props: CubeStatusReactionProps) => {
  const { status, message, 'data-testid': testIdProp } = props

  const testId = testIdProp || undefined

  const type = computeStatusType(status)
  const Icon = iconMap[type]

  const translationMap = useCubeStatusReactionTranslation()

  const getMessage = () => {
    if (message) {
      return message
    }

    if (status in translationMap) {
      return translationMap[status]
    }

    return upperFirst(status)
  }

  return (
    <div
      className={twMerge(statusReaction({ type }))}
      data-testid={testId}
      // The untranslated value, so a test does not depend on the language.
      data-status={testId ? status : undefined}
    >
      <Icon className="icon-md-sm shrink-0" />
      <span>{getMessage()}</span>
    </div>
  )
}

CubeStatusReaction.Skeleton = CubeStatusReactionSkeleton
