import { type ChangeEvent, createContext } from 'react'
import type { UseFloating } from '@internals/utils/floating/useFloating'
import type {
  CubeDropdownSize,
  CubeDropdownType,
  CubeDropdownVariant,
  OnAllCheckChange,
  OnClearSelection,
} from './cubeDropdownTypes'

export type CubeDropdownContextValue<Item> = {
  floatingProps: UseFloating<HTMLDivElement, HTMLDivElement>

  dropdownOpen: boolean
  toggleDropdownOpen: () => void

  size: CubeDropdownSize
  type: CubeDropdownType
  variant: CubeDropdownVariant
  disabled: boolean
  selectedItems: Item[]
  enabledItemCount: number

  onAllCheckChange?: OnAllCheckChange
  onClearSelection?: OnClearSelection

  searchValue?: string
  handleSearchValueChange?: (e: ChangeEvent<HTMLInputElement>) => void

  /** The id of the visible label, when there is one; it names the trigger. */
  labelId?: string

  /** The consumer's test ID; each part derives its own from it. */
  testId?: string
}

export const CubeDropdownContext = createContext<
  CubeDropdownContextValue<unknown>
>({
  floatingProps: undefined as unknown as UseFloating<
    HTMLDivElement,
    HTMLDivElement
  >,
  dropdownOpen: false,
  toggleDropdownOpen: () => {},
  size: 'md',
  type: 'radio',
  variant: 'regular',
  disabled: false,
  selectedItems: [],
  enabledItemCount: 0,

  onAllCheckChange: undefined,
  onClearSelection: undefined,

  searchValue: '',
  handleSearchValueChange: undefined,

  labelId: undefined,

  testId: undefined,
})
