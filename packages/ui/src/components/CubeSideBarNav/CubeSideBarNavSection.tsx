import { type PropsWithChildren, useContext } from 'react'
import { CubeSideBarNavContext } from './cubeSideBarNavContext'
import { section } from './cubeSideBarNavStyles'

/**
 * A block of options, split from the next block by a line.
 */
export const CubeSideBarNavSection = (props: PropsWithChildren) => {
  const { children } = props

  const { tone } = useContext(CubeSideBarNavContext)

  return <div className={section({ tone })}>{children}</div>
}
