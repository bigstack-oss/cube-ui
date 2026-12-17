import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { MonochromeChevronDown } from '@icons'
import { useCubeUiTranslation } from '@i18n/useCubeUiTranslation'
import { useListbox } from '@internals/hooks/useListbox'
import { useFloating } from '@internals/utils/floating/useFloating'
import { testIdOf } from '@utils/testId'
import {
  categoryDivider,
  categoryItem,
  categoryTrigger,
  categoryTriggerIcon,
  categoryTriggerLabel,
  dropdownMenu,
} from './cubeSearchBarStyles'
import type { CubeSearchBarGlobalCategoryProps } from './cubeSearchBarTypes'

export const CubeSearchBarGlobalCategory = (
  props: CubeSearchBarGlobalCategoryProps & {
    /** The search bar's test ID; the picker's parts are `<test-id>-category-*`. */
    testId?: string
  },
) => {
  const {
    categories,
    selectedCategory,
    onCategoryClick: onCategoryClickProp,
    testId,
  } = props

  const categoryTestId = testIdOf(testId, 'category')

  const { t } = useCubeUiTranslation()

  const [dropdownOpen, setDropdownOpen] = useState(false)

  const triggerRef = useRef<HTMLButtonElement>(null)
  const listboxId = useId()
  const triggerTextId = useId()

  const { anchorRef, elementRef, resolvedStyles } = useFloating<
    HTMLDivElement,
    HTMLDivElement
  >({
    isOpen: dropdownOpen,
    placement: 'bottom-right',
    offsets: {
      y: 8,
    },
  })

  const openDropdown = useCallback(() => setDropdownOpen(true), [])

  // Focus in the menu goes back to the trigger, so it is not lost with the menu.
  const closeDropdown = useCallback(() => {
    if (elementRef.current?.contains(document.activeElement)) {
      triggerRef.current?.focus()
    }
    setDropdownOpen(false)
  }, [elementRef])

  const { activeId, onTriggerClick, onKeyDown, onKeyUp } = useListbox({
    isOpen: dropdownOpen,
    open: openDropdown,
    close: closeDropdown,
    popupRef: elementRef,
    preferSelected: true,
  })

  const onCategoryClick = (category: string) => {
    onCategoryClickProp(category)
    closeDropdown()
  }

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

  const renderItems = () => {
    const hasData = categories.length !== 0

    if (!hasData) {
      return (
        // An option that cannot be chosen, so it is announced with the listbox.
        <div
          id={`${listboxId}-empty`}
          role="option"
          aria-selected={false}
          aria-disabled
          className={categoryItem({
            hasData,
            isActive: activeId === `${listboxId}-empty`,
          })}
          data-testid={testIdOf(categoryTestId, 'empty')}
        >
          {t('component.searchBar.global.noCategory')}
        </div>
      )
    }

    return categories.map((category, index) => (
      <div
        key={category}
        id={`${listboxId}-${index}`}
        role="option"
        aria-selected={category === selectedCategory}
        className={categoryItem({
          hasData,
          isActive: activeId === `${listboxId}-${index}`,
        })}
        data-testid={testIdOf(categoryTestId, 'option')}
        data-key={categoryTestId ? category : undefined}
        onClick={() => onCategoryClick(category)}
      >
        {category}
      </div>
    ))
  }

  return (
    <>
      <div className={categoryDivider()} />
      <div ref={anchorRef}>
        <button
          ref={triggerRef}
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={dropdownOpen}
          aria-controls={listboxId}
          aria-activedescendant={activeId}
          // A combobox is not named by its content, so it points at the text.
          aria-labelledby={triggerTextId}
          className={categoryTrigger()}
          data-testid={testIdOf(categoryTestId, 'trigger')}
          onClick={onTriggerClick}
          onKeyDown={onKeyDown}
          onKeyUp={onKeyUp}
        >
          <span id={triggerTextId} className={categoryTriggerLabel()}>
            {selectedCategory ?? t('component.searchBar.global.category')}
          </span>
          <MonochromeChevronDown
            className={categoryTriggerIcon({ isOpen: dropdownOpen })}
            aria-hidden
          />
        </button>
      </div>
      {createPortal(
        <div
          ref={elementRef}
          id={listboxId}
          role="listbox"
          aria-labelledby={triggerTextId}
          className={dropdownMenu({ variant: 'global' })}
          style={resolvedStyles?.floatingStyle}
          data-testid={testIdOf(categoryTestId, 'menu')}
          // The options are not focusable. Pressing one must not take focus
          // away from the trigger.
          onMouseDown={(e) => e.preventDefault()}
        >
          {renderItems()}
        </div>,
        document.body,
      )}
    </>
  )
}
