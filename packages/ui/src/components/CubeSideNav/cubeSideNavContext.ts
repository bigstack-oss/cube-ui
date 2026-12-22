import { createContext } from 'react'
import type { CubeSideNavTone } from './cubeSideNavTypes'

type CubeSideNavContextValue = {
  tone: CubeSideNavTone
  /** The consumer's test ID; each part derives its own from it. */
  testId?: string
}

export const CubeSideNavContext = createContext<CubeSideNavContextValue>({
  tone: 'light',
  testId: undefined,
})
