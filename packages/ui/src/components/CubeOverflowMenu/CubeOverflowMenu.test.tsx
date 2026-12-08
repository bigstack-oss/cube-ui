import { createRef, useContext, type ReactNode } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { MonochromeHome01, MonochromePower } from '@icons'
import { CubeToggle } from '../CubeToggle/CubeToggle'
import { CubeOverflowMenu } from './CubeOverflowMenu'
import { CubeOverflowMenuContext } from './cubeOverflowMenuContext'
import type { CubeOverflowMenuItemType } from './cubeOverflowMenuTypes'

// The menu is always portaled into document.body; `useFloating` hides it with
// `visibility: hidden` while closed.
const getMenu = () =>
  document.body.querySelector<HTMLDivElement>('body > .rounded-\\[5px\\]')!

const isMenuOpen = () => getMenu().style.visibility !== 'hidden'

const renderMenu = (
  children: ReactNode,
  trigger = <button>Open menu</button>,
) =>
  render(
    <CubeOverflowMenu triggerElement={trigger}>{children}</CubeOverflowMenu>,
  )

describe('CubeOverflowMenu', () => {
  it('renders the trigger with the menu closed', () => {
    renderMenu(<CubeOverflowMenu.Item type="plain" title="Rename" />)

    expect(
      screen.getByRole('button', { name: 'Open menu' }),
    ).toBeInTheDocument()
    expect(isMenuOpen()).toBe(false)
  })

  it('toggles the menu when the trigger is clicked', async () => {
    const user = userEvent.setup()
    renderMenu(<CubeOverflowMenu.Item type="plain" title="Rename" />)

    const trigger = screen.getByRole('button', { name: 'Open menu' })

    await user.click(trigger)
    expect(isMenuOpen()).toBe(true)

    await user.click(trigger)
    expect(isMenuOpen()).toBe(false)
  })

  it("still calls the trigger's own onClick and ref", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    const ref = createRef<HTMLButtonElement>()
    renderMenu(
      <CubeOverflowMenu.Item type="plain" title="Rename" />,
      <button ref={ref} onClick={onClick}>
        Open menu
      </button>,
    )

    await user.click(screen.getByRole('button', { name: 'Open menu' }))

    expect(onClick).toHaveBeenCalledOnce()
    expect(ref.current).toBe(screen.getByRole('button', { name: 'Open menu' }))
  })

  it('closes the menu on an outside click', async () => {
    const user = userEvent.setup()
    render(
      <>
        <CubeOverflowMenu triggerElement={<button>Open menu</button>}>
          <CubeOverflowMenu.Item type="plain" title="Rename" />
        </CubeOverflowMenu>
        <p>Outside</p>
      </>,
    )

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    expect(isMenuOpen()).toBe(true)

    await user.click(screen.getByText('Outside'))
    expect(isMenuOpen()).toBe(false)
  })

  it('calls an item onClick and closes the menu', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    renderMenu(
      <CubeOverflowMenu.Item type="plain" title="Rename" onClick={onClick} />,
    )

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    await user.click(screen.getByText('Rename'))

    expect(onClick).toHaveBeenCalledOnce()
    expect(isMenuOpen()).toBe(false)
  })

  it('keeps the menu open after clicking a check-mark item', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    renderMenu(
      <CubeOverflowMenu.Item
        type="check-mark"
        title="Admin"
        isChecked={false}
        onClick={onClick}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    await user.click(screen.getByText('Admin'))

    expect(onClick).toHaveBeenCalledOnce()
    expect(isMenuOpen()).toBe(true)
  })

  it('switches a toggle item and keeps the menu open', async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()
    renderMenu(
      <CubeOverflowMenu.Item
        type="toggle"
        title="Notifications"
        checked={false}
        onCheckedChange={onCheckedChange}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    await user.click(screen.getByRole('switch', { name: 'Notifications' }))

    expect(onCheckedChange).toHaveBeenCalledWith(true)
    expect(isMenuOpen()).toBe(true)
  })

  it('does not call onClick on a disabled item', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    renderMenu(
      <CubeOverflowMenu.Item
        type="plain"
        title="Delete"
        disabled
        onClick={onClick}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    await user.click(screen.getByText('Delete'))

    expect(onClick).not.toHaveBeenCalled()
    expect(isMenuOpen()).toBe(true)
  })

  it('disables the toggle of a disabled toggle item', async () => {
    const user = userEvent.setup()
    renderMenu(
      <CubeOverflowMenu.Item
        type="toggle"
        title="Notifications"
        checked
        disabled
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Open menu' }))

    expect(screen.getByRole('switch', { name: 'Notifications' })).toBeDisabled()
  })

  it('renders the title, bold title and subtext', () => {
    renderMenu(
      <CubeOverflowMenu.Item
        type="plain"
        title="Rename"
        boldTitle
        subText="Change the name"
      />,
    )

    expect(screen.getByText('Rename')).toHaveClass('font-semibold')
    expect(screen.getByText('Change the name')).toBeInTheDocument()
  })

  it('shows the check mark only when checked', () => {
    renderMenu(
      <>
        <CubeOverflowMenu.Item type="check-mark" title="On" isChecked />
        <CubeOverflowMenu.Item
          type="check-mark"
          title="Off"
          isChecked={false}
        />
      </>,
    )

    const marks = getMenu().querySelectorAll('svg')
    expect(marks[0]).not.toHaveClass('invisible')
    expect(marks[1]).toHaveClass('invisible')
  })

  const typedItems: [CubeOverflowMenuItemType, ReactNode][] = [
    ['plain', <CubeOverflowMenu.Item key="i" type="plain" title="Item" />],
    [
      'menu-icon',
      <CubeOverflowMenu.Item
        key="i"
        type="menu-icon"
        title="Item"
        MenuIcon={MonochromeHome01}
      />,
    ],
    [
      'check-mark',
      <CubeOverflowMenu.Item
        key="i"
        type="check-mark"
        title="Item"
        isChecked
      />,
    ],
    [
      'toggle',
      <CubeOverflowMenu.Item key="i" type="toggle" title="Item" checked />,
    ],
    [
      'trailing-icon',
      <CubeOverflowMenu.Item
        key="i"
        type="trailing-icon"
        title="Item"
        TrailingIcon={MonochromePower}
      />,
    ],
    [
      'custom-leading-element',
      <CubeOverflowMenu.Item
        key="i"
        type="custom-leading-element"
        title="Item"
        element={<span data-testid="custom">!</span>}
      />,
    ],
  ]

  it.each(typedItems)('renders a %s item', async (type, item) => {
    const user = userEvent.setup()
    renderMenu(item)
    await user.click(screen.getByRole('button', { name: 'Open menu' }))

    expect(screen.getByText('Item')).toBeInTheDocument()

    const svgCount = getMenu().querySelectorAll('svg').length
    const expected: Record<CubeOverflowMenuItemType, () => void> = {
      plain: () => expect(svgCount).toBe(0),
      'menu-icon': () => expect(svgCount).toBe(1),
      'check-mark': () => expect(svgCount).toBe(1),
      toggle: () =>
        expect(
          screen.getByRole('switch', { name: 'Item' }),
        ).toBeInTheDocument(),
      'trailing-icon': () => expect(svgCount).toBe(1),
      'custom-leading-element': () =>
        expect(screen.getByTestId('custom')).toBeInTheDocument(),
    }
    expected[type]()
  })

  it('renders the menu title and divider', () => {
    renderMenu(
      <>
        <CubeOverflowMenu.Title>Catalog</CubeOverflowMenu.Title>
        <CubeOverflowMenu.Item type="plain" title="One" />
        <CubeOverflowMenu.Divider />
        <CubeOverflowMenu.Item type="plain" title="Two" />
      </>,
    )

    expect(screen.getByText('Catalog')).toBeInTheDocument()
    expect(getMenu().querySelector('.h-px')).toBeInTheDocument()
  })

  it('has no accessibility violations while open', async () => {
    const user = userEvent.setup()
    renderMenu(
      <>
        <CubeOverflowMenu.Title>Catalog</CubeOverflowMenu.Title>
        <CubeOverflowMenu.Item type="plain" title="Rename" onClick={vi.fn()} />
        <CubeOverflowMenu.Item type="toggle" title="Notify" checked />
      </>,
    )

    await user.click(screen.getByRole('button', { name: 'Open menu' }))

    // Scan `document.body` since the menu is portaled there. The `region`
    // rule is a page-level landmark check that doesn't apply to a component.
    expect(
      await axe(document.body, { rules: { region: { enabled: false } } }),
    ).toHaveNoViolations()
  })
})

