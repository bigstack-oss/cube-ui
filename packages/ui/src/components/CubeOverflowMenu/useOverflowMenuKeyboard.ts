import { type KeyboardEvent, type RefObject, useCallback, useRef } from 'react'
import {
  getNavigationIndex,
  getTypeaheadIndex,
} from '@internals/utils/listNavigation'
import { ignoreHeldKey } from '@internals/utils/ignoreHeldKey'

const TYPEAHEAD_RESET_MS = 500

const getItems = (menu: HTMLElement | null): HTMLElement[] => [
  ...(menu?.querySelectorAll<HTMLElement>('[role^="menuitem"]') ?? []),
]

// The title alone, without the subtext or the slots around it.
const getItemLabel = (item: HTMLElement): string =>
  document.getElementById(item.getAttribute('aria-labelledby') ?? '')
    ?.textContent ?? ''

type UseOverflowMenuKeyboardOptions = {
  menuRef: RefObject<HTMLElement | null>
  /** The search field, when the menu has one. */
  searchRef: RefObject<HTMLInputElement | null>
  /** Closes the menu and puts focus on the trigger. */
  closeMenu: () => void
}

/**
 * Keyboard behavior inside an open menu. Focus is on an item, on the search
 * field, or on the menu itself right after the mouse opened it.
 */
export const useOverflowMenuKeyboard = (
  options: UseOverflowMenuKeyboardOptions,
) => {
  const { menuRef, searchRef, closeMenu } = options

  const typed = useRef({ text: '', at: 0 })

  const focusFirstItem = useCallback(() => {
    typed.current = { text: '', at: 0 }
    const [first] = getItems(menuRef.current)
    // While everything still loads, the menu itself takes focus.
    ;(first ?? menuRef.current)?.focus()
  }, [menuRef])

  const onMenuKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    const menu = menuRef.current
    const target = e.target as HTMLElement
    // React also sends keys from a modal that an item renders in its own portal.
    if (!menu?.contains(target)) return

    // An input method owns the keys while it composes in the search field:
    // the arrows pick a candidate, and Esc cancels the composition.
    if (target === searchRef.current && e.nativeEvent.isComposing) return

    if (e.key === 'Escape') {
      // A modal around the trigger listens on window; only the menu closes.
      e.stopPropagation()
      ignoreHeldKey(e.key)
      closeMenu()
      return
    }

    if (e.key === 'Tab') {
      // Focus is on the trigger before the browser handles Tab, so it moves on
      // from there and not from the end of the page, where the menu is.
      closeMenu()
      return
    }

    const items = getItems(menu)
    const field = searchRef.current

    if (field && target === field) {
      // The field keeps every other key, so typing never starts the typeahead.
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        const item = e.key === 'ArrowDown' ? items[0] : items.at(-1)
        item?.focus()
      }
      return
    }

    const currentIndex = items.indexOf(target)
    // Any other control, such as an input, keeps its own keys.
    if (currentIndex === -1 && target !== menu) return

    // The field is one more stop in the loop, before the first item.
    const leavesList =
      (e.key === 'ArrowUp' && currentIndex === 0) ||
      (e.key === 'ArrowDown' && currentIndex === items.length - 1)
    if (field && leavesList) {
      e.preventDefault()
      typed.current.text = ''
      field.focus()
      return
    }

    const nextIndex = getNavigationIndex(e.key, currentIndex, items.length)
    if (nextIndex !== undefined) {
      e.preventDefault()
      typed.current.text = ''
      items[nextIndex]?.focus()
      return
    }

    const isTyping =
      typed.current.text !== '' &&
      e.timeStamp - typed.current.at < TYPEAHEAD_RESET_MS

    if (e.key === 'Enter' || (e.key === ' ' && !isTyping)) {
      e.preventDefault()
      // A held key must not run the item that focus just moved to.
      if (e.repeat) return
      ignoreHeldKey(e.key)
      items[currentIndex]?.click()
      return
    }

    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault()
      typed.current = {
        text: (isTyping ? typed.current.text : '') + e.key,
        at: e.timeStamp,
      }
      const matchIndex = getTypeaheadIndex(
        items.map(getItemLabel),
        typed.current.text,
        currentIndex,
      )
      if (matchIndex !== undefined) items[matchIndex]?.focus()
    }
  }

  return { focusFirstItem, onMenuKeyDown }
}
