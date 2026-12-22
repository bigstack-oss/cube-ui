import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { MonochromeHome01 } from '@icons'
import { CubeOverflowMenu } from '../CubeOverflowMenu/CubeOverflowMenu'
import { CubeSideNav } from './CubeSideNav'
import type { CubeSideNavProps } from './cubeSideNavTypes'

const renderNav = (
  children: CubeSideNavProps['children'],
  props: Partial<CubeSideNavProps> = {},
) =>
  render(
    <CubeSideNav aria-label="Main" {...props}>
      {children}
    </CubeSideNav>,
  )

describe('CubeSideNav', () => {
  it('is a navigation landmark with a name', () => {
    renderNav(<CubeSideNav.Option Icon={MonochromeHome01} label="Summary" />)

    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
  })

  it('is light unless it is told it is dark', () => {
    const { rerender } = renderNav(
      <CubeSideNav.Option Icon={MonochromeHome01} label="Summary" />,
    )
    const nav = screen.getByRole('navigation')
    expect(nav).toHaveAttribute('data-tone', 'light')
    expect(nav).toHaveClass('bg-scene-white')

    rerender(
      <CubeSideNav aria-label="Main" tone="dark">
        <CubeSideNav.Option Icon={MonochromeHome01} label="Summary" />
      </CubeSideNav>,
    )
    expect(nav).toHaveAttribute('data-tone', 'dark')
    expect(nav).toHaveClass('bg-functional-text')
    expect(screen.getByRole('button', { name: 'Summary' })).toHaveClass(
      'hover:bg-functional-text-light',
    )
  })

  it('splits sections with a line, except after the last', () => {
    renderNav(
      <>
        <CubeSideNav.Section>
          <CubeSideNav.Option Icon={MonochromeHome01} label="Summary" />
        </CubeSideNav.Section>
        <CubeSideNav.Section>
          <CubeSideNav.Option Icon={MonochromeHome01} label="Projects" />
        </CubeSideNav.Section>
      </>,
    )

    const section = screen.getByRole('button', {
      name: 'Summary',
    }).parentElement
    expect(section).toHaveClass('border-functional-border-divider')
    expect(section).toHaveClass('[&:not(:last-child)]:border-b')
  })
})

