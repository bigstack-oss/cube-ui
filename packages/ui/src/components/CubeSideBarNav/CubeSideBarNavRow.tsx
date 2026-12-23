import { type Ref, useContext } from 'react'
import { MonochromeChevronDown, MonochromeChevronRight } from '@icons'
import { testIdOf } from '@utils/testId'
import { CubeBadge } from '../CubeBadge/CubeBadge'
import type { SvgComponent } from '../CubeIcon/cubeIconTypes'
import { CubeSideBarNavContext } from './cubeSideBarNavContext'
import {
  groupChevron,
  option,
  optionLabel,
  optionLeading,
} from './cubeSideBarNavStyles'
import type { CubeSideBarNavSubOptionProps } from './cubeSideBarNavTypes'
import { isPlainLeftClick } from './cubeSideBarNavUtils'

type Variant = 'top' | 'sub' | 'subParent' | 'picker'

type CubeSideBarNavRowProps = Omit<CubeSideBarNavSubOptionProps, 'ref'> & {
  variant: Variant
  /** The icon of an area, in a `top` row. */
  Icon?: SvgComponent
  /** Given for a row that opens a group: whether it is open. */
  isExpanded?: boolean
  ref?: Ref<HTMLElement>
}

/**
 * One row of the navigation, shared by every part that draws one. It is a link
 * when it has an `href`, and a button otherwise.
 */
export const CubeSideBarNavRow = (props: CubeSideBarNavRowProps) => {
  const {
    variant,
    Icon,
    label,
    isCurrent = false,
    isExpanded,
    notificationCount = 0,
    href,
    onClick,
    ref,
    'data-key': dataKey,
    ...rest
  } = props

  const { tone, testId } = useContext(CubeSideBarNavContext)

  const optionTestId = testIdOf(testId, 'option')

  const className = option({ tone, variant, isCurrent })

  const leading =
    variant === 'picker' ? null : (
      <span aria-hidden className={optionLeading()}>
        {variant === 'top' && Icon && <Icon className="size-[14px]" />}
        {variant === 'subParent' && (
          <MonochromeChevronRight className="size-[14px]" />
        )}
      </span>
    )

  // A group header has one chevron, which turns. The picker's points right.
  const Chevron =
    variant === 'picker'
      ? MonochromeChevronRight
      : isExpanded === undefined
        ? null
        : MonochromeChevronDown

  const content = (
    <>
      {leading}
      <span className={optionLabel()}>{label}</span>
      {notificationCount !== 0 && (
        <CubeBadge count={notificationCount} className="ml-1" />
      )}
      {Chevron && (
        <Chevron
          aria-hidden
          className={
            isExpanded === undefined
              ? 'size-4 shrink-0'
              : groupChevron({ isExpanded })
          }
        />
      )}
    </>
  )

  // A row that opens a group, a list or a menu is marked by `aria-expanded`,
  // not as the page. Any other current row is the page, link or button. A
  // value the caller sets wins.
  const marksPage =
    isCurrent &&
    variant !== 'picker' &&
    isExpanded === undefined &&
    rest['aria-expanded'] === undefined

  const shared = {
    ...rest,
    className,
    'aria-current': rest['aria-current'] ?? (marksPage ? 'page' : undefined),
    'aria-expanded': rest['aria-expanded'] ?? isExpanded,
    'data-testid': optionTestId,
    'data-key': optionTestId ? (dataKey ?? label) : undefined,
  }

  if (href) {
    return (
      <a
        {...shared}
        href={href}
        ref={ref as Ref<HTMLAnchorElement>}
        onClick={(event) => {
          // A click that opens the link elsewhere is the browser's.
          if (!onClick || !isPlainLeftClick(event)) return
          event.preventDefault()
          onClick(event)
        }}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      {...shared}
      type="button"
      ref={ref as Ref<HTMLButtonElement>}
      onClick={onClick}
    >
      {content}
    </button>
  )
}
