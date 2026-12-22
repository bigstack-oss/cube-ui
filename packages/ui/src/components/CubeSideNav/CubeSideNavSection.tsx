import { type PropsWithChildren, useContext } from 'react'
import { CubeSideNavContext } from './cubeSideNavContext'
import { section } from './cubeSideNavStyles'

/**
 * A block of options, split from the next block by a line.
 */
export const CubeSideNavSection = (props: PropsWithChildren) => {
  const { children } = props

  const { tone } = useContext(CubeSideNavContext)

  return <div className={section({ tone })}>{children}</div>
}
