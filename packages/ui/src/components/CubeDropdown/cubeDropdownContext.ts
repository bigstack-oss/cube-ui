import {
  type ChangeEvent,
  createContext,
  type KeyboardEvent,
  type MouseEvent,
  type RefObject,
} from 'react'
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
  /** Closes the menu; focus inside it goes back to the trigger first. */
  closeDropdown: () => void

  /** The trigger button, which keeps focus while the options are browsed. */
  triggerRef: RefObject<HTMLButtonElement | null>
  triggerId: string
  /** The id of the text that names the trigger and the listbox. */
  triggerTextId: string
  listboxId: string
  /** The id of the option that the keyboard is on, while the menu is open. */
  activeId?: string
  /** True while the menu was opened with the keyboard. */
  openedByKeyboardRef: RefObject<boolean>
  onTriggerClick: (e: MouseEvent<HTMLElement>) => void
  onKeyDown: (e: KeyboardEvent<HTMLElement>) => void
  onKeyUp: (e: KeyboardEvent<HTMLElement>) => void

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
  closeDropdown: () => {},
  triggerRef: { current: null },
  triggerId: '',
  triggerTextId: '',
  listboxId: '',
  activeId: undefined,
  openedByKeyboardRef: { current: false },
  onTriggerClick: () => {},
  onKeyDown: () => {},
  onKeyUp: () => {},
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
