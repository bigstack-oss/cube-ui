import { createContext } from 'react'

export const CubeSideBarNavFlyoutContext = createContext<{
  /** Closes the flyout when an item is chosen. */
  closeFlyout: () => void
}>({ closeFlyout: () => undefined })
