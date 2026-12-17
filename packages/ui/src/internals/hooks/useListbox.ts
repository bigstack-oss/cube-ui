import {
  type KeyboardEvent,
  type MouseEvent,
  type RefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import { ignoreHeldKey } from '@internals/utils/ignoreHeldKey'
import { getNavigationIndex } from '@internals/utils/listNavigation'

const getOptions = (popup: HTMLElement | null): HTMLElement[] => [
  ...(popup?.querySelectorAll<HTMLElement>('[role="option"]') ?? []),
]

const isDisabled = (option: HTMLElement) =>
  option.getAttribute('aria-disabled') === 'true'

type UseListboxOptions = {
  isOpen: boolean
  open: () => void
  /**
   * Closes the popup. When focus is inside the popup, it must go back to the
   * trigger first, so the keyboard keeps its place.
   */
  close: () => void
  /** The element that owns the popup. It keeps focus while the options are browsed. */
  popupRef: RefObject<HTMLElement | null>
  /**
   * Start on the selected option, not the first one. Use it when only one
   * option can be selected.
   */
  preferSelected?: boolean
  /** The active option goes back to the start when this value changes. */
  resetKey?: unknown
  /**
   * For a text field that suggests options as you type. No option is active
   * when the popup opens or the text changes, so Enter still submits the text;
   * Down picks the first option, and Up from the first goes back to the text.
   */
  autocomplete?: boolean
  /**
   * Escape while the popup is closed. Return true when it did something, such
   * as clearing the text; the key then goes no further (a modal stays open).
   */
  onEscapeWhenClosed?: () => boolean
}

/**
 * The keyboard behavior of a select-only combobox: a trigger that opens a
 * popup of `role="option"` elements. Focus stays on the trigger (or on a
 * filter field in the popup) and the active option is announced with
 * `aria-activedescendant`, so an option that appears or disappears cannot lose
 * focus.
 *
 * The popup can hold other things next to the options, such as a filter field.
 * Options are found in the DOM, so filtering needs no help from the caller.
 */
export const useListbox = (options: UseListboxOptions) => {
  const {
    isOpen,
    open,
    close,
    popupRef,
    preferSelected,
    resetKey,
    autocomplete = false,
    onEscapeWhenClosed,
  } = options

  const [activeId, setActiveId] = useState<string>()
  /** True while the popup was opened with the keyboard. */
  const openedByKeyboardRef = useRef(false)
  const spaceChoseRef = useRef(false)

  // The first enabled option, or the selected one. A popup with nothing to
  // choose makes its only row active, so it is announced.
  const getInitialId = useCallback((): string | undefined => {
    if (autocomplete) return undefined
    const all = getOptions(popupRef.current)
    const enabled = all.filter((option) => !isDisabled(option))
    const selected = preferSelected
      ? enabled.find(
          (option) => option.getAttribute('aria-selected') === 'true',
        )
      : undefined
    return (selected ?? enabled[0] ?? all[0])?.id || undefined
  }, [popupRef, preferSelected, autocomplete])

  const openByKeyboard = () => {
    openedByKeyboardRef.current = true
    open()
    setActiveId(getInitialId())
  }

  // The trigger's click: the mouse toggles; Enter and Space, which arrive as
  // clicks without a pointer, open with the keyboard.
  const onTriggerClick = (event: MouseEvent<HTMLElement>) => {
    if (isOpen) {
      close()
    } else if (event.detail === 0) {
      openByKeyboard()
    } else {
      openedByKeyboardRef.current = false
      open()
    }
  }

  const move = (key: string) => {
    const all = getOptions(popupRef.current)
    const current = all.findIndex((option) => option.id === activeId)
    if (autocomplete && key === 'ArrowUp' && current === 0) {
      setActiveId(undefined)
      return
    }
    const next = getNavigationIndex(key, current, all.length, false)
    if (next !== undefined) setActiveId(all[next]?.id)
  }

  // For the trigger, and for a filter field in the popup.
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const { key } = event
    // An IME owns these keys while it composes: Escape cancels the
    // composition, Enter confirms a candidate, the arrows pick one. Safari
    // reports the Enter that confirms with keyCode 229 and isComposing false.
    if (event.nativeEvent.isComposing || event.keyCode === 229) return

    const isTextField = event.target instanceof HTMLInputElement
    // A new press: an earlier Space may have chosen an option whose keyup this
    // element never got, such as when the choice moved focus elsewhere.
    spaceChoseRef.current = false

    if (!isOpen) {
      if (key === 'ArrowDown' || key === 'ArrowUp') {
        event.preventDefault()
        openByKeyboard()
      } else if (key === 'Escape' && onEscapeWhenClosed?.()) {
        // Held, it would reach a modal once the text is gone.
        event.stopPropagation()
        ignoreHeldKey(key)
      }
      return
    }

    switch (key) {
      case 'Escape':
        // A modal around the dropdown listens on window; only the popup closes.
        event.stopPropagation()
        ignoreHeldKey(key)
        close()
        return

      case 'Tab':
        // Focus goes to the trigger first, so Tab moves on from there and not
        // from the end of the page, where the popup is.
        close()
        return

      case 'ArrowDown':
      case 'ArrowUp':
        event.preventDefault()
        move(key)
        return

      case 'Home':
      case 'End':
        // In a text field they move the caret.
        if (isTextField) return
        event.preventDefault()
        move(key)
        return

      case 'Enter':
      case ' ': {
        // In a text field Space is a character.
        if (isTextField && key === ' ') return
        const active = activeId ? document.getElementById(activeId) : null
        if (!active || !popupRef.current?.contains(active)) return

        // Not the trigger's own click: the active option is chosen instead.
        event.preventDefault()
        if (event.repeat) return
        if (key === ' ') spaceChoseRef.current = true
        // A held key must not act again on whatever has focus afterwards.
        else ignoreHeldKey(key)
        if (!isDisabled(active)) active.click()
        return
      }
    }
  }

  // A button is clicked when Space is released on it.
  const onKeyUp = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== ' ' || !spaceChoseRef.current) return
    spaceChoseRef.current = false
    event.preventDefault()
  }

  useEffect(() => {
    if (isOpen) return
    openedByKeyboardRef.current = false
    setActiveId(undefined)
  }, [isOpen])

  // The active option left the list, for instance because a filter hid it.
  // It checks after every render, since the caller's items can change at any
  // time, and sets state only when the option is gone, so it settles at once.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!isOpen || !activeId) return
    const active = document.getElementById(activeId)
    if (!active || !popupRef.current?.contains(active)) {
      setActiveId(getInitialId())
    }
  })

  const previousResetKey = useRef(resetKey)
  useEffect(() => {
    if (previousResetKey.current === resetKey) return
    previousResetKey.current = resetKey
    if (isOpen) setActiveId(getInitialId())
  }, [resetKey, isOpen, getInitialId])

  useEffect(() => {
    if (!activeId) return
    const active = document.getElementById(activeId)
    // jsdom has no layout, so no scrolling either.
    if (typeof active?.scrollIntoView === 'function') {
      active.scrollIntoView({ block: 'nearest' })
    }
  }, [activeId])

  return {
    /** The id of the active option; set it as `aria-activedescendant`. */
    activeId: isOpen ? activeId : undefined,
    openedByKeyboardRef,
    onTriggerClick,
    onKeyDown,
    onKeyUp,
  }
}
