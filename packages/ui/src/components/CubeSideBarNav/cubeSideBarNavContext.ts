import { createContext } from 'react'
import type { CubeSideBarNavTone } from './cubeSideBarNavTypes'

type CubeSideBarNavContextValue = {
  tone: CubeSideBarNavTone
  /** The consumer's test ID; each part derives its own from it. */
  testId?: string
}

export const CubeSideBarNavContext = createContext<CubeSideBarNavContextValue>({
  tone: 'light',
  testId: undefined,
})