describe('CubeSideNav.Option', () => {
  it('is a button without an href, and runs its click', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    renderNav(
      <CubeSideNav.Option
        Icon={MonochromeHome01}
        label="Summary"
        onClick={onClick}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Summary' }))

    expect(onClick).toHaveBeenCalledOnce()
  })

  it('is a link with an href, and marks the current page', () => {
    renderNav(
      <>
        <CubeSideNav.Option
          Icon={MonochromeHome01}
          label="Summary"
          href="/summary"
          isCurrent
        />
        <CubeSideNav.Option
          Icon={MonochromeHome01}
          label="Projects"
          href="/projects"
        />
      </>,
    )

    const current = screen.getByRole('link', { name: 'Summary' })
    expect(current).toHaveAttribute('href', '/summary')
    expect(current).toHaveAttribute('aria-current', 'page')
    expect(current).toHaveClass('bg-side-nav-current', 'font-semibold')
    const other = screen.getByRole('link', { name: 'Projects' })
    expect(other).not.toHaveAttribute('aria-current')
    expect(other).toHaveClass('font-medium')
  })

  it('marks the current page on a button row too, and leaves the others alone', () => {
    renderNav(
      <>
        <CubeSideNav.Option Icon={MonochromeHome01} label="Summary" isCurrent />
        <CubeSideNav.Option Icon={MonochromeHome01} label="Projects" />
      </>,
    )

    expect(screen.getByRole('button', { name: 'Summary' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(
      screen.getByRole('button', { name: 'Projects' }),
    ).not.toHaveAttribute('aria-current')
  })

  it('keeps an aria-current the caller sets', () => {
    renderNav(
      <CubeSideNav.Option
        Icon={MonochromeHome01}
        label="Summary"
        href="/summary"
        isCurrent
        aria-current="location"
      />,
    )

    expect(screen.getByRole('link', { name: 'Summary' })).toHaveAttribute(
      'aria-current',
      'location',
    )
  })

  it('hands a plain click on a link to onClick instead of following it', () => {
    const onClick = vi.fn()
    renderNav(
      <CubeSideNav.Option
        Icon={MonochromeHome01}
        label="Summary"
        href="/summary"
        onClick={onClick}
      />,
    )

    // `fireEvent.click` returns false when the default was prevented.
    const followed = fireEvent.click(screen.getByRole('link'))

    expect(followed).toBe(false)
    expect(onClick).toHaveBeenCalledOnce()
  })

  it.each([
    ['Ctrl', { ctrlKey: true }],
    ['Cmd', { metaKey: true }],
    ['Shift', { shiftKey: true }],
    ['Alt', { altKey: true }],
    ['the middle button', { button: 1 }],
  ])('leaves a click with %s to the browser', (_name, init) => {
    const onClick = vi.fn()
    renderNav(
      <CubeSideNav.Option
        Icon={MonochromeHome01}
        label="Summary"
        href="/summary"
        onClick={onClick}
      />,
    )

    const followed = fireEvent.click(screen.getByRole('link'), init)

    expect(followed).toBe(true)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('follows a link that has no onClick', () => {
    renderNav(
      <CubeSideNav.Option
        Icon={MonochromeHome01}
        label="Summary"
        href="/summary"
      />,
    )

    expect(fireEvent.click(screen.getByRole('link'))).toBe(true)
  })

  it('shows no badge for 0, the count up to 999, and 999+ above', () => {
    const { rerender } = renderNav(
      <CubeSideNav.Option
        Icon={MonochromeHome01}
        label="Alerts"
        notificationCount={0}
      />,
    )
    expect(screen.getByRole('button', { name: 'Alerts' })).toHaveTextContent(
      /^Alerts$/,
    )

    const withCount = (count: number) => (
      <CubeSideNav aria-label="Main">
        <CubeSideNav.Option
          Icon={MonochromeHome01}
          label="Alerts"
          notificationCount={count}
        />
      </CubeSideNav>
    )
    rerender(withCount(7))
    expect(screen.getByRole('button')).toHaveTextContent('Alerts7')
    rerender(withCount(999))
    expect(screen.getByRole('button')).toHaveTextContent('Alerts999')
    rerender(withCount(1000))
    expect(screen.getByRole('button')).toHaveTextContent('Alerts999+')
  })

  it('draws a sub option in the light tint when it is current', () => {
    renderNav(
      <>
        <CubeSideNav.SubOption label="Overview" isCurrent href="/overview" />
        <CubeSideNav.SubOption label="Serving" href="/serving" />
      </>,
    )

    expect(screen.getByRole('link', { name: 'Overview' })).toHaveClass(
      'bg-primary-100',
    )
    expect(screen.getByRole('link', { name: 'Serving' })).not.toHaveClass(
      'bg-primary-100',
    )
  })
})

describe('CubeSideNav.Group', () => {
  const renderGroup = (props: Record<string, unknown> = {}) =>
    renderNav(
      <CubeSideNav.Group label="AI Services" Icon={MonochromeHome01} {...props}>
        <CubeSideNav.SubOption label="Overview" href="/overview" />
      </CubeSideNav.Group>,
    )

  it('starts closed and shows its pages only when open', async () => {
    const user = userEvent.setup()
    renderGroup()

    const header = screen.getByRole('button', { name: 'AI Services' })
    expect(header).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('link', { name: 'Overview' })).toBeNull()

    await user.click(header)

    expect(header).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('link', { name: 'Overview' })).toBeVisible()

    await user.click(header)

    expect(header).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('link', { name: 'Overview' })).toBeNull()
  })

  it('points the header at the pages it shows', () => {
    renderGroup({ defaultExpanded: true })

    const header = screen.getByRole('button', { name: 'AI Services' })
    const region = document.getElementById(
      header.getAttribute('aria-controls') ?? '',
    )
    expect(region).toContainElement(
      screen.getByRole('link', { name: 'Overview' }),
    )
  })

  it('starts open with defaultExpanded', () => {
    renderGroup({ defaultExpanded: true })

    expect(screen.getByRole('link', { name: 'Overview' })).toBeVisible()
  })

  it('is controlled with isExpanded and reports a click', async () => {
    const user = userEvent.setup()
    const onExpandedChange = vi.fn()
    renderGroup({ isExpanded: false, onExpandedChange })

    await user.click(screen.getByRole('button', { name: 'AI Services' }))

    expect(onExpandedChange).toHaveBeenCalledWith(true)
    // The parent has not opened it, so it stays closed.
    expect(screen.queryByRole('link', { name: 'Overview' })).toBeNull()
  })

  it('shows the current color when the user is in one of its pages', () => {
    renderGroup({ isCurrent: true })

    const header = screen.getByRole('button', { name: 'AI Services' })
    expect(header).toHaveClass('bg-side-nav-current')
    // It is marked by `aria-expanded`, not as the page.
    expect(header).not.toHaveAttribute('aria-current')
  })

  it('keeps the state of a page while the group is closed', async () => {
    const user = userEvent.setup()
    renderNav(
      <CubeSideNav.Group
        label="AI Services"
        Icon={MonochromeHome01}
        defaultExpanded
      >
        <input aria-label="Filter" />
      </CubeSideNav.Group>,
    )
    await user.type(screen.getByLabelText('Filter'), 'abc')

    await user.click(screen.getByRole('button', { name: 'AI Services' }))
    await user.click(screen.getByRole('button', { name: 'AI Services' }))

    expect(screen.getByLabelText('Filter')).toHaveValue('abc')
  })
})

describe('CubeSideNav.Picker', () => {
  const renderPicker = () =>
    renderNav(
      <CubeOverflowMenu
        triggerElement={<CubeSideNav.Picker label="Project 1" />}
        placement="right-top"
      >
        <CubeOverflowMenu.Item title="Project 1" isSelected />
        <CubeOverflowMenu.Item title="Project 2" isSelected={false} />
      </CubeOverflowMenu>,
    )

  it('shows what is chosen, and opens the list of a CubeOverflowMenu', async () => {
    const user = userEvent.setup()
    renderPicker()

    const picker = screen.getByRole('button', { name: 'Project 1' })
    expect(picker).toHaveAttribute('aria-haspopup')
    expect(picker).not.toHaveAttribute('aria-current')
    expect(picker).toHaveAttribute('aria-expanded', 'false')

    await user.click(picker)

    expect(picker).toHaveAttribute('aria-expanded', 'true')
    expect(
      screen.getByRole('menuitemcheckbox', { name: 'Project 2' }),
    ).toBeVisible()
  })

  it('opens with the keyboard and closes with Escape, back on the row', async () => {
    const user = userEvent.setup()
    renderPicker()
    const picker = screen.getByRole('button', { name: 'Project 1' })
    picker.focus()

    await user.keyboard('{ArrowDown}')
    expect(
      screen.getByRole('menuitemcheckbox', { name: 'Project 1' }),
    ).toHaveFocus()

    await user.keyboard('{Escape}')
    expect(picker).toHaveFocus()
    expect(picker).toHaveAttribute('aria-expanded', 'false')
  })
})

describe('CubeSideNav.Flyout', () => {
  const renderFlyout = (onClick = vi.fn()) =>
    renderNav(
      <CubeSideNav.Flyout label="Model & Catalog" notificationCount={2}>
        <CubeSideNav.FlyoutItem
          label="Model Inbox"
          href="/models/inbox"
          isCurrent
          onClick={onClick}
        />
        <CubeSideNav.FlyoutItem label="Offering" />
      </CubeSideNav.Flyout>,
    )

  const getRow = () => screen.getByRole('button', { name: /Model & Catalog/ })
  const getList = () => screen.queryByRole('group', { name: 'Model & Catalog' })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('is closed, and says it is collapsed, not that it is a menu', () => {
    renderFlyout()

    // The list is a group of links, so `aria-haspopup` ("menu") would promise
    // a menu role it does not have.
    expect(getRow()).not.toHaveAttribute('aria-haspopup')
    expect(getRow()).toHaveAttribute('aria-expanded', 'false')
    expect(getList()).toBeNull()
    expect(getRow()).toHaveTextContent('2')
  })

  it('opens on a click and closes on the next', async () => {
    const user = userEvent.setup()
    renderFlyout()

    await user.click(getRow())
    expect(getList()).toBeInTheDocument()
    expect(getRow()).toHaveAttribute('aria-expanded', 'true')

    await user.click(getRow())
    expect(getList()).toBeNull()
  })

  it('opens when the pointer is on the row, stays while it is on the list, and closes after it leaves', () => {
    // Only the timer the flyout waits on, so the page's own polling runs.
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
    renderFlyout()

    fireEvent.mouseEnter(getRow())
    expect(getList()).toBeInTheDocument()

    // Crossing the 8px between the row and the list.
    fireEvent.mouseLeave(getRow())
    act(() => vi.advanceTimersByTime(100))
    fireEvent.mouseEnter(getList()!)
    act(() => vi.advanceTimersByTime(500))
    expect(getList()).toBeInTheDocument()

    fireEvent.mouseLeave(getList()!)
    act(() => vi.advanceTimersByTime(149))
    expect(getList()).toBeInTheDocument()
    act(() => vi.advanceTimersByTime(1))
    expect(getList()).toBeNull()
  })

  it('keeps a list opened by the pointer open when the row is then clicked', async () => {
    const user = userEvent.setup()
    renderFlyout()

    // A click moves the pointer onto the row first, which opens the list.
    await user.click(getRow())
    expect(getList()).toBeInTheDocument()

    // Pinned: leaving the row and the list does not close it.
    await user.unhover(getRow())
    expect(getList()).toBeInTheDocument()

    await user.click(getRow())
    expect(getList()).toBeNull()
  })

  it('closes on Escape, and puts focus back on the row', async () => {
    const user = userEvent.setup()
    renderFlyout()
    await user.click(getRow())

    await user.keyboard('{Escape}')

    expect(getList()).toBeNull()
    expect(getRow()).toHaveFocus()
  })

  it('closes on a press outside, not on one inside', async () => {
    const user = userEvent.setup()
    render(
      <>
        <button>Outside</button>
        <CubeSideNav aria-label="Main">
          <CubeSideNav.Flyout label="Model & Catalog">
            <CubeSideNav.FlyoutItem label="Offering" />
          </CubeSideNav.Flyout>
        </CubeSideNav>
      </>,
    )
    await user.click(getRow())

    fireEvent.pointerDown(screen.getByRole('button', { name: 'Offering' }))
    expect(getList()).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Outside' }))
    expect(getList()).toBeNull()
  })

  it('moves focus to the first item when it is opened with the keyboard', async () => {
    const user = userEvent.setup()
    renderFlyout()
    getRow().focus()

    await user.keyboard('{Enter}')

    expect(screen.getByRole('link', { name: 'Model Inbox' })).toHaveFocus()
  })

  it('focuses the first item only once the list can be seen', async () => {
    const user = userEvent.setup()
    renderFlyout()
    getRow().focus()
    let wasInvisible: boolean | undefined
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target as HTMLElement
      if (target.textContent === 'Model Inbox') {
        // An invisible element cannot take focus in a browser.
        wasInvisible = target
          .closest('[role="group"]')
          ?.classList.contains('invisible')
      }
    }
    document.addEventListener('focusin', onFocusIn)

    await user.keyboard('{Enter}')
    document.removeEventListener('focusin', onFocusIn)

    expect(wasInvisible).toBe(false)
  })

  it('marks the current item with a grey row, and turns the others grey on hover', async () => {
    const user = userEvent.setup()
    renderFlyout()
    await user.click(getRow())

    const current = within(getList()!).getByRole('link', {
      name: 'Model Inbox',
    })
    const other = within(getList()!).getByRole('button', { name: 'Offering' })

    expect(current).toHaveClass('bg-functional-hover-grey')
    expect(other).not.toHaveClass('bg-functional-hover-grey')
    expect(other).toHaveClass('hover:bg-functional-hover-grey')
  })

  it('does not take focus when the pointer opens it after a keyboard open', async () => {
    const user = userEvent.setup()
    renderFlyout()
    getRow().focus()
    await user.keyboard('{Enter}')
    expect(screen.getByRole('link', { name: 'Model Inbox' })).toHaveFocus()
    await user.keyboard('{Escape}')
    expect(getList()).toBeNull()
    expect(getRow()).toHaveFocus()
    getRow().blur()

    await user.hover(getRow())

    const item = await screen.findByRole('link', { name: 'Model Inbox' })
    // Focus is moved after the list is placed, so give it the time to.
    await act(() => new Promise((resolve) => setTimeout(resolve, 50)))
    expect(item).not.toHaveFocus()
  })

  it('leaves focus in a field when Escape closes a list the pointer opened', async () => {
    const user = userEvent.setup()
    renderNav(
      <>
        <input aria-label="Search" />
        <CubeSideNav.Flyout label="Model & Catalog">
          <CubeSideNav.FlyoutItem label="Offering" />
        </CubeSideNav.Flyout>
      </>,
    )
    const field = screen.getByRole('textbox', { name: 'Search' })
    await user.click(field)
    await user.hover(getRow())
    await screen.findByRole('button', { name: 'Offering' })

    await user.keyboard('{Escape}')

    expect(getList()).toBeNull()
    expect(field).toHaveFocus()
  })

  it('is not the current page itself, even when it holds the current one', () => {
    renderNav(
      <CubeSideNav.Flyout label="Model & Catalog" isCurrent>
        <CubeSideNav.FlyoutItem label="Offering" isCurrent />
      </CubeSideNav.Flyout>,
    )

    expect(getRow()).not.toHaveAttribute('aria-current')
  })

  it('keeps focus on the row when it is opened with the pointer', async () => {
    const user = userEvent.setup()
    renderFlyout()

    await user.click(getRow())

    expect(screen.getByRole('link', { name: 'Model Inbox' })).not.toHaveFocus()
  })

  it('lists links and buttons, marks the current page, and closes on a choice', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    renderFlyout(onClick)
    await user.click(getRow())

    const inbox = screen.getByRole('link', { name: 'Model Inbox' })
    expect(inbox).toHaveAttribute('href', '/models/inbox')
    expect(inbox).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('button', { name: 'Offering' })).toBeInTheDocument()

    await user.click(inbox)

    expect(onClick).toHaveBeenCalledOnce()
    expect(getList()).toBeNull()
  })
})