describe('CubeOverflowMenu leading and trailing', () => {
  it('renders any leading and trailing content around the title', async () => {
    const user = userEvent.setup()
    renderMenu(
      <CubeOverflowMenu.Item
        title="Rename"
        subText="Change the name"
        leading={<span data-testid="lead">L</span>}
        trailing={<span data-testid="trail">T</span>}
      />,
    )
    await user.click(screen.getByRole('button', { name: 'Open menu' }))

    const lead = screen.getByTestId('lead')
    const title = screen.getByText('Rename')
    const trail = screen.getByTestId('trail')
    // Leading, then the title, then trailing, in document order.
    expect(
      lead.compareDocumentPosition(title) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
    expect(
      title.compareDocumentPosition(trail) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
  })

  it('renders no slot wrappers without leading or trailing content', () => {
    renderMenu(<CubeOverflowMenu.Item title="Rename" />)

    const item = screen.getByText('Rename').closest('[class*="px-6"]')!
    // Only the text column.
    expect(item.children).toHaveLength(1)
  })

  it('greys out the slots of a disabled item', () => {
    renderMenu(
      <CubeOverflowMenu.Item
        title="Rename"
        disabled
        leading={<span data-testid="lead">L</span>}
        trailing={<span data-testid="trail">T</span>}
      />,
    )

    for (const id of ['lead', 'trail']) {
      expect(screen.getByTestId(id).parentElement).toHaveClass(
        'group-[.group]:text-functional-disable-text',
      )
    }
  })

  it('closes the menu after a click by default', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    renderMenu(<CubeOverflowMenu.Item title="Rename" onClick={onClick} />)

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    await user.click(screen.getByText('Rename'))

    expect(onClick).toHaveBeenCalledOnce()
    expect(isMenuOpen()).toBe(false)
  })

  it('keeps the menu open with closeOnClick={false}', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    renderMenu(
      <CubeOverflowMenu.Item
        title="CUBE"
        closeOnClick={false}
        onClick={onClick}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    await user.click(screen.getByText('CUBE'))

    expect(onClick).toHaveBeenCalledOnce()
    expect(isMenuOpen()).toBe(true)
  })

  it('lets closeOnClick override the default of a type', async () => {
    const user = userEvent.setup()
    renderMenu(
      <CubeOverflowMenu.Item
        type="check-mark"
        title="Admin"
        isChecked={false}
        closeOnClick
        onClick={vi.fn()}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    await user.click(screen.getByText('Admin'))

    expect(isMenuOpen()).toBe(false)
  })

  it('works with a toggle as trailing content', async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()
    renderMenu(
      <CubeOverflowMenu.Item
        title="Notify"
        closeOnClick={false}
        trailing={
          <CubeToggle
            checked={false}
            aria-label="Notify"
            onCheckedChange={onCheckedChange}
          />
        }
        onClick={vi.fn()}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    await user.click(screen.getByRole('switch', { name: 'Notify' }))

    expect(onCheckedChange).toHaveBeenCalledWith(true)
    expect(isMenuOpen()).toBe(true)
  })

  it('bolds the title of a selected item', () => {
    renderMenu(
      <>
        <CubeOverflowMenu.Item title="On" isSelected />
        <CubeOverflowMenu.Item title="Off" />
      </>,
    )

    expect(screen.getByText('On')).toHaveClass('font-semibold')
    expect(screen.getByText('Off')).not.toHaveClass('font-semibold')
  })
})

describe('CubeOverflowMenu footer', () => {
  const renderWithFooter = (onFooterClick = vi.fn()) =>
    render(
      <CubeOverflowMenu
        data-testid="events"
        triggerElement={<button type="button">Open menu</button>}
        footer={
          <CubeOverflowMenu.Item
            title="See all events"
            trailing={<MonochromePower className="icon-md" />}
            onClick={onFooterClick}
          />
        }
      >
        <CubeOverflowMenu.Title>Recent Events</CubeOverflowMenu.Title>
        <CubeOverflowMenu.Item title="Event 1" />
        <CubeOverflowMenu.Item title="Event 2" />
      </CubeOverflowMenu>,
    )

  it('renders the footer after the list, outside its scroll area', () => {
    renderWithFooter()

    const menu = screen.getByTestId('events-menu')
    const list = screen.getByText('Event 1').closest('.overflow-y-auto')!
    const footer = screen.getByText('See all events')

    expect(menu).toHaveClass('max-h-[442px]')
    expect(menu).toContainElement(list as HTMLElement)
    expect(list).not.toContainElement(footer)
    expect(
      list.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
  })

  it('renders no footer area without a footer', () => {
    render(
      <CubeOverflowMenu
        data-testid="events"
        triggerElement={<button type="button">Open menu</button>}
      >
        <CubeOverflowMenu.Item title="Event 1" />
      </CubeOverflowMenu>,
    )

    expect(screen.getByTestId('events-menu').children).toHaveLength(1)
  })

  it('runs a footer item click and closes the menu', async () => {
    const user = userEvent.setup()
    const onFooterClick = vi.fn()
    renderWithFooter(onFooterClick)

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    await user.click(screen.getByText('See all events'))

    expect(onFooterClick).toHaveBeenCalledOnce()
    expect(isMenuOpen()).toBe(false)
  })

  it('tags footer items like the other items', () => {
    renderWithFooter()

    expect(
      screen
        .getAllByTestId('events-item')
        .map((i) => i.getAttribute('data-key')),
    ).toEqual(['Event 1', 'Event 2', 'See all events'])
  })

  it('has no accessibility violations while open', async () => {
    const user = userEvent.setup()
    renderWithFooter()

    await user.click(screen.getByRole('button', { name: 'Open menu' }))

    expect(
      await axe(document.body, { rules: { region: { enabled: false } } }),
    ).toHaveNoViolations()
  })
})

describe('CubeOverflowMenu.Skeleton', () => {
  const skeletonBars = () => getMenu().querySelectorAll('.cube-skeleton')

  it('stands in for an item, next to real titles and dividers', () => {
    renderMenu(
      <>
        <CubeOverflowMenu.Title>Admin</CubeOverflowMenu.Title>
        <CubeOverflowMenu.Skeleton />
        <CubeOverflowMenu.Divider />
        <CubeOverflowMenu.Skeleton />
      </>,
    )

    expect(screen.getByText('Admin')).toBeInTheDocument()
    // One title bar per skeleton item.
    expect(skeletonBars()).toHaveLength(2)
  })

  it.each([
    ['nothing else', {}, 1],
    ['a subtext bar', { hasSubText: true }, 2],
    ['a leading square', { hasLeading: true }, 2],
    ['a trailing square', { hasTrailing: true }, 2],
    [
      'every part',
      { hasSubText: true, hasLeading: true, hasTrailing: true },
      4,
    ],
  ])('adds %s', (_, props, bars) => {
    renderMenu(<CubeOverflowMenu.Skeleton {...props} />)

    expect(skeletonBars()).toHaveLength(bars)
  })

  it('puts the leading square before the title bar and the trailing after', () => {
    renderMenu(<CubeOverflowMenu.Skeleton hasLeading hasTrailing />)

    const [leading, title, trailing] = [...skeletonBars()]
    expect(leading).toHaveClass('size-4')
    expect(title).toHaveClass('h-[18px]')
    expect(trailing).toHaveClass('size-4')
  })

  it('is not tagged as an item', () => {
    render(
      <CubeOverflowMenu
        data-testid="events"
        triggerElement={<button type="button">Open menu</button>}
      >
        <CubeOverflowMenu.Skeleton hasSubText />
      </CubeOverflowMenu>,
    )

    expect(screen.queryByTestId('events-item')).not.toBeInTheDocument()
  })

  it('has no accessibility violations while open', async () => {
    const user = userEvent.setup()
    renderMenu(
      <>
        <CubeOverflowMenu.Title>Admin</CubeOverflowMenu.Title>
        <CubeOverflowMenu.Skeleton hasSubText hasLeading hasTrailing />
      </>,
    )

    await user.click(screen.getByRole('button', { name: 'Open menu' }))

    expect(
      await axe(document.body, { rules: { region: { enabled: false } } }),
    ).toHaveNoViolations()
  })
})

describe('CubeOverflowMenu test IDs', () => {
  const renderRowActions = (
    props: {
      testId?: string
      trigger?: ReactNode
      onDelete?: () => void
    } = {},
  ) =>
    render(
      <CubeOverflowMenu
        data-testid={props.testId}
        triggerElement={
          (props.trigger as never) ?? <button type="button">Actions</button>
        }
      >
        <CubeOverflowMenu.Title>Network</CubeOverflowMenu.Title>
        <CubeOverflowMenu.Item type="plain" title="Edit" onClick={vi.fn()} />
        <CubeOverflowMenu.Item
          type="plain"
          title="Delete"
          data-key="delete"
          onClick={props.onDelete ?? vi.fn()}
        />
      </CubeOverflowMenu>,
    )

  it('tags the trigger and the menu rendered in a portal', () => {
    const { container } = renderRowActions({ testId: 'row-actions' })

    expect(screen.getByTestId('row-actions-trigger')).toBe(
      screen.getByRole('button', { name: 'Actions' }),
    )
    expect(container).not.toContainElement(
      screen.getByTestId('row-actions-menu'),
    )
  })

  it('keeps a test ID the trigger already has', () => {
    renderRowActions({
      testId: 'row-actions',
      trigger: (
        <button type="button" data-testid="my-trigger">
          Actions
        </button>
      ),
    })

    expect(screen.getByTestId('my-trigger')).toBeInTheDocument()
    expect(screen.queryByTestId('row-actions-trigger')).not.toBeInTheDocument()
  })

  it('tags each item, keyed by its title unless it passes data-key', async () => {
    const user = userEvent.setup()
    const onDelete = vi.fn()
    renderRowActions({ testId: 'row-actions', onDelete })

    const items = screen.getAllByTestId('row-actions-item')
    expect(items.map((i) => i.getAttribute('data-key'))).toEqual([
      'Edit',
      'delete',
    ])

    await user.click(screen.getByTestId('row-actions-trigger'))
    const del = document.querySelector(
      '[data-testid="row-actions-item"][data-key="delete"]',
    )
    if (!del) throw new Error('delete item not found')
    await user.click(del)
    expect(onDelete).toHaveBeenCalledOnce()
  })

  it.each([undefined, ''])(
    'renders no test IDs for a data-testid of %j',
    (testId) => {
      renderRowActions({ testId })

      expect(document.body.querySelector('[data-testid]')).toBeNull()
      expect(document.body.querySelector('[data-key]')).toBeNull()
    },
  )
})

describe('CubeOverflowMenu empty trigger test ID', () => {
  it('uses the derived trigger ID when the trigger has an empty one', () => {
    render(
      <CubeOverflowMenu
        data-testid="row-actions"
        triggerElement={
          <button type="button" data-testid="">
            Actions
          </button>
        }
      >
        <CubeOverflowMenu.Item type="plain" title="Edit" onClick={vi.fn()} />
      </CubeOverflowMenu>,
    )

    expect(screen.getByTestId('row-actions-trigger')).toBe(
      screen.getByRole('button', { name: 'Actions' }),
    )
  })

  it('keeps the context value stable across re-renders', () => {
    const seen: unknown[] = []
    const Probe = () => {
      seen.push(useContext(CubeOverflowMenuContext))
      return null
    }
    // A new element each time, so React renders the menu and the probe again.
    const menu = () => (
      <CubeOverflowMenu
        data-testid="m"
        triggerElement={<button type="button">Open</button>}
      >
        <Probe />
      </CubeOverflowMenu>
    )
    const { rerender } = render(menu())
    rerender(menu())

    expect(seen.length).toBeGreaterThan(1)
    expect(new Set(seen).size).toBe(1)
  })
})
