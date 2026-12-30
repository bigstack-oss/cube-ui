import { type ReactNode, useState } from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { CubeUiLocaleProvider } from '@i18n/CubeUiLocaleProvider'
import i18n from '@i18n/i18n'
import { CubeOverflowMenu } from './CubeOverflowMenu'
import type { CubeOverflowMenuSearchProps } from './cubeOverflowMenuTypes'

// The menu is portaled into document.body; the outer element is the floating one.
const getOuter = () =>
  document.body.querySelector<HTMLDivElement>('body > .rounded-\\[5px\\]')!

const isMenuOpen = () => getOuter().style.visibility !== 'hidden'

const projects = ['Alpha', 'Beta', 'Gamma']

type SearchableMenuProps = {
  items?: string[]
  searchProps?: Partial<CubeOverflowMenuSearchProps>
  footer?: ReactNode
  testId?: string
  onSelect?: (title: string) => void
}

// A product keeps the text and decides the items, as the menu does not filter.
const SearchableMenu = (props: SearchableMenuProps) => {
  const {
    items = projects,
    searchProps,
    footer,
    testId,
    onSelect = () => undefined,
  } = props

  const [value, setValue] = useState('')
  const shown = items.filter((title) =>
    title.toLowerCase().includes(value.toLowerCase()),
  )

  return (
    <CubeOverflowMenu
      triggerElement={<button>Open menu</button>}
      footer={footer}
      data-testid={testId}
      search={
        <CubeOverflowMenu.Search
          label="Search projects"
          value={value}
          onChange={setValue}
          resultCount={shown.length}
          {...searchProps}
        />
      }
    >
      {shown.map((title) => (
        <CubeOverflowMenu.Item
          key={title}
          title={title}
          onClick={() => onSelect(title)}
        />
      ))}
    </CubeOverflowMenu>
  )
}

const getField = () =>
  screen.getByRole<HTMLInputElement>('textbox', { name: 'Search projects' })

const openWithMouse = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.click(screen.getByRole('button', { name: 'Open menu' }))
}