describe('CubeSideNav test IDs', () => {
  it('names the nav, and keys each option, flyout list and flyout item', async () => {
    const user = userEvent.setup()
    render(
      <CubeSideNav aria-label="Main" data-testid="nav">
        <CubeSideNav.Option Icon={MonochromeHome01} label="Summary" />
        <CubeSideNav.Group label="AI" Icon={MonochromeHome01} defaultExpanded>
          <CubeSideNav.SubOption label="Overview" data-key="ai-overview" />
          <CubeSideNav.Flyout label="Models">
            <CubeSideNav.FlyoutItem label="Inbox" />
          </CubeSideNav.Flyout>
        </CubeSideNav.Group>
      </CubeSideNav>,
    )
    await user.click(screen.getByRole('button', { name: 'Models' }))

    expect(screen.getByRole('navigation')).toHaveAttribute('data-testid', 'nav')
    const keys = screen
      .getAllByTestId('nav-option')
      .map((option) => option.getAttribute('data-key'))
    expect(keys).toEqual(['Summary', 'AI', 'ai-overview', 'Models'])
    expect(screen.getByTestId('nav-menu')).toBeInTheDocument()
    expect(screen.getByTestId('nav-item')).toHaveAttribute('data-key', 'Inbox')
  })

  it('renders no test ID attribute when none is set', () => {
    renderNav(<CubeSideNav.Option Icon={MonochromeHome01} label="Summary" />)

    expect(screen.getByRole('navigation')).not.toHaveAttribute('data-testid')
    expect(screen.getByRole('button')).not.toHaveAttribute('data-testid')
    expect(screen.getByRole('button')).not.toHaveAttribute('data-key')
  })
})

describe('CubeSideNav accessibility', () => {
  it.each(['light', 'dark'] as const)('has no violations, %s', async (tone) => {
    const { container } = render(
      <CubeSideNav aria-label="Main" tone={tone}>
        <CubeSideNav.Section>
          <CubeSideNav.Option
            Icon={MonochromeHome01}
            label="Summary"
            href="/summary"
            isCurrent
            notificationCount={3}
          />
          <CubeSideNav.Group
            label="AI Services"
            Icon={MonochromeHome01}
            defaultExpanded
          >
            <CubeSideNav.SubOption label="Overview" href="/overview" />
            <CubeSideNav.Flyout label="Models">
              <CubeSideNav.FlyoutItem label="Inbox" href="/inbox" />
            </CubeSideNav.Flyout>
          </CubeSideNav.Group>
        </CubeSideNav.Section>
      </CubeSideNav>,
    )

    expect(await axe(container)).toHaveNoViolations()
  })
})
