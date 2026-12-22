import {
  createRef,
  type KeyboardEvent,
  type ReactNode,
  useContext,
  useState,
} from 'react'
import { flushSync } from 'react-dom'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { MonochromePower } from '@icons'
import { CubeModal } from '../CubeModal/CubeModal'
import { CubeToggle } from '../CubeToggle/CubeToggle'
import { CubeOverflowMenu } from './CubeOverflowMenu'
import { CubeOverflowMenuContext } from './cubeOverflowMenuContext'
import type { CubeOverflowMenuPlacement } from './cubeOverflowMenuTypes'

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
    renderMenu(<CubeOverflowMenu.Item title="Rename" />)

    expect(
      screen.getByRole('button', { name: 'Open menu' }),
    ).toBeInTheDocument()
    expect(isMenuOpen()).toBe(false)
  })

  it('toggles the menu when the trigger is clicked', async () => {
    const user = userEvent.setup()
    renderMenu(<CubeOverflowMenu.Item title="Rename" />)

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
      <CubeOverflowMenu.Item title="Rename" />,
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
          <CubeOverflowMenu.Item title="Rename" />
        </CubeOverflowMenu>
        <p>Outside</p>
      </>,
    )

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    expect(isMenuOpen()).toBe(true)

    await user.click(screen.getByText('Outside'))
    expect(isMenuOpen()).toBe(false)
  })

  it('renders the menu title and divider', () => {
    renderMenu(
      <>
        <CubeOverflowMenu.Title>Catalog</CubeOverflowMenu.Title>
        <CubeOverflowMenu.Item title="One" />
        <CubeOverflowMenu.Divider />
        <CubeOverflowMenu.Item title="Two" />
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
        <CubeOverflowMenu.Item
          title="Rename"
          isSelected
          leading={<CubeOverflowMenu.CheckMark checked />}
          onClick={vi.fn()}
        />
        <CubeOverflowMenu.Divider />
        <CubeOverflowMenu.Group title="Settings">
          <CubeOverflowMenu.Item
            title="Notify"
            subText="By email"
            isSelected
            closeOnClick={false}
            onClick={vi.fn()}
            trailing={
              <CubeToggle
                checked
                aria-label="Notify"
                onCheckedChange={vi.fn()}
              />
            }
          />
        </CubeOverflowMenu.Group>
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

describe('CubeOverflowMenu.Item', () => {
  it('renders the title and subtext', () => {
    renderMenu(<CubeOverflowMenu.Item title="Rename" subText="Change it" />)

    expect(screen.getByText('Rename')).toBeInTheDocument()
    expect(screen.getByText('Change it')).toBeInTheDocument()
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

  it('calls onClick and closes the menu', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    renderMenu(<CubeOverflowMenu.Item title="Rename" onClick={onClick} />)

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    await user.click(screen.getByText('Rename'))

    expect(onClick).toHaveBeenCalledOnce()
    expect(isMenuOpen()).toBe(false)
  })

  it('keeps the menu open when an item without onClick is clicked', async () => {
    const user = userEvent.setup()
    renderMenu(<CubeOverflowMenu.Item title="Notify" />)

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    await user.click(screen.getByText('Notify'))

    expect(isMenuOpen()).toBe(true)
  })

  it('ignores clicks on a disabled item', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    renderMenu(
      <CubeOverflowMenu.Item title="Delete" disabled onClick={onClick} />,
    )

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    await user.click(screen.getByText('Delete'))

    expect(onClick).not.toHaveBeenCalled()
    expect(isMenuOpen()).toBe(true)
  })

  it('renders leading and trailing content around the title', () => {
    renderMenu(
      <CubeOverflowMenu.Item
        title="Rename"
        leading={<span data-testid="lead">L</span>}
        trailing={<span data-testid="trail">T</span>}
      />,
    )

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

  it('lays out several trailing elements in a row', () => {
    renderMenu(
      <CubeOverflowMenu.Item
        title="Power"
        trailing={
          <>
            <span data-testid="icon">I</span>
            <span data-testid="extra">E</span>
          </>
        }
      />,
    )

    const slot = screen.getByTestId('icon').parentElement!
    expect(slot).toContainElement(screen.getByTestId('extra'))
    expect(slot).toHaveClass('flex', 'gap-x-3.5')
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

  it('makes the row the switch when a toggle is shown in it', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    renderMenu(
      <CubeOverflowMenu.Item
        title="Notify"
        isSelected={false}
        closeOnClick={false}
        onClick={onClick}
        trailing={
          <CubeToggle
            checked={false}
            aria-label="Notify"
            onCheckedChange={vi.fn()}
          />
        }
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    const item = screen.getByRole('menuitemcheckbox', { name: 'Notify' })
    await user.click(screen.getByText('Notify'))

    expect(onClick).toHaveBeenCalledOnce()
    expect(isMenuOpen()).toBe(true)

    item.focus()
    await user.keyboard('{Enter} ')
    expect(onClick).toHaveBeenCalledTimes(3)
    expect(item).toHaveFocus()
    expect(isMenuOpen()).toBe(true)
  })

  it('keeps slot content out of reach, so the item has one action', () => {
    renderMenu(
      <CubeOverflowMenu.Item
        title="Rename"
        leading={<button data-testid="lead">L</button>}
        trailing={<button data-testid="trail">T</button>}
      />,
    )

    for (const id of ['lead', 'trail']) {
      expect(screen.getByTestId(id).parentElement).toHaveAttribute('inert')
    }
  })
})

describe('CubeOverflowMenu.CheckMark', () => {
  it('shows the check mark only when checked, keeping its space', () => {
    renderMenu(
      <>
        <CubeOverflowMenu.Item
          title="On"
          leading={<CubeOverflowMenu.CheckMark checked />}
        />
        <CubeOverflowMenu.Item
          title="Off"
          leading={<CubeOverflowMenu.CheckMark checked={false} />}
        />
      </>,
    )

    const [on, off] = [...getMenu().querySelectorAll('svg')]
    expect(on).not.toHaveClass('invisible')
    expect(off).toHaveClass('invisible')
    // Hidden, not removed, so the titles still line up.
    expect(off).toHaveClass('icon-md')
  })

  it('is hidden from assistive technology', () => {
    renderMenu(
      <CubeOverflowMenu.Item
        title="On"
        leading={<CubeOverflowMenu.CheckMark checked />}
      />,
    )

    expect(getMenu().querySelector('svg')).toHaveAttribute(
      'aria-hidden',
      'true',
    )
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

    expect(menu).toHaveClass(
      'max-h-[min(442px,var(--cube-floating-max-height,442px))]',
    )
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

  it('marks the menu as busy until every item has loaded', async () => {
    const user = userEvent.setup()
    const menu = (loading: number) => (
      <CubeOverflowMenu triggerElement={<button>Open menu</button>}>
        {[0, 1].map((i) =>
          i < loading ? (
            <CubeOverflowMenu.Skeleton key={`skeleton-${i}`} />
          ) : (
            <CubeOverflowMenu.Item key={i} title={`Item ${i}`} />
          ),
        )}
      </CubeOverflowMenu>
    )
    const { rerender } = render(menu(2))
    screen.getByRole('button', { name: 'Open menu' }).focus()
    await user.keyboard('{Enter}')

    // No item to focus yet, so the menu takes it and the arrows work later.
    expect(screen.getByRole('menu')).toHaveFocus()
    expect(screen.getByRole('menu')).toHaveAttribute('aria-busy', 'true')

    rerender(menu(1))
    expect(screen.getByRole('menu')).toHaveAttribute('aria-busy', 'true')

    rerender(menu(0))
    expect(screen.getByRole('menu')).not.toHaveAttribute('aria-busy')

    await user.keyboard('{ArrowDown}')
    expect(screen.getByRole('menuitem', { name: 'Item 0' })).toHaveFocus()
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
        <CubeOverflowMenu.Item title="Edit" onClick={vi.fn()} />
        <CubeOverflowMenu.Item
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
        <CubeOverflowMenu.Item title="Edit" onClick={vi.fn()} />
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

describe('CubeOverflowMenu roles', () => {
  const getTrigger = () => screen.getByRole('button', { name: 'Open menu' })

  it('tells what the trigger opens and whether it is open', async () => {
    const user = userEvent.setup()
    renderMenu(<CubeOverflowMenu.Item title="Rename" />)

    expect(getTrigger()).toHaveAttribute('aria-haspopup', 'menu')
    expect(getTrigger()).toHaveAttribute('aria-expanded', 'false')

    await user.click(getTrigger())

    expect(getTrigger()).toHaveAttribute('aria-expanded', 'true')
    // The trigger names the menu.
    expect(getTrigger()).toHaveAttribute(
      'aria-controls',
      screen.getByRole('menu', { name: 'Open menu' }).id,
    )
  })

  it('names the menu through an id the trigger already has', async () => {
    const user = userEvent.setup()
    renderMenu(
      <CubeOverflowMenu.Item title="Rename" />,
      <button id="my-trigger">Open menu</button>,
    )

    await user.click(getTrigger())

    expect(getTrigger()).toHaveAttribute('id', 'my-trigger')
    expect(screen.getByRole('menu', { name: 'Open menu' })).toBeVisible()
  })

  it('names an item by its title and describes it by its subtext', async () => {
    const user = userEvent.setup()
    renderMenu(
      <>
        <CubeOverflowMenu.Item
          title="Rename"
          subText="Change it"
          onClick={vi.fn()}
        />
        <CubeOverflowMenu.Item title="Delete" onClick={vi.fn()} />
      </>,
    )
    await user.click(getTrigger())

    expect(
      screen.getByRole('menuitem', { name: 'Rename' }),
    ).toHaveAccessibleDescription('Change it')
    expect(
      screen.getByRole('menuitem', { name: 'Delete' }),
    ).not.toHaveAttribute('aria-describedby')
  })

  it.each([true, false])(
    'tells whether a selectable item is selected (%s)',
    async (isSelected) => {
      const user = userEvent.setup()
      renderMenu(
        <CubeOverflowMenu.Item
          title="AWS"
          isSelected={isSelected}
          onClick={vi.fn()}
        />,
      )
      await user.click(getTrigger())

      expect(
        screen.getByRole('menuitemcheckbox', { name: 'AWS' }),
      ).toHaveAttribute('aria-checked', String(isSelected))
    },
  )

  it('marks an item that does nothing as disabled', async () => {
    const user = userEvent.setup()
    renderMenu(
      <>
        <CubeOverflowMenu.Item title="Run" onClick={vi.fn()} />
        <CubeOverflowMenu.Item title="Off" disabled onClick={vi.fn()} />
        <CubeOverflowMenu.Item title="Info" />
      </>,
    )
    await user.click(getTrigger())

    const item = (name: string) => screen.getByRole('menuitem', { name })
    expect(item('Run')).not.toHaveAttribute('aria-disabled')
    expect(item('Off')).toHaveAttribute('aria-disabled', 'true')
    expect(item('Info')).toHaveAttribute('aria-disabled', 'true')
  })

  it('names a group by its title, and separates with a separator', async () => {
    const user = userEvent.setup()
    renderMenu(
      <>
        <CubeOverflowMenu.Group title="Admin">
          <CubeOverflowMenu.Item title="Project 1" onClick={vi.fn()} />
        </CubeOverflowMenu.Group>
        <CubeOverflowMenu.Divider />
        <CubeOverflowMenu.Item title="Project 2" onClick={vi.fn()} />
      </>,
    )
    await user.click(getTrigger())

    const group = screen.getByRole('group', { name: 'Admin' })
    expect(group).toContainElement(
      screen.getByRole('menuitem', { name: 'Project 1' }),
    )
    expect(group).not.toContainElement(
      screen.getByRole('menuitem', { name: 'Project 2' }),
    )
    expect(screen.getByRole('separator')).toBeInTheDocument()
  })
})

describe('CubeOverflowMenu keyboard', () => {
  const getTrigger = () => screen.getByRole('button', { name: 'Open menu' })
  const getItem = (name: string) => screen.getByRole('menuitem', { name })

  const renderActions = (onRun = vi.fn()) => {
    render(
      <>
        <button>Before</button>
        <CubeOverflowMenu
          triggerElement={<button>Open menu</button>}
          footer={
            <CubeOverflowMenu.Item
              title="See all"
              onClick={() => onRun('See all')}
            />
          }
        >
          {['Edit', 'Share', 'Stop'].map((title) => (
            <CubeOverflowMenu.Item
              key={title}
              title={title}
              disabled={title === 'Share'}
              onClick={() => onRun(title)}
            />
          ))}
        </CubeOverflowMenu>
        <button>After</button>
      </>,
    )
    return onRun
  }

  it.each(['{Enter}', ' ', '{ArrowDown}'])(
    'opens on the first item with "%s"',
    async (key) => {
      const user = userEvent.setup()
      renderActions()

      getTrigger().focus()
      await user.keyboard(key)

      expect(isMenuOpen()).toBe(true)
      expect(getItem('Edit')).toHaveFocus()
    },
  )

  it("calls the trigger's own onKeyDown, which can keep the menu closed", async () => {
    const user = userEvent.setup()
    const onKeyDown = vi.fn((e: KeyboardEvent<HTMLElement>) =>
      e.preventDefault(),
    )
    renderMenu(
      <CubeOverflowMenu.Item title="Edit" />,
      <button onKeyDown={onKeyDown}>Open menu</button>,
    )

    getTrigger().focus()
    await user.keyboard('{ArrowDown}')

    expect(onKeyDown).toHaveBeenCalledOnce()
    expect(isMenuOpen()).toBe(false)
  })

  it('focuses the menu, not an item, when the mouse opens it', async () => {
    const user = userEvent.setup()
    renderActions()

    await user.click(getTrigger())
    expect(screen.getByRole('menu')).toHaveFocus()

    await user.keyboard('{ArrowDown}')
    expect(getItem('Edit')).toHaveFocus()
  })

  it('moves with the arrows, Home and End, around the ends', async () => {
    const user = userEvent.setup()
    renderActions()
    getTrigger().focus()
    await user.keyboard('{Enter}')

    for (const [key, name] of [
      ['{ArrowUp}', 'See all'],
      ['{ArrowDown}', 'Edit'],
      // A disabled item can still be reached, so it can be read.
      ['{ArrowDown}', 'Share'],
      ['{End}', 'See all'],
      ['{Home}', 'Edit'],
    ] as const) {
      await user.keyboard(key)
      expect(getItem(name)).toHaveFocus()
    }
  })

  it('moves to the item that starts with the typed text', async () => {
    const user = userEvent.setup()
    const onRun = renderActions()
    getTrigger().focus()
    await user.keyboard('{Enter}')

    // The same letter again goes to the next match.
    await user.keyboard('s')
    expect(getItem('Share')).toHaveFocus()
    await user.keyboard('s')
    expect(getItem('Stop')).toHaveFocus()

    // A space while typing is part of the text, not a click.
    await user.keyboard('{Home}')
    await user.keyboard('see a')
    expect(getItem('See all')).toHaveFocus()
    expect(onRun).not.toHaveBeenCalled()
  })

  it('starts over after a pause in typing', async () => {
    const user = userEvent.setup()
    renderActions()
    getTrigger().focus()
    await user.keyboard('{Enter}')

    await user.keyboard('st')
    expect(getItem('Stop')).toHaveFocus()
    await new Promise((resolve) => setTimeout(resolve, 600))
    await user.keyboard('e')
    expect(getItem('Edit')).toHaveFocus()
  })

  it.each(['{Enter}', ' '])(
    'runs the item with "%s", and focus is back on the trigger first',
    async (key) => {
      const user = userEvent.setup()
      let focusedAtRun: Element | null = null
      const onRun = renderActions(
        vi.fn(() => {
          focusedAtRun = document.activeElement
        }),
      )
      getTrigger().focus()
      await user.keyboard('{Enter}{End}')
      await user.keyboard(key)

      expect(onRun).toHaveBeenCalledExactlyOnceWith('See all')
      expect(isMenuOpen()).toBe(false)
      expect(getTrigger()).toHaveFocus()
      // So a dialog opened by the action gives focus back to the trigger.
      expect(focusedAtRun).toBe(getTrigger())
    },
  )

  it('does not run the first item while the opening key is held', () => {
    const onRun = renderActions()
    getTrigger().focus()
    fireEvent.keyDown(getTrigger(), { key: 'ArrowDown' })
    fireEvent.keyDown(getItem('Edit'), { key: 'Enter', repeat: true })

    expect(onRun).not.toHaveBeenCalled()
    expect(isMenuOpen()).toBe(true)
  })

  it('does not run a disabled item', async () => {
    const user = userEvent.setup()
    const onRun = renderActions()
    getTrigger().focus()
    await user.keyboard('{Enter}{ArrowDown}{Enter}')

    expect(onRun).not.toHaveBeenCalled()
    expect(getItem('Share')).toHaveFocus()
  })

  it('closes with Esc, and nothing around the menu sees the key', async () => {
    const user = userEvent.setup()
    const onWindowKeyDown = vi.fn()
    renderActions()
    getTrigger().focus()
    await user.keyboard('{Enter}')

    window.addEventListener('keydown', onWindowKeyDown)
    await user.keyboard('{Escape}')
    window.removeEventListener('keydown', onWindowKeyDown)

    expect(isMenuOpen()).toBe(false)
    expect(getTrigger()).toHaveFocus()
    // A modal listens on window and would close too.
    expect(onWindowKeyDown).not.toHaveBeenCalled()
  })

  it('closes with Tab, which then moves on from the trigger', async () => {
    const user = userEvent.setup()
    renderActions()
    getTrigger().focus()
    await user.keyboard('{Enter}')

    // The browser moves focus after keydown, from where it is by then. user-event
    // starts from the item instead, so this stops at what the browser is given.
    const isLeftToBrowser = fireEvent.keyDown(getItem('Edit'), { key: 'Tab' })

    expect(isLeftToBrowser).toBe(true)
    expect(isMenuOpen()).toBe(false)
    expect(getTrigger()).toHaveFocus()
  })

  it('leaves focus where an outside click put it', async () => {
    const user = userEvent.setup()
    renderActions()
    await user.click(getTrigger())
    await user.click(screen.getByRole('button', { name: 'After' }))

    expect(isMenuOpen()).toBe(false)
    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus()
  })
})

describe('CubeOverflowMenu with a modal', () => {
  it('gives focus back to the trigger after a modal its item opened', async () => {
    const user = userEvent.setup()
    const Page = () => {
      const [isOpen, setIsOpen] = useState(false)
      return (
        <>
          <CubeOverflowMenu triggerElement={<button>Open menu</button>}>
            <CubeOverflowMenu.Item
              title="Delete"
              onClick={() => setIsOpen(true)}
            />
          </CubeOverflowMenu>
          <CubeModal
            title="Delete?"
            isOpen={isOpen}
            onCloseClick={() => setIsOpen(false)}
          >
            Sure?
          </CubeModal>
        </>
      )
    }
    render(<Page />)
    screen.getByRole('button', { name: 'Open menu' }).focus()
    await user.keyboard('{Enter}{Enter}')

    const dialog = screen.getByRole('dialog', { name: 'Delete?' })
    expect(dialog).toContainElement(document.activeElement as HTMLElement)

    await user.keyboard('{Escape}')
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveFocus()
  })

  it('closes only the menu with Esc inside a modal', async () => {
    const user = userEvent.setup()
    const onCloseClick = vi.fn()
    render(
      <CubeModal title="Edit" isOpen onCloseClick={onCloseClick}>
        <CubeOverflowMenu triggerElement={<button>Open menu</button>}>
          <CubeOverflowMenu.Item title="Rename" onClick={vi.fn()} />
        </CubeOverflowMenu>
      </CubeModal>,
    )
    screen.getByRole('button', { name: 'Open menu' }).focus()
    await user.keyboard('{Enter}{Escape}')
    expect(isMenuOpen()).toBe(false)
    expect(onCloseClick).not.toHaveBeenCalled()

    await user.keyboard('{Escape}')
    expect(onCloseClick).toHaveBeenCalledOnce()
  })
})

describe('CubeOverflowMenu keyboard in unusual states', () => {
  const getTrigger = () => screen.getByRole('button', { name: 'Open menu' })
  const openWithKeyboard = async (user: ReturnType<typeof userEvent.setup>) => {
    getTrigger().focus()
    await user.keyboard('{Enter}')
  }

  it.each(['Enter', ' ', 'Escape'])(
    'ignores "%s" while it is still held after closing the menu',
    async (key) => {
      const user = userEvent.setup()
      const onWindowKeyDown = vi.fn()
      renderMenu(<CubeOverflowMenu.Item title="Edit" onClick={vi.fn()} />)
      await openWithKeyboard(user)
      fireEvent.keyDown(screen.getByRole('menuitem'), { key })
      expect(getTrigger()).toHaveFocus()

      // The repeat lands on the trigger: the browser would click it, and a
      // modal around it would see Esc.
      window.addEventListener('keydown', onWindowKeyDown)
      const held = fireEvent.keyDown(getTrigger(), { key, repeat: true })
      expect(held).toBe(false)
      expect(onWindowKeyDown).not.toHaveBeenCalled()

      // Once released, the key works again, held or not.
      fireEvent.keyUp(getTrigger(), { key })
      expect(fireEvent.keyDown(getTrigger(), { key })).toBe(true)
      expect(fireEvent.keyDown(getTrigger(), { key, repeat: true })).toBe(true)
      expect(onWindowKeyDown).toHaveBeenCalledTimes(2)
      window.removeEventListener('keydown', onWindowKeyDown)
    },
  )

  it('ends the wait at a new key press, even without a key up', async () => {
    const user = userEvent.setup()
    renderMenu(<CubeOverflowMenu.Item title="Edit" onClick={vi.fn()} />)
    await openWithKeyboard(user)
    fireEvent.keyDown(screen.getByRole('menuitem'), { key: 'Enter' })

    expect(fireEvent.keyDown(getTrigger(), { key: 'Enter' })).toBe(true)
    expect(
      fireEvent.keyDown(getTrigger(), { key: 'Enter', repeat: true }),
    ).toBe(true)
  })

  it('leaves the keys of a control that is not an item alone', async () => {
    const user = userEvent.setup()
    const onSeeAll = vi.fn()
    render(
      <CubeOverflowMenu
        triggerElement={<button>Open menu</button>}
        footer={<button onClick={onSeeAll}>See all</button>}
      >
        <input aria-label="Filter" />
        <CubeOverflowMenu.Item title="Edit" onClick={vi.fn()} />
      </CubeOverflowMenu>,
    )
    await user.click(getTrigger())

    await user.type(screen.getByRole('textbox', { name: 'Filter' }), 'e d')
    expect(screen.getByRole('textbox', { name: 'Filter' })).toHaveValue('e d')

    screen.getByRole('button', { name: 'See all' }).focus()
    await user.keyboard('{Enter}')
    expect(onSeeAll).toHaveBeenCalledOnce()

    await user.keyboard('{Escape}')
    expect(isMenuOpen()).toBe(false)
    expect(getTrigger()).toHaveFocus()
  })

  it('ignores keys from a modal rendered inside the menu', async () => {
    const user = userEvent.setup()
    renderMenu(
      <>
        <CubeOverflowMenu.Item title="Edit" onClick={vi.fn()} />
        <CubeModal title="Edit" isOpen onCloseClick={vi.fn()}>
          <input aria-label="Name" />
        </CubeModal>
      </>,
    )
    await user.click(getTrigger())
    const name = screen.getByRole('textbox', { name: 'Name' })
    name.focus()
    fireEvent.keyDown(name, { key: 'Tab' })

    expect(isMenuOpen()).toBe(true)
    expect(name).toHaveFocus()
  })

  it('keeps the keyboard working when the focused item goes away', async () => {
    const user = userEvent.setup()
    const List = () => {
      const [titles, setTitles] = useState(['One', 'Two'])
      return titles.map((title) => (
        <CubeOverflowMenu.Item
          key={title}
          title={title}
          closeOnClick={false}
          onClick={() => setTitles((prev) => prev.filter((t) => t !== title))}
        />
      ))
    }
    renderMenu(<List />)
    await openWithKeyboard(user)
    await user.keyboard('{Enter}')

    expect(screen.queryByText('One')).not.toBeInTheDocument()
    expect(isMenuOpen()).toBe(true)
    expect(screen.getByRole('menu')).toHaveFocus()

    await user.keyboard('{ArrowDown}')
    expect(screen.getByRole('menuitem', { name: 'Two' })).toHaveFocus()
  })

  it('does not take focus when an item goes away from a closed menu', async () => {
    const menu = (titles: string[]) => (
      <CubeOverflowMenu triggerElement={<button>Open menu</button>}>
        {titles.map((title) => (
          <CubeOverflowMenu.Item key={title} title={title} />
        ))}
      </CubeOverflowMenu>
    )
    const { rerender } = render(menu(['One', 'Two']))
    rerender(menu(['Two']))

    expect(document.body).toHaveFocus()
  })

  it('stays open when the clicked part of an item goes away', async () => {
    const user = userEvent.setup()
    const Switch = () => {
      const [isOn, setIsOn] = useState(true)
      return (
        <CubeOverflowMenu.Item
          title="Alerts"
          subText={isOn ? 'Enabled for all' : undefined}
          isSelected={isOn}
          closeOnClick={false}
          // The browser renders between two listeners of one click; jsdom does
          // not, so this makes it.
          onClick={() => flushSync(() => setIsOn(false))}
        />
      )
    }
    renderMenu(<Switch />)
    await user.click(getTrigger())
    await user.click(screen.getByText('Enabled for all'))

    expect(screen.queryByText('Enabled for all')).not.toBeInTheDocument()
    expect(isMenuOpen()).toBe(true)
  })

  it('goes to the first item with Down when the menu is already open', async () => {
    const user = userEvent.setup()
    renderMenu(<CubeOverflowMenu.Item title="Edit" onClick={vi.fn()} />)
    await user.click(getTrigger())
    getTrigger().focus()
    await user.keyboard('{ArrowDown}')

    expect(screen.getByRole('menuitem', { name: 'Edit' })).toHaveFocus()
  })
})

describe('CubeOverflowMenu placement', () => {
  const VIEWPORT = { width: 1511, height: 760 }

  const rect = (left: number, top: number, width: number, height: number) =>
    ({
      left,
      top,
      width,
      height,
      right: left + width,
      bottom: top + height,
      x: left,
      y: top,
    }) as DOMRect

  // jsdom has no layout: the trigger sits at (400, 300) and is 34 x 34, and
  // the menu is 160 x 100, in a 1511 x 760 window.
  const mockLayout = (trigger = rect(400, 300, 34, 34)) => {
    Object.defineProperty(document.documentElement, 'clientWidth', {
      configurable: true,
      value: VIEWPORT.width,
    })
    Object.defineProperty(document.documentElement, 'clientHeight', {
      configurable: true,
      value: VIEWPORT.height,
    })
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
      function (this: HTMLElement) {
        return this.getAttribute('role') === 'menu'
          ? rect(0, 0, 160, 100)
          : trigger
      },
    )
  }

  afterEach(() => {
    vi.restoreAllMocks()
    Reflect.deleteProperty(document.documentElement, 'clientWidth')
    Reflect.deleteProperty(document.documentElement, 'clientHeight')
  })

  const openAt = async (
    placement?: CubeOverflowMenuPlacement,
    trigger?: DOMRect,
  ) => {
    mockLayout(trigger)
    const user = userEvent.setup()
    render(
      <CubeOverflowMenu
        triggerElement={<button>Open menu</button>}
        placement={placement}
      >
        <CubeOverflowMenu.Item title="Rename" />
      </CubeOverflowMenu>,
    )
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    return getMenu()
  }

  it('opens below the trigger by default, lined up with its left edge', async () => {
    const menu = await openAt()

    expect(menu.style.left).toBe('400px')
    expect(menu.style.top).toBe('342px')
  })

  it.each<[CubeOverflowMenuPlacement, string, string]>([
    ['bottom-right', '274px', '342px'],
    ['top-left', '400px', '192px'],
    ['top-right', '274px', '192px'],
    ['right-top', '442px', '300px'],
    ['right-bottom', '442px', '234px'],
    ['left-top', '232px', '300px'],
    ['left-bottom', '232px', '234px'],
  ])('puts a %s menu at left %s, top %s', async (placement, left, top) => {
    const menu = await openAt(placement)

    expect(menu.style.left).toBe(left)
    expect(menu.style.top).toBe(top)
  })

  it('leaves 8px between the trigger and a menu beside it', async () => {
    const menu = await openAt('right-top')

    // The trigger's right edge is 434.
    expect(parseFloat(menu.style.left) - 434).toBe(8)
  })

  it('opens on the other side when there is no room', async () => {
    // The trigger is 34px from the right edge of the window.
    const menu = await openAt('right-top', rect(1443, 300, 34, 34))

    expect(menu.style.left).toBe('1275px')
  })

  it('keeps the menu a menu: it stays reachable from the keyboard', async () => {
    const user = userEvent.setup()
    mockLayout()
    render(
      <CubeOverflowMenu
        triggerElement={<button>Open menu</button>}
        placement="right-top"
      >
        <CubeOverflowMenu.Item title="Rename" onClick={vi.fn()} />
      </CubeOverflowMenu>,
    )
    const trigger = screen.getByRole('button', { name: 'Open menu' })
    trigger.focus()
    await user.keyboard('{ArrowDown}')

    expect(screen.getByRole('menuitem', { name: 'Rename' })).toHaveFocus()
    await user.keyboard('{Escape}')
    expect(trigger).toHaveFocus()
    expect(isMenuOpen()).toBe(false)
  })
})
