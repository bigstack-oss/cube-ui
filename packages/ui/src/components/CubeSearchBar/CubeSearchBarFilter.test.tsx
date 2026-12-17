import { useState, type ReactNode } from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import i18n from '@i18n/i18n'
import { CubeModal } from '../CubeModal/CubeModal'
import { CubeSearchBarFilter } from './CubeSearchBarFilter'
import type { CubeSearchBarFilterProps } from './cubeSearchBarTypes'

const options = ['Suggestion', 'Recommendation', 'Alternative']

type FilterProps = Omit<CubeSearchBarFilterProps, 'value' | 'children'> & {
  initialValue?: string
  onItemClick?: (option: string) => void
  renderItems?: (value: string) => ReactNode
}

// A controlled filter whose items match the typed value.
const ControlledFilter = (props: FilterProps) => {
  const { initialValue = '', onItemClick, renderItems, ...rest } = props
  const [value, setValue] = useState(initialValue)

  return (
    <CubeSearchBarFilter
      {...rest}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onInputClear={() => setValue('')}
    >
      {renderItems
        ? (renderItems(value) as CubeSearchBarFilterProps['children'])
        : options
            .filter((o) => o.toLowerCase().includes(value.toLowerCase()))
            .map((o) => (
              <CubeSearchBarFilter.Item
                key={o}
                onClick={() => onItemClick?.(o)}
              >
                {o}
              </CubeSearchBarFilter.Item>
            ))}
    </CubeSearchBarFilter>
  )
}

const getInput = () => screen.getByRole('combobox', { name: 'Search' })

// The menu is portaled to `document.body` and hidden with
// `visibility: hidden` while closed.
const getMenu = () =>
  document.body.querySelector<HTMLElement>(':scope > div.z-10')!

const isMenuOpen = () => getMenu().style.visibility !== 'hidden'

