import {
  type ChangeEvent,
  useCallback,
  useEffect,
  useId,
  useState,
} from 'react'
import { twMerge } from 'tailwind-merge'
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

  const toggleDropdownOpen = () => {
    setDropdownOpen((prev) => !prev)
  }

  const handleSearchValueChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value)
  }

  const floatingProps = useFloating<HTMLDivElement, HTMLDivElement>({
    isOpen: dropdownOpen,
    placement: 'bottom-left',
    offsets: {
      y: 8,
    },
  })

  const { anchorRef, elementRef } = floatingProps

  const { triggerNode, menuNode, enabledItemCount } = parseNodes(children)

  const handleClickOutside = useCallback(
    (event: MouseEvent) => {
      const target = event.target as HTMLElement

      const isTrigger = anchorRef.current?.contains(target)
      const isMenu = elementRef.current?.contains(target)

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
        toggleDropdownOpen,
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
