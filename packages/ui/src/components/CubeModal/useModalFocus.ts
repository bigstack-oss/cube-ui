import { useEffect, type RefObject } from 'react'

type UseModalFocusOptions = {
  isOpen: boolean
  dialogRef: RefObject<HTMLElement | null>
}

const tabbableSelector = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

// checkVisibility is missing in older browsers and in jsdom; without it every match counts.
// It leaves out what Tab skips, such as the hidden <input> of a checkbox (display: none).
const isVisible = (element: HTMLElement): boolean =>
  typeof element.checkVisibility === 'function'
    ? element.checkVisibility({ visibilityProperty: true })
    : true

const getTabbables = (dialog: HTMLElement): HTMLElement[] =>
  Array.from(dialog.querySelectorAll<HTMLElement>(tabbableSelector)).filter(
    isVisible,
  )

/**
 * Focus behavior of a modal dialog: focus moves in when it opens, Tab and Shift+Tab cycle
 * through its controls, and focus returns to the control that opened it when it closes.
 *
 * Focus that sits outside the dialog, such as in a menu another component renders in its
 * own portal, is left alone: only the dialog's first and last control wrap around.
 */
export const useModalFocus = (options: UseModalFocusOptions): void => {
  const { isOpen, dialogRef } = options

  useEffect(() => {
    const dialog = dialogRef.current
    if (!isOpen || !dialog) {
      return
    }

    const opener = document.activeElement
    const [first] = getTabbables(dialog)
    // The dialog itself takes focus when it holds nothing that can.
    ;(first ?? dialog).focus()

    const onKeyDown = (e: KeyboardEvent): void => {
      if (e.key !== 'Tab') {
        return
      }

      const tabbables = getTabbables(dialog)
      const active = document.activeElement
      const firstTabbable = tabbables[0]
      const lastTabbable = tabbables[tabbables.length - 1]

      if (!firstTabbable || !lastTabbable) {
        e.preventDefault()
        dialog.focus()
        return
      }

      // Nothing has focus, for instance after Esc blurred a field.
      if (!active || active === document.body) {
        e.preventDefault()
        ;(e.shiftKey ? lastTabbable : firstTabbable).focus()
        return
      }

      if (!dialog.contains(active)) {
        return
      }

      if (e.shiftKey && (active === firstTabbable || active === dialog)) {
        e.preventDefault()
        lastTabbable.focus()
      } else if (!e.shiftKey && active === lastTabbable) {
        e.preventDefault()
        firstTabbable.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      if (
        opener instanceof HTMLElement &&
        opener !== document.body &&
        opener.isConnected
      ) {
        opener.focus()
      }
    }
  }, [isOpen, dialogRef])
}
