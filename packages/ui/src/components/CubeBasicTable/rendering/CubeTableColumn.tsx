import type { ReactNode } from 'react'
import {
  type ColumnEmphasizeProp,
  CUBE_TABLE_COLUMN_SYMBOL,
  type CubeTableRow,
} from '../cubeTableUtils'
import type { ColumnCompareFnMap } from '../sorting/sortingUtils'

export type CubeTableColumnSkeletonVariant =
  | 'regular'
  | 'subtext-vertical'
  | 'subtext-horizontal'
  | 'icon-left'
  | 'icon-right'
  | 'icon-vertical'
  | 'icon-only'
  | 'with-barchart'
  | 'status'

export type CubeTableColumnProps<
  Row extends CubeTableRow,
  Property extends keyof Row | never,
> = {
  label?: ReactNode
  property?: Property
  emphasize?: ColumnEmphasizeProp<Row>
  fitContent?: boolean
  /**
   * Sorts by `property` from the header. A text `label` is part of the sort
   * button; with any other `label`, only the arrow is the button.
   */
  isSortable?: boolean
  /**
   * Function that determines whether the two elements are sorted.
   */
  sortingCompareFnMap?: Property extends keyof Row
    ? ColumnCompareFnMap<Row[Property]>
    : never
  children?:
    | ReactNode
    | ((
        propertyValue: Property extends keyof Row ? Row[Property] : undefined,
        row: Row,
        rowIndex: number,
      ) => ReactNode)
  /**
   * @default 'regular'
   */
  skeletonVariant?: CubeTableColumnSkeletonVariant
  /**
   * @default undefined
   */
  colSpan?: number
  /**
   * Names the column's header and cells for UI tests, as `data-column`.
   * Defaults to `property`; set it on a column without one, such as actions.
   */
  'data-column'?: string
}

// Wrapper function to help TypeScript correctly infer the type of `Row[Property]`.
export const CreateCubeTableColumn = <Row extends CubeTableRow>() => {
  type ColumnProps<Property extends keyof Row | never> = CubeTableColumnProps<
    Row,
    Property
  >

  const CubeTableColumn = <Property extends keyof Row | never = never>(
    _props: ColumnProps<Property>,
  ) => {
    // The column component defines the schema for a table column, including its
    // headers and body cells.
    // The actual rendering logic is handled by the table component.
    return undefined
  }

  CubeTableColumn[CUBE_TABLE_COLUMN_SYMBOL] = true

  return CubeTableColumn
}
