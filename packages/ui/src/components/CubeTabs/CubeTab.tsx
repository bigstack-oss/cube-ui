import { createElement, useContext, type MouseEvent } from 'react'
import { testIdOf } from '@utils/testId'
import { twJoin, twMerge } from 'tailwind-merge'
import type { CubeTabProps } from './cubeTabsTypes'
import { tab, innerContainer } from './cubeTabsStyles'
import { CubeBadge } from '../CubeBadge/CubeBadge'
import { DotSpan } from './DotSpan/DotSpan'
import { CubeTabsTestIdContext } from './cubeTabsContext'

export const CubeTab = (props: CubeTabProps) => {
  const {
    children,
    href,
    isActive,
    disabled = false,
    number,
    dot,
    onClick: onClickProp,
    'data-key': keyProp,
  } = props

  const tabTestId = testIdOf(useContext(CubeTabsTestIdContext), 'tab')
  // The label identifies the tab unless the consumer passes its own key.
  const testKey = tabTestId ? (keyProp ?? children) : undefined

  const onClick = (e: MouseEvent<HTMLElement>) => {
    if (!disabled) {
      onClickProp?.(e)
    }
  }

  const renderLabel = () => (
    <span
      data-label={children}
      className={twJoin(
        'inline-flex flex-col items-center',
        // Use pseudo element to avoid slight layout shift caused by the font weight changes between inactive and active states.
        'before:secondary-body2 before:pointer-events-none before:invisible before:h-0 before:select-none before:font-semibold before:content-[attr(data-label)]',
      )}
    >
      {children}
    </span>
  )

  const renderDecoration = () => {
    if (number !== undefined) {
      return <CubeBadge count={number} disabled={disabled} className="ml-1" />
    } else if (dot) {
      return <DotSpan disabled={disabled} />
    } else {
      return undefined
    }
  }

  const renderTab = () => {
    const tagType: 'a' | 'span' = href && !disabled ? 'a' : 'span'

    const hrefAttribute = tagType === 'a' ? href : undefined

    return createElement(
      tagType,
      {
        className: twMerge(
          tab({
            isActive,
            disabled,
          }),
        ),
        href: hrefAttribute,
        onClick,
        'data-testid': tabTestId,
        'data-key': testKey,
      },
      <div
        className={twMerge(
          innerContainer({
            isActive,
            disabled,
          }),
        )}
      >
        {renderLabel()}
        {renderDecoration()}
      </div>,
    )
  }

  return renderTab()
}
