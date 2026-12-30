import { Fragment, type ReactNode } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { CubeOverflowMenu } from './CubeOverflowMenu'

// The menu is portaled into document.body; the outer element is the floating one.
const getOuter = () =>
  document.body.querySelector<HTMLDivElement>('body > .rounded-\\[5px\\]')!

const isMenuOpen = () => getOuter().style.visibility !== 'hidden'

const areas = [
  { title: 'Admin', items: ['Project 1', 'Project 2'] },
  { title: 'Member', items: ['Project 3', 'Project 4'] },
]

type MenuOptions = { scrollGroups?: boolean; search?: ReactNode }

const renderMenu = (options: MenuOptions = {}) =>
  render(
    <CubeOverflowMenu
      triggerElement={<button>Open menu</button>}
      scrollGroups={options.scrollGroups}
      search={options.search}
    >
      {areas.map((area, index) => (
        <Fragment key={area.title}>
          {index > 0 && <CubeOverflowMenu.Divider />}
          <CubeOverflowMenu.Group title={area.title}>
            {area.items.map((title) => (
              <CubeOverflowMenu.Item key={title} title={title} />
            ))}
          </CubeOverflowMenu.Group>
        </Fragment>
      ))}
    </CubeOverflowMenu>,
  )

const open = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.click(screen.getByRole('button', { name: 'Open menu' }))
}

describe('CubeOverflowMenu scrollGroups', () => {
  it('makes each group a scroll area of its own, up to 204px', async () => {
    const user = userEvent.setup()
    renderMenu({ scrollGroups: true })
    await open(user)

    for (const { title } of areas) {
      expect(screen.getByRole('group', { name: title })).toHaveClass(
        'cube-scrollbar',
        'max-h-[204px]',
        'overflow-y-auto',
        'min-h-0',
        'shrink',
      )
    }
  })

  it('lets the areas shrink first when the window has little room', async () => {
    const user = userEvent.setup()
    renderMenu({ scrollGroups: true })
    await open(user)

    // The areas shrink, the dividers do not.
    expect(screen.getByRole('group', { name: 'Admin' })).toHaveClass('shrink')
    expect(screen.getByRole('separator')).toHaveClass('shrink-0')
  })

  it('holds no scroll of its own while it holds groups: the areas scroll', async () => {
    const user = userEvent.setup()
    renderMenu({ scrollGroups: true })
    await open(user)

    const list = screen.getByRole('group', { name: 'Admin' }).parentElement!
    expect(list).toHaveClass(
      'flex-col',
      'min-h-0',
      'has-[>[role=group]]:overflow-hidden',
      'has-[>[role=group]]:py-0',
    )
  })

  it('still scrolls, with padding, what is outside any group', async () => {
    const user = userEvent.setup()
    render(
      <CubeOverflowMenu
        triggerElement={<button>Open menu</button>}
        scrollGroups
      >
        <CubeOverflowMenu.Item title="No results" />
      </CubeOverflowMenu>,
    )
    await open(user)

    const list = screen.getByRole('menuitem', {
      name: 'No results',
    }).parentElement!
    // Only a list that holds a group gives up its own scroll and padding.
    expect(list).toHaveClass('cube-scrollbar', 'overflow-y-auto', 'py-2')
  })

  it('is as tall as its areas, not capped at 442px', async () => {
    const user = userEvent.setup()
    renderMenu({ scrollGroups: true })
    await open(user)

    expect(getOuter().className).not.toContain('442px')
    expect(getOuter()).toHaveClass(
      'max-h-[var(--cube-floating-max-height,100vh)]',
    )
  })

  it('puts the divider between the areas without a margin', async () => {
    const user = userEvent.setup()
    renderMenu({ scrollGroups: true })
    await open(user)

    expect(screen.getByRole('separator')).not.toHaveClass('my-2')
  })

  it('keeps every group named by its title, and the items reachable', async () => {
    const user = userEvent.setup()
    renderMenu({ scrollGroups: true })
    await open(user)

    const admin = screen.getByRole('group', { name: 'Admin' })
    expect(admin).toContainElement(
      screen.getByRole('menuitem', { name: 'Project 2' }),
    )
    expect(screen.getByRole('menu')).toContainElement(admin)
  })

  it('moves the arrow keys from one area into the next, and back', async () => {
    const user = userEvent.setup()
    renderMenu({ scrollGroups: true })
    screen.getByRole('button', { name: 'Open menu' }).focus()
    await user.keyboard('{ArrowDown}')
    expect(screen.getByRole('menuitem', { name: 'Project 1' })).toHaveFocus()

    await user.keyboard('{ArrowDown}{ArrowDown}')
    expect(screen.getByRole('menuitem', { name: 'Project 3' })).toHaveFocus()
    expect(screen.getByRole('group', { name: 'Member' })).toContainElement(
      document.activeElement as HTMLElement,
    )

    await user.keyboard('{ArrowUp}')
    expect(screen.getByRole('menuitem', { name: 'Project 2' })).toHaveFocus()
  })

  it('works under a search field, which stays above the areas', async () => {
    const user = userEvent.setup()
    renderMenu({
      scrollGroups: true,
      search: (
        <CubeOverflowMenu.Search
          label="Search projects"
          value=""
          onChange={vi.fn()}
        />
      ),
    })
    await open(user)

    const field = screen.getByRole('textbox', { name: 'Search projects' })
    expect(field).toHaveFocus()
    expect(screen.getByRole('menu')).not.toContainElement(field)
    expect(getOuter()).toHaveClass(
      'max-h-[var(--cube-floating-max-height,100vh)]',
    )

    await user.keyboard('{ArrowDown}')
    expect(screen.getByRole('menuitem', { name: 'Project 1' })).toHaveFocus()
  })

  it('has no accessibility violations', async () => {
    const user = userEvent.setup()
    renderMenu({ scrollGroups: true })
    await open(user)

    expect(
      await axe(document.body, { rules: { region: { enabled: false } } }),
    ).toHaveNoViolations()
  })

  it('opens and closes as before', async () => {
    const user = userEvent.setup()
    renderMenu({ scrollGroups: true })

    await open(user)
    expect(isMenuOpen()).toBe(true)
    await user.keyboard('{Escape}')
    expect(isMenuOpen()).toBe(false)
  })
})

describe('CubeOverflowMenu without scrollGroups', () => {
  it('keeps one list that scrolls for all the groups', async () => {
    const user = userEvent.setup()
    renderMenu()
    await open(user)

    const list = screen.getByRole('group', { name: 'Admin' }).parentElement!
    expect(list).toHaveClass('cube-scrollbar', 'overflow-y-auto', 'py-2')
    expect(list).not.toHaveClass('overflow-hidden')
    expect(getOuter()).toHaveClass(
      'max-h-[min(442px,var(--cube-floating-max-height,442px))]',
    )
  })

  it('leaves the groups and the divider as they were', async () => {
    const user = userEvent.setup()
    renderMenu()
    await open(user)

    const admin = screen.getByRole('group', { name: 'Admin' })
    expect(admin).not.toHaveAttribute('class')
    expect(screen.getByRole('separator')).toHaveClass('my-2')
    expect(screen.getByRole('separator')).not.toHaveClass('shrink-0')
  })

  it('treats scrollGroups={false} the same', async () => {
    const user = userEvent.setup()
    renderMenu({ scrollGroups: false })
    await open(user)

    expect(screen.getByRole('group', { name: 'Admin' })).not.toHaveAttribute(
      'class',
    )
  })
})
