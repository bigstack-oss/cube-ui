import { createContext } from 'react'

export const CubeSideNavFlyoutContext = createContext<{
  /** Closes the flyout when an item is chosen. */
  closeFlyout: () => void
}>({ closeFlyout: () => undefined })
