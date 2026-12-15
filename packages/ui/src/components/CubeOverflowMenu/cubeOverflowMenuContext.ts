import { createContext } from 'react'

type CubeOverflowMenuContextValue = {
  /** Closes the menu and puts focus on the trigger. */
  closeMenu: () => void
  /** Puts focus on the open menu when an item took it away by unmounting. */
  restoreFocus: () => void
  /** Marks the menu as loading until the returned function is called. */
  startLoading: () => () => void
  /** The consumer's test ID; each part derives its own from it. */
  testId?: string
}

export const CubeOverflowMenuContext =
  createContext<CubeOverflowMenuContextValue>({
    closeMenu: () => undefined,
    restoreFocus: () => undefined,
    startLoading: () => () => undefined,
    testId: undefined,
  })
