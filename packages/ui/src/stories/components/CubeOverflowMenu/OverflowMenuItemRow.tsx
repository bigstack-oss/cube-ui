import { CubeOverflowMenu } from '@components/CubeOverflowMenu/CubeOverflowMenu'
import type { CubeOverflowMenuItemProps } from '@components/CubeOverflowMenu/cubeOverflowMenuTypes'
import { SubHeading } from '@internals/components/SubHeading'
import { OverflowMenuFrame } from './OverflowMenuFrame'
import {
  overflowMenuItemStates,
  type OverflowMenuItemState,
} from './overflowMenuItemExamples'

const rowClassName = 'grid grid-cols-4 items-center gap-x-12'

export type OverflowMenuItemRowProps = {
  title: string
  /** The item to show in one state. */
  renderItem: (state: OverflowMenuItemState) => CubeOverflowMenuItemProps
}

/**
 * One Gallery row: an item in each state, each shown in a static menu panel.
 */
export const OverflowMenuItemRow = (props: OverflowMenuItemRowProps) => {
  const { title, renderItem } = props

  return (
    <div className={rowClassName}>
      <SubHeading className="col-span-1">{title}</SubHeading>
      {overflowMenuItemStates.map((state) => (
        <OverflowMenuFrame key={state.title}>
          <CubeOverflowMenu.Item {...renderItem(state)} />
        </OverflowMenuFrame>
      ))}
    </div>
  )
}

const OverflowMenuItemRowHeader = () => {
  return (
    <div className={rowClassName}>
      <span />
      {overflowMenuItemStates.map((state) => (
        <SubHeading key={state.title}>{state.title}</SubHeading>
      ))}
    </div>
  )
}

OverflowMenuItemRow.Header = OverflowMenuItemRowHeader