describe('CubeSearchBarFilter', () => {
  it('renders a text input with the default placeholder and no clear icon', () => {
    render(<ControlledFilter />)

    expect(getInput()).toHaveAttribute('type', 'text')
    expect(getInput()).toHaveAttribute('placeholder', 'Search')
    expect(getInput()).toHaveAttribute('autocomplete', 'off')
    expect(getInput()).toHaveClass(
      'pr-9',
      'rounded-[5px]',
      'bg-scene-background',
    )
    expect(document.querySelectorAll('svg')).toHaveLength(1)
    expect(isMenuOpen()).toBe(false)
  })

  it('opens the menu with matching items while typing', async () => {
    const user = userEvent.setup()
    render(<ControlledFilter />)

    await user.type(getInput(), 'al')

    expect(isMenuOpen()).toBe(true)
    expect(getMenu()).toHaveTextContent('Alternative')
    expect(getMenu()).not.toHaveTextContent('Suggestion')
    expect(getInput()).toHaveClass('pr-[56px]')
  })

  it('calls an item onClick', async () => {
    const user = userEvent.setup()
    const onItemClick = vi.fn()
    render(<ControlledFilter onItemClick={onItemClick} />)

    await user.type(getInput(), 'rec')
    await user.click(screen.getByText('Recommendation'))

    expect(onItemClick).toHaveBeenCalledWith('Recommendation')
  })

  it('stays closed without items', async () => {
    const user = userEvent.setup()
    render(<ControlledFilter renderItems={() => []} />)

    await user.type(getInput(), 'abc')

    expect(isMenuOpen()).toBe(false)
  })

  it('closes on an outside click and keeps the value', async () => {
    const user = userEvent.setup()
    render(
      <>
        <ControlledFilter />
        <button type="button">Outside</button>
      </>,
    )

    await user.type(getInput(), 'a')
    expect(isMenuOpen()).toBe(true)

    await user.click(screen.getByRole('button', { name: 'Outside' }))

    expect(isMenuOpen()).toBe(false)
    expect(getInput()).toHaveValue('a')
  })

  it('clears the value with the clear icon', async () => {
    const user = userEvent.setup()
    render(<ControlledFilter initialValue="alt" />)

    // Clear icon, then search icon.
    const [clear] = document.querySelectorAll('svg')
    await user.click(clear!)

    expect(getInput()).toHaveValue('')
    expect(document.querySelectorAll('svg')).toHaveLength(1)
  })

  it('uses a custom placeholder, id and className', () => {
    render(
      <ControlledFilter
        placeholder="Find a node"
        id="node-search"
        className="w-[300px]"
      />,
    )

    // The placeholder is also the input's name, unless the app gives one.
    const input = screen.getByRole('combobox', { name: 'Find a node' })
    expect(input).toHaveAttribute('placeholder', 'Find a node')
    expect(input).toHaveAttribute('id', 'node-search')
    expect(input).toHaveClass('w-[300px]')
  })

  it('adds no empty name when there is no placeholder', () => {
    render(<ControlledFilter placeholder="" />)

    expect(screen.getByRole('combobox')).not.toHaveAttribute('aria-label')
  })

  it('shows a skeleton while loading', () => {
    const { container } = render(<ControlledFilter isLoading />)

    expect(
      screen.queryByRole('combobox', { name: 'Search' }),
    ).not.toBeInTheDocument()
    expect(container.firstChild).toHaveClass(
      'cube-skeleton',
      'h-[34px]',
      'rounded-[5px]',
    )
  })

  it('translates the placeholder in zh-TW', async () => {
    await act(() => i18n.changeLanguage('zh-TW'))
    render(<ControlledFilter />)

    const input = screen.getByRole('combobox', { name: '搜尋' })
    expect(input).toHaveAttribute('placeholder', '搜尋')

    await act(() => i18n.changeLanguage('en-US'))
  })

  it('has no axe violations', async () => {
    const { container } = render(<ControlledFilter initialValue="a" />)

    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('CubeSearchBarFilter test IDs', () => {
  const Harness = (props: { testId?: string }) => {
    const [value, setValue] = useState('')
    return (
      <CubeSearchBarFilter
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onInputClear={() => setValue('')}
        data-testid={props.testId}
      >
        <CubeSearchBarFilter.Item onClick={vi.fn()}>
          web-net
        </CubeSearchBarFilter.Item>
        <CubeSearchBarFilter.Item data-key="n-2" onClick={vi.fn()}>
          db-net
        </CubeSearchBarFilter.Item>
      </CubeSearchBarFilter>
    )
  }

  it('puts data-testid on the input and tags the clear icon, menu and options', async () => {
    const user = userEvent.setup()
    const { container } = render(<Harness testId="filter" />)

    const input = screen.getByTestId('filter')
    expect(input.tagName).toBe('INPUT')
    await user.type(input, 'net')

    expect(screen.getByTestId('filter-clear')).toBeInTheDocument()
    expect(container).not.toContainElement(screen.getByTestId('filter-menu'))
    expect(
      screen
        .getAllByTestId('filter-option')
        .map((o) => o.getAttribute('data-key')),
    ).toEqual(['web-net', 'n-2'])
  })

  it.each([undefined, ''])(
    'renders no test IDs for a data-testid of %j',
    async (testId) => {
      const user = userEvent.setup()
      render(<Harness testId={testId} />)

      await user.type(screen.getByRole('combobox', { name: 'Search' }), 'net')

      expect(document.body.querySelector('[data-testid]')).toBeNull()
      expect(document.body.querySelector('[data-key]')).toBeNull()
    },
  )
})

describe('CubeSearchBarFilter keyboard', () => {
  it('clears with an Enter on "Clear Search" and returns focus to the input', async () => {
    const user = userEvent.setup()
    render(<ControlledFilter placeholder="Search" initialValue="app" />)

    const input = screen.getByRole('combobox', { name: 'Search' })
    screen.getByRole('button', { name: 'Clear Search' }).focus()
    await user.keyboard('{Enter}')

    expect(input).toHaveValue('')
    expect(input).toHaveFocus()
  })

  it('clears with a Space on "Clear Search"', async () => {
    const user = userEvent.setup()
    render(<ControlledFilter placeholder="Search" initialValue="app" />)

    screen.getByRole('button', { name: 'Clear Search' }).focus()
    await user.keyboard(' ')

    expect(screen.getByRole('combobox', { name: 'Search' })).toHaveValue('')
  })

  it('disables "Clear Search" when the search bar is disabled', () => {
    render(
      <ControlledFilter placeholder="Search" initialValue="app" disabled />,
    )

    expect(screen.getByRole('button', { name: 'Clear Search' })).toBeDisabled()
  })

  it('keeps a callback ref attached while typing, and runs its cleanup', async () => {
    const user = userEvent.setup()
    const cleanup = vi.fn()
    const ref = vi.fn(() => cleanup)
    const { unmount } = render(
      <ControlledFilter placeholder="Search" ref={ref} />,
    )

    await user.type(screen.getByRole('combobox', { name: 'Search' }), 'ap')
    expect(ref).toHaveBeenCalledOnce()

    unmount()
    expect(cleanup).toHaveBeenCalledOnce()
  })

  it('hides the search icon from assistive technology', () => {
    render(<ControlledFilter placeholder="Search" />)

    expect(document.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })
})

describe('CubeSearchBarFilter suggestions as a listbox', () => {
  const getCombobox = () => screen.getByRole('combobox', { name: 'Search' })
  const activeOption = () => {
    const id = getCombobox().getAttribute('aria-activedescendant')
    return id ? document.getElementById(id) : null
  }

  it('is a named combobox that controls a listbox of items', async () => {
    const user = userEvent.setup()
    render(<ControlledFilter />)

    expect(getCombobox()).toHaveAttribute('aria-expanded', 'false')
    expect(getCombobox()).toHaveAttribute('aria-autocomplete', 'list')

    await user.type(getCombobox(), 'e')

    expect(getCombobox()).toHaveAttribute('aria-expanded', 'true')
    const listbox = screen.getByRole('listbox', { name: 'Search' })
    expect(getCombobox()).toHaveAttribute('aria-controls', listbox.id)
    expect(
      screen.getAllByRole('option').map((option) => option.textContent),
    ).toEqual(options)
  })

  it('names the input after a custom placeholder or an aria-label', () => {
    const { rerender } = render(<ControlledFilter placeholder="Filter rows" />)
    expect(
      screen.getByRole('combobox', { name: 'Filter rows' }),
    ).toBeInTheDocument()

    rerender(<ControlledFilter aria-label="Narrow the table" />)
    expect(
      screen.getByRole('combobox', { name: 'Narrow the table' }),
    ).toBeInTheDocument()
  })

  it('picks the second item with Down, Down, Enter while focus stays in the input', async () => {
    const user = userEvent.setup()
    const onItemClick = vi.fn()
    render(<ControlledFilter onItemClick={onItemClick} />)

    await user.type(getCombobox(), 'e')
    expect(getCombobox()).not.toHaveAttribute('aria-activedescendant')
    await user.keyboard('{ArrowDown}')
    expect(activeOption()).toHaveTextContent('Suggestion')
    await user.keyboard('{ArrowDown}{Enter}')

    expect(onItemClick).toHaveBeenCalledExactlyOnceWith('Recommendation')
    expect(getCombobox()).toHaveFocus()
  })

  it('moves back to the text with Up from the first item, and stops at the last', async () => {
    const user = userEvent.setup()
    render(<ControlledFilter />)

    await user.type(getCombobox(), 'e')
    await user.keyboard('{ArrowDown}{ArrowUp}')
    expect(activeOption()).toBeNull()
    await user.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}')
    expect(activeOption()).toHaveTextContent('Alternative')
  })

  it('does not choose anything with Enter while no item is active', async () => {
    const user = userEvent.setup()
    const onItemClick = vi.fn()
    render(<ControlledFilter onItemClick={onItemClick} />)

    await user.type(getCombobox(), 'e')
    const notPrevented = fireEvent.keyDown(getCombobox(), { key: 'Enter' })

    expect(notPrevented).toBe(true)
    expect(onItemClick).not.toHaveBeenCalled()
  })

  it('closes the list with Escape, then clears the text with the next one', async () => {
    const user = userEvent.setup()
    render(<ControlledFilter />)

    await user.type(getCombobox(), 'e')
    await user.keyboard('{Escape}')
    expect(isMenuOpen()).toBe(false)
    expect(getCombobox()).toHaveValue('e')

    await user.keyboard('{Escape}')
    expect(getCombobox()).toHaveValue('')
    expect(getCombobox()).toHaveFocus()
  })

  it('leaves the keys to an IME while it composes', async () => {
    const user = userEvent.setup()
    render(<ControlledFilter />)

    await user.type(getCombobox(), 'e')
    await user.keyboard('{ArrowDown}')
    const active = getCombobox().getAttribute('aria-activedescendant')

    // Escape cancels the composition, the arrows pick a candidate, and Enter
    // confirms one. Safari sends that Enter with keyCode 229.
    fireEvent.keyDown(getCombobox(), { key: 'ArrowDown', isComposing: true })
    fireEvent.keyDown(getCombobox(), { key: 'Enter', keyCode: 229 })
    fireEvent.keyDown(getCombobox(), { key: 'Escape', isComposing: true })

    expect(getCombobox()).toHaveAttribute('aria-activedescendant', active)
    expect(getCombobox()).toHaveValue('e')
    expect(isMenuOpen()).toBe(true)
  })

  it('reopens with Down after Escape', async () => {
    const user = userEvent.setup()
    render(<ControlledFilter />)

    await user.type(getCombobox(), 'e')
    await user.keyboard('{Escape}{ArrowDown}{ArrowDown}')

    expect(isMenuOpen()).toBe(true)
    expect(activeOption()).toHaveTextContent('Suggestion')
  })

  it('lets Escape reach a modal when there is nothing to close or clear', async () => {
    const user = userEvent.setup()
    const onCloseClick = vi.fn()
    render(
      <CubeModal title="Find" isOpen onCloseClick={onCloseClick}>
        <ControlledFilter />
      </CubeModal>,
    )

    await user.type(getCombobox(), 'e')
    await user.keyboard('{Escape}{Escape}')
    // Closing the list and clearing the text used up two presses.
    expect(getCombobox()).toHaveFocus()

    // The modal's own rule: Escape first leaves a focused field, then closes.
    await user.keyboard('{Escape}')
    expect(getCombobox()).not.toHaveFocus()
    await user.keyboard('{Escape}')
    expect(onCloseClick).toHaveBeenCalledOnce()
  })

  it('keeps focus in the input when an item is pressed with the mouse', async () => {
    const user = userEvent.setup()
    render(<ControlledFilter />)

    await user.type(getCombobox(), 'e')
    const notPrevented = fireEvent.mouseDown(
      screen.getByRole('option', { name: 'Suggestion' }),
    )

    expect(notPrevented).toBe(false)
    expect(getCombobox()).toHaveFocus()
  })

  it('keeps the keys of a consumer onKeyDown working, and lets it stop ours', async () => {
    const user = userEvent.setup()
    const onKeyDown = vi.fn((e: React.KeyboardEvent) => {
      if (e.key === 'ArrowDown') e.preventDefault()
    })
    render(<ControlledFilter onKeyDown={onKeyDown} />)

    await user.type(getCombobox(), 'e')
    await user.keyboard('{ArrowDown}')

    expect(onKeyDown).toHaveBeenCalled()
    expect(activeOption()).toBeNull()
  })

  it('outlines the active item', async () => {
    const user = userEvent.setup()
    render(<ControlledFilter />)

    await user.type(getCombobox(), 'e')
    await user.keyboard('{ArrowDown}')

    expect(activeOption()).toHaveClass('outline-2')
  })

  it('has no accessibility violations while the list is open', async () => {
    const user = userEvent.setup()
    render(<ControlledFilter />)
    await user.type(getCombobox(), 'e')
    await user.keyboard('{ArrowDown}')

    expect(
      await axe(document.body, { rules: { region: { enabled: false } } }),
    ).toHaveNoViolations()
  })
})