describe('CubeOverflowMenu search', () => {
  it('shows a named field above the items, outside the menu role', async () => {
    const user = userEvent.setup()
    render(<SearchableMenu />)
    await openWithMouse(user)

    const field = getField()
    const menu = screen.getByRole('menu')
    expect(menu).not.toContainElement(field)
    expect(getOuter()).toContainElement(field)
    // The field comes before the list, and controls it.
    expect(
      field.compareDocumentPosition(menu) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
    expect(field).toHaveAttribute('aria-controls', menu.id)
    expect(field).toHaveAttribute('placeholder', 'Search projects')
  })

  it('shows hover and focus with its border, as the other fields do', async () => {
    const user = userEvent.setup()
    render(<SearchableMenu />)
    await openWithMouse(user)

    expect(getField()).toHaveClass(
      'border',
      'border-transparent',
      'outline-none',
      'hover:border-functional-hover-primary',
      'focus:border-functional-hover-primary',
    )
  })

  it('uses its own placeholder', async () => {
    const user = userEvent.setup()
    render(<SearchableMenu searchProps={{ placeholder: 'Type a name' }} />)
    await openWithMouse(user)

    expect(getField()).toHaveAttribute('placeholder', 'Type a name')
  })

  it('keeps the menu role, name and trigger link on the list', async () => {
    const user = userEvent.setup()
    render(<SearchableMenu />)
    await openWithMouse(user)

    const trigger = screen.getByRole('button', { name: 'Open menu' })
    const menu = screen.getByRole('menu', { name: 'Open menu' })
    expect(trigger).toHaveAttribute('aria-controls', menu.id)
    expect(getOuter()).not.toHaveAttribute('role')
    expect(getOuter()).not.toHaveAttribute('id')
    expect(menu).toContainElement(
      screen.getByRole('menuitem', { name: 'Beta' }),
    )
  })

  it('keeps the footer inside the menu', async () => {
    const user = userEvent.setup()
    render(
      <SearchableMenu
        footer={<CubeOverflowMenu.Item title="See all" onClick={vi.fn()} />}
      />,
    )
    await openWithMouse(user)

    expect(screen.getByRole('menu')).toContainElement(
      screen.getByRole('menuitem', { name: 'See all' }),
    )
  })

  it('leaves a menu without a search field as it was', async () => {
    const user = userEvent.setup()
    render(
      <CubeOverflowMenu triggerElement={<button>Open menu</button>}>
        <CubeOverflowMenu.Item title="Alpha" />
      </CubeOverflowMenu>,
    )
    await user.click(screen.getByRole('button', { name: 'Open menu' }))

    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
    // The outer element is the menu, as before.
    expect(getOuter()).toHaveAttribute('role', 'menu')
    expect(getOuter()).toHaveFocus()
  })

  it.each([null, false, undefined])(
    'treats a search of %s as no field',
    async (search) => {
      const user = userEvent.setup()
      render(
        <CubeOverflowMenu
          triggerElement={<button>Open menu</button>}
          search={search}
        >
          <CubeOverflowMenu.Item title="Alpha" />
        </CubeOverflowMenu>,
      )
      await user.click(screen.getByRole('button', { name: 'Open menu' }))

      expect(getOuter()).toHaveAttribute('role', 'menu')
    },
  )

  describe('focus', () => {
    it('starts in the field when the mouse opens the menu', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu />)
      await openWithMouse(user)

      expect(getField()).toHaveFocus()
    })

    it('starts in the field when the keyboard opens the menu', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu />)
      screen.getByRole('button', { name: 'Open menu' }).focus()
      await user.keyboard('{ArrowDown}')

      expect(getField()).toHaveFocus()
    })

    it('selects an old query when the menu opens again, so typing replaces it', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu />)
      await openWithMouse(user)
      await user.keyboard('be')
      await user.keyboard('{ArrowDown}{Escape}')
      expect(isMenuOpen()).toBe(false)

      await openWithMouse(user)

      expect(getField()).toHaveFocus()
      expect(getField()).toHaveValue('be')
      expect(getField().selectionStart).toBe(0)
      expect(getField().selectionEnd).toBe(2)
    })

    it('moves back to the field when the trigger is used on an open menu', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu />)
      const trigger = screen.getByRole('button', { name: 'Open menu' })
      trigger.focus()
      await user.keyboard('{ArrowDown}')
      await user.keyboard('{ArrowDown}')
      expect(screen.getByRole('menuitem', { name: 'Alpha' })).toHaveFocus()

      trigger.focus()
      await user.keyboard('{ArrowDown}')
      expect(getField()).toHaveFocus()
    })

    it('goes back to the field when the focused item is removed', async () => {
      const user = userEvent.setup()
      const Removing = () => {
        const [items, setItems] = useState(projects)
        return (
          <CubeOverflowMenu
            triggerElement={<button>Open menu</button>}
            search={
              <CubeOverflowMenu.Search
                label="Search projects"
                value=""
                onChange={vi.fn()}
              />
            }
          >
            {items.map((title) => (
              <CubeOverflowMenu.Item
                key={title}
                title={title}
                closeOnClick={false}
                onClick={() =>
                  setItems((all) => all.filter((t) => t !== title))
                }
              />
            ))}
          </CubeOverflowMenu>
        )
      }
      render(<Removing />)
      await openWithMouse(user)
      await user.keyboard('{ArrowDown}')
      expect(screen.getByRole('menuitem', { name: 'Alpha' })).toHaveFocus()

      await user.keyboard('{Enter}')

      expect(screen.queryByRole('menuitem', { name: 'Alpha' })).toBeNull()
      expect(getField()).toHaveFocus()
    })
  })

  describe('pressing the padding around the field', () => {
    it('focuses the field, not the menu', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu />)
      await openWithMouse(user)
      await user.keyboard('{ArrowDown}')
      expect(screen.getByRole('menuitem', { name: 'Alpha' })).toHaveFocus()

      await user.click(getField().parentElement!)

      expect(getField()).toHaveFocus()
    })

    it('lets typing fill the field instead of starting the type-ahead', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu />)
      await openWithMouse(user)
      await user.keyboard('{ArrowDown}')

      await user.click(getField().parentElement!)
      await user.keyboard('g')

      expect(getField()).toHaveValue('g')
      expect(getField()).toHaveFocus()
    })

    it('leaves a press on the field itself alone', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu />)
      await openWithMouse(user)

      await user.click(getField())

      expect(getField()).toHaveFocus()
    })
  })

  describe('typing', () => {
    it('reports what is typed, and the product decides the items', async () => {
      const user = userEvent.setup()
      const onChange = vi.fn()
      render(
        <CubeOverflowMenu
          triggerElement={<button>Open menu</button>}
          search={
            <CubeOverflowMenu.Search
              label="Search projects"
              value=""
              onChange={onChange}
            />
          }
        >
          <CubeOverflowMenu.Item title="Alpha" />
          <CubeOverflowMenu.Item title="Beta" />
        </CubeOverflowMenu>,
      )
      await openWithMouse(user)

      await user.keyboard('be')

      expect(onChange).toHaveBeenNthCalledWith(1, 'b')
      expect(onChange).toHaveBeenNthCalledWith(2, 'e')
      // The menu did not filter: both items are still drawn.
      expect(screen.getAllByRole('menuitem')).toHaveLength(2)
    })

    it('does not start the typeahead: focus stays in the field', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu />)
      await openWithMouse(user)

      await user.keyboard('g')

      expect(getField()).toHaveFocus()
      expect(getField()).toHaveValue('g')
      expect(screen.getAllByRole('menuitem')).toHaveLength(1)
    })

    it('types a space instead of running an item', async () => {
      const user = userEvent.setup()
      const onSelect = vi.fn()
      render(<SearchableMenu onSelect={onSelect} />)
      await openWithMouse(user)

      await user.keyboard('a b')

      expect(getField()).toHaveValue('a b')
      expect(onSelect).not.toHaveBeenCalled()
    })

    it('does not run an item on Enter in the field', async () => {
      const user = userEvent.setup()
      const onSelect = vi.fn()
      render(<SearchableMenu onSelect={onSelect} />)
      await openWithMouse(user)

      await user.keyboard('{Enter}')

      expect(onSelect).not.toHaveBeenCalled()
      expect(isMenuOpen()).toBe(true)
    })

    it('keeps Home and End for the caret', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu />)
      await openWithMouse(user)

      await user.keyboard('{Home}{End}')

      expect(getField()).toHaveFocus()
    })

    it('still starts the typeahead from an item', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu />)
      await openWithMouse(user)
      await user.keyboard('{ArrowDown}')

      await user.keyboard('g')

      expect(screen.getByRole('menuitem', { name: 'Gamma' })).toHaveFocus()
    })
  })

  describe('arrow keys', () => {
    it('go from the field to the first item with ArrowDown', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu />)
      await openWithMouse(user)

      await user.keyboard('{ArrowDown}')

      expect(screen.getByRole('menuitem', { name: 'Alpha' })).toHaveFocus()
    })

    it('go from the field to the last item with ArrowUp', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu />)
      await openWithMouse(user)

      await user.keyboard('{ArrowUp}')

      expect(screen.getByRole('menuitem', { name: 'Gamma' })).toHaveFocus()
    })

    it('go back to the field from the first item with ArrowUp', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu />)
      await openWithMouse(user)
      await user.keyboard('{ArrowDown}')

      await user.keyboard('{ArrowUp}')

      expect(getField()).toHaveFocus()
    })

    it('go back to the field from the last item with ArrowDown', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu />)
      await openWithMouse(user)
      await user.keyboard('{ArrowUp}')
      expect(screen.getByRole('menuitem', { name: 'Gamma' })).toHaveFocus()

      await user.keyboard('{ArrowDown}')

      expect(getField()).toHaveFocus()
    })

    it('move between the items as before in the middle of the list', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu />)
      await openWithMouse(user)
      await user.keyboard('{ArrowDown}{ArrowDown}')
      expect(screen.getByRole('menuitem', { name: 'Beta' })).toHaveFocus()

      await user.keyboard('{ArrowUp}')
      expect(screen.getByRole('menuitem', { name: 'Alpha' })).toHaveFocus()
    })

    it('do nothing in the field when there are no items', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu items={[]} />)
      await openWithMouse(user)

      await user.keyboard('{ArrowDown}{ArrowUp}')

      expect(getField()).toHaveFocus()
    })

    it('go to the only item and back', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu items={['Alpha']} />)
      await openWithMouse(user)

      await user.keyboard('{ArrowDown}')
      expect(screen.getByRole('menuitem', { name: 'Alpha' })).toHaveFocus()
      await user.keyboard('{ArrowDown}')
      expect(getField()).toHaveFocus()
    })
  })

  describe('Escape', () => {
    it('clears a field that has text and keeps the menu open', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu />)
      await openWithMouse(user)
      await user.keyboard('be')
      expect(getField()).toHaveValue('be')

      await user.keyboard('{Escape}')

      expect(getField()).toHaveValue('')
      expect(getField()).toHaveFocus()
      expect(isMenuOpen()).toBe(true)
    })

    it('closes the menu when the field is empty, and focuses the trigger', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu />)
      await openWithMouse(user)

      await user.keyboard('{Escape}')

      expect(isMenuOpen()).toBe(false)
      expect(screen.getByRole('button', { name: 'Open menu' })).toHaveFocus()
    })

    it('closes the menu from an item, whatever the field holds', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu />)
      await openWithMouse(user)
      await user.keyboard('a{ArrowDown}')

      await user.keyboard('{Escape}')

      expect(isMenuOpen()).toBe(false)
    })

    it('asks the product to clear with an empty string', async () => {
      const user = userEvent.setup()
      const onChange = vi.fn()
      render(
        <CubeOverflowMenu
          triggerElement={<button>Open menu</button>}
          search={
            <CubeOverflowMenu.Search
              label="Search projects"
              value="be"
              onChange={onChange}
            />
          }
        >
          <CubeOverflowMenu.Item title="Beta" />
        </CubeOverflowMenu>,
      )
      await openWithMouse(user)

      await user.keyboard('{Escape}')

      expect(onChange).toHaveBeenCalledExactlyOnceWith('')
    })
  })

  describe('while an input method composes', () => {
    it.each(['ArrowDown', 'ArrowUp'])(
      'leaves %s to the input method: focus stays in the field',
      async (key) => {
        const user = userEvent.setup()
        render(<SearchableMenu />)
        await openWithMouse(user)

        fireEvent.keyDown(getField(), { key, isComposing: true })

        expect(getField()).toHaveFocus()
      },
    )

    it('leaves Escape to the input method: the text stays and the menu stays open', async () => {
      const user = userEvent.setup()
      const onChange = vi.fn()
      render(
        <CubeOverflowMenu
          triggerElement={<button>Open menu</button>}
          search={
            <CubeOverflowMenu.Search
              label="Search projects"
              value="ni"
              onChange={onChange}
            />
          }
        >
          <CubeOverflowMenu.Item title="Alpha" />
        </CubeOverflowMenu>,
      )
      await openWithMouse(user)

      fireEvent.keyDown(getField(), { key: 'Escape', isComposing: true })

      expect(onChange).not.toHaveBeenCalled()
      expect(isMenuOpen()).toBe(true)
    })

    it('uses the keys again once the composition ends', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu />)
      await openWithMouse(user)

      fireEvent.keyDown(getField(), { key: 'ArrowDown', isComposing: false })

      expect(screen.getByRole('menuitem', { name: 'Alpha' })).toHaveFocus()
    })
  })

  describe('announcements', () => {
    const getStatus = () => screen.getByRole('status')

    it('says how many items are left, and updates as it changes', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu />)
      await openWithMouse(user)
      expect(getStatus()).toHaveTextContent('3 results')

      await user.keyboard('a')
      // Alpha, Beta and Gamma all contain an "a".
      expect(getStatus()).toHaveTextContent('3 results')

      await user.keyboard('l')
      expect(getStatus()).toHaveTextContent(/^1 result$/)
    })

    it('says when nothing is left', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu />)
      await openWithMouse(user)

      await user.keyboard('zzz')

      expect(getStatus()).toHaveTextContent('No results')
    })

    it('is a status region, hidden from sight and not from screen readers', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu />)
      await openWithMouse(user)

      expect(getStatus()).toHaveClass('sr-only')
    })

    it('says nothing when the product gives no count', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu searchProps={{ resultCount: undefined }} />)
      await openWithMouse(user)

      expect(getStatus()).toBeEmptyDOMElement()
    })

    it('is translated', async () => {
      const user = userEvent.setup()
      render(
        <CubeUiLocaleProvider locale="zh-TW">
          <SearchableMenu />
        </CubeUiLocaleProvider>,
      )
      await openWithMouse(user)

      expect(await screen.findByRole('status')).toHaveTextContent('3 個結果')

      await act(() => i18n.changeLanguage('en-US'))
    })
  })

  describe('test IDs', () => {
    it('tags the field from the menu test ID', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu testId="projects" />)
      await openWithMouse(user)

      expect(screen.getByTestId('projects-search')).toBe(getField())
    })

    it('lets the field have its own', async () => {
      const user = userEvent.setup()
      render(
        <SearchableMenu
          testId="projects"
          searchProps={{ 'data-testid': 'find-project' }}
        />,
      )
      await openWithMouse(user)

      expect(screen.getByTestId('find-project')).toBe(getField())
      expect(screen.queryByTestId('projects-search')).not.toBeInTheDocument()
    })

    it('renders no test ID when there is none', async () => {
      const user = userEvent.setup()
      render(<SearchableMenu />)
      await openWithMouse(user)

      expect(getField()).not.toHaveAttribute('data-testid')
    })
  })

  it('has no accessibility violations', async () => {
    const user = userEvent.setup()
    render(<SearchableMenu />)
    await openWithMouse(user)

    // Scan `document.body` since the menu is portaled there. The `region`
    // rule is a page-level landmark check that doesn't apply to a component.
    expect(
      await axe(document.body, { rules: { region: { enabled: false } } }),
    ).toHaveNoViolations()
  })
})
