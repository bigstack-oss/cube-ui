import type { MouseEvent } from 'react'

/**
 * A click the page handles itself. One with Ctrl, Cmd, Shift or Alt, or with a
 * button other than the main one, opens a link elsewhere, and is the browser's.
 */
export const isPlainLeftClick = (event: MouseEvent) =>
  event.button === 0 &&
  !event.metaKey &&
  !event.ctrlKey &&
  !event.shiftKey &&
  !event.altKey
