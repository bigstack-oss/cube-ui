import { testIdOf } from '@utils/testId'
import { columnTestKeyOf, type CubeTableRow } from '../cubeTableUtils'
import type { SortingState } from '../sorting/sortingUtils'
import type { CubeTableColumnProps } from './CubeTableColumn'
import { SortingArrow } from './SortingArrow'
import { tableTh, tableThContent, tableThSortButton } from './cubeTableStyles'

export type CubeTableThProps<Row extends CubeTableRow> = {
  column: CubeTableColumnProps<Row, keyof Row | never>
  sortingState: SortingState<Row> | undefined
  onSortClick: () => void
  isTableEmpty?: boolean
  /** The table's test ID; the header is `<test-id>-header`. */
  testId?: string
}

export const CubeTableTh = <Row extends CubeTableRow>(
  props: CubeTableThProps<Row>,
) => {
  const {
    column,
    sortingState,
    onSortClick,
    isTableEmpty = false,
    testId,
  } = props

  const isSortable = !!column.isSortable && !!column.property

  const direction =
    sortingState?.property === column.property
      ? sortingState?.direction
      : undefined

  const renderContent = () => {
    if (!isSortable) {
      return <span className={tableThContent()}>{column.label}</span>
    }

    return (
      <button
        type="button"
        className={tableThSortButton()}
        data-testid={testIdOf(testId, 'sort')}
        onClick={onSortClick}
      >
        {column.label}
        <SortingArrow direction={direction} />
      </button>
    )
  }

  return (
    <th
      className={tableTh({ isTableEmpty })}
      aria-sort={isSortable ? (direction ?? 'none') : undefined}
      data-testid={testIdOf(testId, 'header')}
      data-column={testId ? columnTestKeyOf(column) : undefined}
    >
      {renderContent()}
    </th>
  )
}
