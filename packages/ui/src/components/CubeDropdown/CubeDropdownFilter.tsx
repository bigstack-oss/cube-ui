import { useContext, useEffect, useRef } from 'react'
import { twMerge } from 'tailwind-merge'
import { MonochromeSearch } from '@icons'
import { useCubeUiTranslation } from '@i18n/useCubeUiTranslation'
import { testIdOf } from '@utils/testId'
import { CubeDropdownContext } from './cubeDropdownContext'
import { filterContainer, filterIcon, filterInput } from './cubeDropdownStyles'

export const CubeDropdownFilter = () => {
  const {
    size,
    type,
    dropdownOpen,
    searchValue,
    handleSearchValueChange,
    listboxId,
    activeId,
    openedByKeyboardRef,
    onKeyDown,
    testId,
  } = useContext(CubeDropdownContext)

  const { t } = useCubeUiTranslation()

  const inputRef = useRef<HTMLInputElement>(null)

  // A keyboard user who opens the menu starts typing; the mouse keeps focus
  // where it is.
  useEffect(() => {
    if (dropdownOpen && openedByKeyboardRef.current) inputRef.current?.focus()
  }, [dropdownOpen, openedByKeyboardRef])

  return (
    <div className={twMerge(filterContainer({ size, type }))}>
      <input
        ref={inputRef}
        type="text"
        className={twMerge(filterInput())}
        placeholder={t('component.dropdown.search')}
        aria-label={t('component.dropdown.search')}
        aria-controls={listboxId}
        aria-activedescendant={activeId}
        onKeyDown={onKeyDown}
        value={searchValue}
        onChange={handleSearchValueChange}
        data-testid={testIdOf(testId, 'search')}
      />
      <MonochromeSearch
        className={twMerge(filterIcon({ size, type }))}
        aria-hidden
      />
    </div>
  )
}
