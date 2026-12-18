import {
  type ChangeEvent,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'
import { twMerge } from 'tailwind-merge'
import { useListbox } from '@internals/hooks/useListbox'
import { useFloating } from '@internals/utils/floating/useFloating'
import { CubeDropdownTrigger } from './CubeDropdownTrigger'
import { CubeDropdownMenu } from './CubeDropdownMenu'
import { CubeDropdownItem } from './CubeDropdownItem'
import { CubeDropdownSkeleton } from './CubeDropdownSkeleton'
import type { CubeDropdownProps } from './cubeDropdownTypes'
import { CubeDropdownContext } from './cubeDropdownContext'
import { getOptionalProps } from './cubeDropdownUtils'
import { parseNodes } from './parseNodes'
import { label as labelStyle } from './cubeDropdownStyles'

export const CubeDropdown = <Item,>(props: CubeDropdownProps<Item>) => {
  const {
    size = 'md',
    type,
    variant = 'regular',
    selectedItems,
    isLoading = false,
    disabled = false,
    label,
    skeletonClassName,
    children,
    'data-testid': testIdProp,
  } = props

  const testId = testIdProp || undefined

  const optionalProps = getOptionalProps(props)

  const labelId = useId()

  const [dropdownOpen, setDropdownOpen] = useState(false)

  const [searchValue, setSearchValue] = useState<string>('')

  const handleSearchValueChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value)
  }

  const floatingProps = useFloating<HTMLDivElement, HTMLDivElement>({
    isOpen: dropdownOpen,
    placement: 'bottom-left',
    offsets: {
      y: 8,
    },
    capHeightToRoom: true,
  })

  const { anchorRef, elementRef } = floatingProps

  const triggerRef = useRef<HTMLButtonElement>(null)
  const triggerId = useId()
  const triggerTextId = `${triggerId}-text`
  const listboxId = useId()

  const openDropdown = useCallback(() => setDropdownOpen(true), [])

  // Focus in the menu goes back to the trigger, so it is not lost with the
  // menu. After an outside click, focus is where the user put it.
  const closeDropdown = useCallback(() => {
    if (elementRef.current?.contains(document.activeElement)) {
      triggerRef.current?.focus()
    }
    setDropdownOpen(false)
  }, [elementRef])

  const { activeId, openedByKeyboardRef, onTriggerClick, onKeyDown, onKeyUp } =
    useListbox({
      isOpen: dropdownOpen,
      open: openDropdown,
      close: closeDropdown,
      popupRef: elementRef,
      // One chosen option: start on it. Several: start at the top.
      preferSelected: type === 'radio',
      resetKey: searchValue,
    })

  const { triggerNode, menuNode, enabledItemCount } = parseNodes(children)

  const handleClickOutside = useCallback(
    (event: MouseEvent) => {
      // The path, because the clicked element may be gone by now.
      const path = event.composedPath()

      const isInPath = (element: Element | null) =>
        element !== null && path.includes(element)

      const isTrigger = isInPath(anchorRef.current)
      const isMenu = isInPath(elementRef.current)

      if (!isTrigger && !isMenu) {
        setDropdownOpen(false)
      }
    },
    [anchorRef, elementRef],
  )

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [handleClickOutside])

  const renderLabel = () => {
    if (!label) return null
    return (
      <p id={labelId} className={twMerge(labelStyle())}>
        {label}
      </p>
    )
  }

  if (isLoading) {
    return (
      <CubeDropdownSkeleton
        className={skeletonClassName}
        size={size}
        hasLabel={!!label}
      />
    )
  }

  return (
    <CubeDropdownContext.Provider
      value={{
        floatingProps,
        dropdownOpen,
        closeDropdown,
        triggerRef,
        triggerId,
        triggerTextId,
        listboxId,
        activeId,
        openedByKeyboardRef,
        onTriggerClick,
        onKeyDown,
        onKeyUp,
        size,
        type,
        variant,
        disabled,
        selectedItems,
        enabledItemCount,

        onAllCheckChange: optionalProps.onAllCheckChange,
        onClearSelection: optionalProps.onClearSelection,

        searchValue,
        handleSearchValueChange,

        labelId: label ? labelId : undefined,

        testId,
      }}
    >
      <div className="flex flex-col gap-1" data-testid={testId}>
        {renderLabel()}
        {triggerNode}
        {menuNode}
      </div>
    </CubeDropdownContext.Provider>
  )
}

CubeDropdown.Trigger = CubeDropdownTrigger
CubeDropdown.Menu = CubeDropdownMenu
CubeDropdown.Item = CubeDropdownItem
