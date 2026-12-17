import { useContext, useId } from 'react'
import { testIdOf } from '@utils/testId'
import {
  CubeSearchBarActiveIdContext,
  CubeSearchBarTestIdContext,
} from './cubeSearchBarContext'
import { filterItem } from './cubeSearchBarStyles'
import type { CubeSearchBarFilterItemProps } from './cubeSearchBarTypes'

export const CubeSearchBarFilterItem = (
  props: CubeSearchBarFilterItemProps,
) => {
  const { children, onClick, 'data-key': keyProp } = props

  const id = useId()
  const isActive = useContext(CubeSearchBarActiveIdContext) === id

  const optionTestId = testIdOf(
    useContext(CubeSearchBarTestIdContext),
    'option',
  )
  // Text children identify the option unless the consumer passes its own key.
  const testKey = optionTestId
    ? (keyProp ?? (typeof children === 'string' ? children : undefined))
    : undefined

  return (
    <div
      id={id}
      role="option"
      aria-selected={false}
      className={filterItem({ isActive })}
      data-testid={optionTestId}
      data-key={testKey}
      onClick={onClick}
    >
      {children}
    </div>
  )
}
