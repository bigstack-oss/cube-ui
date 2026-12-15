import { type ReactNode, useId } from 'react'
import { useCubeUiTranslation } from '@i18n/useCubeUiTranslation'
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

const isEmptyLabel = (label: ReactNode) =>
  label === undefined ||
  label === null ||
  typeof label === 'boolean' ||
  (typeof label === 'string' && label.trim() === '')

const isTextLabel = (label: ReactNode) =>
  typeof label === 'number' ||
  (typeof label === 'string' && !isEmptyLabel(label))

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

  const { t } = useCubeUiTranslation()

  const labelId = useId()
  const sortButtonId = useId()

  const isSortable = !!column.isSortable && !!column.property

  // Only text goes inside the sort button. Other content may hold a control,
  // which a button cannot contain, or an icon, which would leave it unnamed.
  const hasSeparateSortButton = isSortable && !isTextLabel(column.label)
  const hasLabel = !isEmptyLabel(column.label)

  const direction =
    sortingState?.property === column.property
      ? sortingState?.direction
      : undefined

  const renderContent = () => {
    if (!isSortable) {
      return <span className={tableThContent()}>{column.label}</span>
    }

    if (hasSeparateSortButton) {
      return (
        <span className={tableThContent()}>
          {/* An empty flex item would add a gap and move the arrow. */}
          {hasLabel && (
            <span id={labelId} className={tableThContent()}>
              {column.label}
            </span>
          )}
          <button
            id={sortButtonId}
            type="button"
            className={tableThSortButton()}
            aria-label={t('component.table.sort')}
            // "Sort", then the label's own text: "Sort CPU".
            aria-labelledby={
              hasLabel ? `${sortButtonId} ${labelId}` : undefined
            }
            data-testid={testIdOf(testId, 'sort')}
            onClick={onSortClick}
          >
            <SortingArrow direction={direction} />
          </button>
        </span>
      )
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
      // Keeps the separate sort button's name out of the header's name.
      aria-labelledby={hasSeparateSortButton && hasLabel ? labelId : undefined}
      data-testid={testIdOf(testId, 'header')}
      data-column={testId ? columnTestKeyOf(column) : undefined}
    >
      {renderContent()}
    </th>
  )
}
