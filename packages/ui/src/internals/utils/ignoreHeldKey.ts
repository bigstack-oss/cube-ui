/**
 * Drops the repeated key presses of a key that is being held, until it is
 * released. Call it from a `keydown` that moves focus, so the same press does
 * not also act on what focus moved to, such as clicking a button or closing a
 * modal.
 */
export const ignoreHeldKey = (key: string): void => {
  const stop = () => {
    window.removeEventListener('keydown', onKeyDown, true)
    window.removeEventListener('keyup', onKeyUp, true)
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === key && e.repeat) {
      e.preventDefault()
      e.stopPropagation()
      return
    }
    // A new press: the key was released where this page could not see it.
    stop()
  }

  const onKeyUp = (e: KeyboardEvent) => {
    if (e.key !== key) return
    // A button is clicked when Space is released on it.
    e.preventDefault()
    stop()
  }

  // Capture on window comes before every other listener.
  window.addEventListener('keydown', onKeyDown, true)
  window.addEventListener('keyup', onKeyUp, true)
}
