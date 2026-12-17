import { createContext } from 'react'

/**
 * The consumer's test ID, passed down to the items a consumer renders as
 * children, so each can derive its own `<test-id>-option`.
 */
/**
 * Moves focus back to the search input. A recent suggestion's remove button
 * calls it, since the removed suggestion takes the focused button with it.
 */
export const CubeSearchBarFocusInputContext = createContext<() => void>(
  () => {},
)

/**
 * The id of the suggestion that the keyboard is on, so each suggestion can
 * show it. The input announces it with `aria-activedescendant`.
 */
export const CubeSearchBarActiveIdContext = createContext<string | undefined>(
  undefined,
)

export const CubeSearchBarTestIdContext = createContext<string | undefined>(
  undefined,
)
