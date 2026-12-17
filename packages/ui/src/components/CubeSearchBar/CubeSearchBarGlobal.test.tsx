import { useState } from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import i18n from '@i18n/i18n'
import { CubeModal } from '../CubeModal/CubeModal'
import { CubeSearchBarGlobal } from './CubeSearchBarGlobal'
import type { CubeSearchBarGlobalProps } from './cubeSearchBarTypes'

type GlobalProps = {
  variant?: CubeSearchBarGlobalProps['variant']
  initialValue?: string
  categories?: string[]
  isLoading?: boolean
  withItems?: boolean
  onSuggestionClick?: (value: string) => void
  onSuggestionClear?: (value: string) => void
  onCategoryClick?: (category: string) => void
  placeholder?: string
  'aria-label'?: string
  'aria-labelledby'?: string
}

// A controlled global search bar with one suggestion and one recent suggestion.
const ControlledGlobal = (props: GlobalProps) => {
  const {
    variant = 'regular',
    initialValue = '',
    categories = ['Nodes', 'Instances'],
    isLoading,
    withItems = true,
    onSuggestionClick = () => {},
    onSuggestionClear = () => {},
    onCategoryClick = () => {},
    ...inputProps
  } = props

  const [value, setValue] = useState(initialValue)
  const [category, setCategory] = useState<string>()

  const items = withItems
    ? [
        <CubeSearchBarGlobal.Item
          key="node-1"
          type="suggestion"
          onClick={() => onSuggestionClick('node-1')}
        >
          node-1
        </CubeSearchBarGlobal.Item>,
        <CubeSearchBarGlobal.Item
          key="node-2"
          type="recentSuggestion"
          onClick={() => onSuggestionClick('node-2')}
          onSuggestionClear={() => onSuggestionClear('node-2')}
        >
          node-2
        </CubeSearchBarGlobal.Item>,
      ]
    : []

  const common = {
    ...inputProps,
    isLoading,
    value,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
      setValue(e.target.value),
    onInputClear: () => setValue(''),
  }

  if (variant === 'regular') {
    return (
      <CubeSearchBarGlobal {...common} variant="regular">
        {items}
      </CubeSearchBarGlobal>
    )
  }

  return (
    <CubeSearchBarGlobal
      {...common}
      variant="category"
      categories={categories}
      selectedCategory={category}
      onCategoryClick={(c) => {
        setCategory(c)
        onCategoryClick(c)
      }}
    >
      {items}
    </CubeSearchBarGlobal>
  )
}

const getInput = () => screen.getByRole('combobox', { name: 'Search' })

// Portaled menus are hidden with `visibility: hidden` while closed.
const getOpenMenus = () =>
  Array.from(
    document.body.querySelectorAll<HTMLElement>(':scope > div.z-10'),
  ).filter((menu) => menu.style.visibility !== 'hidden')

describe('CubeSearchBarGlobal', () => {
  it('renders a rounded input with the default placeholder', () => {
    render(<ControlledGlobal />)

    expect(getInput()).toHaveAttribute('placeholder', 'Search')
    expect(getInput()).toHaveClass('rounded-full', 'pr-[42px]')
    expect(getOpenMenus()).toHaveLength(0)
  })

  it('opens the suggestions while typing, then clears', async () => {
    const user = userEvent.setup()
    render(<ControlledGlobal />)

    await user.type(getInput(), 'node')

    expect(getOpenMenus()).toHaveLength(1)
    expect(getOpenMenus()[0]).toHaveTextContent('node-1node-2')
    expect(getInput()).toHaveClass('pr-[64px]')

    // Clear icon, then search icon.
    await user.click(getInput().parentElement!.querySelector('svg')!)

    expect(getInput()).toHaveValue('')
    expect(getOpenMenus()).toHaveLength(0)
  })

  it('treats a whitespace-only value as empty', async () => {
    const user = userEvent.setup()
    render(<ControlledGlobal />)

    await user.type(getInput(), '   ')

    expect(getOpenMenus()).toHaveLength(0)
    expect(getInput()).toHaveClass('pr-[42px]')
  })

  it('stays closed without items', async () => {
    const user = userEvent.setup()
    render(<ControlledGlobal withItems={false} />)

    await user.type(getInput(), 'node')

    expect(getOpenMenus()).toHaveLength(0)
  })

  it('calls a suggestion onClick once per click', async () => {
    const user = userEvent.setup()
    const onSuggestionClick = vi.fn()
    render(
      <ControlledGlobal
        initialValue="node"
        onSuggestionClick={onSuggestionClick}
      />,
    )

    await user.click(screen.getByText('node-1'))

    expect(onSuggestionClick).toHaveBeenCalledTimes(1)
    expect(onSuggestionClick).toHaveBeenCalledWith('node-1')
  })

  it('clears a recent suggestion without selecting it', async () => {
    const user = userEvent.setup()
    const onSuggestionClick = vi.fn()
    const onSuggestionClear = vi.fn()
    render(
      <ControlledGlobal
        initialValue="node"
        onSuggestionClick={onSuggestionClick}
        onSuggestionClear={onSuggestionClear}
      />,
    )

    const recent = screen.getByText('node-2').closest('.primary-body3')!
    // Recently icon, then clear icon.
    expect(recent.querySelectorAll('svg')).toHaveLength(2)
    await user.click(recent.querySelectorAll('svg')[1]!)

    expect(onSuggestionClear).toHaveBeenCalledWith('node-2')
    expect(onSuggestionClick).not.toHaveBeenCalled()
  })

  it('closes the suggestions on an outside click', async () => {
    const user = userEvent.setup()
    render(
      <>
        <ControlledGlobal />
        <button type="button">Outside</button>
      </>,
    )

    await user.type(getInput(), 'node')
    await user.click(screen.getByRole('button', { name: 'Outside' }))

    expect(getOpenMenus()).toHaveLength(0)
  })

  it('picks a category from the category menu', async () => {
    const user = userEvent.setup()
    const onCategoryClick = vi.fn()
    render(
      <ControlledGlobal variant="category" onCategoryClick={onCategoryClick} />,
    )

    expect(getInput()).toHaveClass('rounded-l-full')
    await user.click(screen.getByText('Category'))
    expect(getOpenMenus()).toHaveLength(1)

    await user.click(screen.getByText('Instances'))

    expect(onCategoryClick).toHaveBeenCalledWith('Instances')
    expect(getOpenMenus()).toHaveLength(0)
    // The trigger shows the selected category.
    expect(document.querySelector('.max-w-\\[100px\\]')).toHaveTextContent(
      'Instances',
    )
  })

  describe('category picker as a listbox', () => {
    const getTrigger = () => screen.getByRole('combobox', { name: 'Category' })
    const activeOption = () => {
      const id = getTrigger().getAttribute('aria-activedescendant')
      return id ? document.getElementById(id) : null
    }

    it('is a combobox that controls a listbox of options', async () => {
      const user = userEvent.setup()
      render(<ControlledGlobal variant="category" />)

      expect(getTrigger()).toHaveAttribute('aria-haspopup', 'listbox')
      expect(getTrigger()).toHaveAttribute('aria-expanded', 'false')

      await user.click(getTrigger())

      expect(getTrigger()).toHaveAttribute('aria-expanded', 'true')
      const listbox = screen.getByRole('listbox', { name: 'Category' })
      expect(getTrigger()).toHaveAttribute('aria-controls', listbox.id)
      expect(
        screen.getAllByRole('option').map((option) => option.textContent),
      ).toEqual(['Nodes', 'Instances'])
    })

    it('marks the chosen category as selected', async () => {
      const user = userEvent.setup()
      render(<ControlledGlobal variant="category" />)

      await user.click(getTrigger())
      await user.click(screen.getByRole('option', { name: 'Instances' }))
      await user.click(screen.getByRole('combobox', { name: 'Instances' }))

      expect(
        screen.getByRole('option', { name: 'Instances', selected: true }),
      ).toBeInTheDocument()
      expect(
        screen.getByRole('option', { name: 'Nodes', selected: false }),
      ).toBeInTheDocument()
    })

    it('picks a category with Down, Down, Enter and keeps focus on the trigger', async () => {
      const user = userEvent.setup()
      const onCategoryClick = vi.fn()
      render(
        <ControlledGlobal
          variant="category"
          onCategoryClick={onCategoryClick}
        />,
      )

      getTrigger().focus()
      await user.keyboard('{ArrowDown}')
      expect(activeOption()).toHaveTextContent('Nodes')
      await user.keyboard('{ArrowDown}{Enter}')

      expect(onCategoryClick).toHaveBeenCalledExactlyOnceWith('Instances')
      expect(getOpenMenus()).toHaveLength(0)
      expect(screen.getByRole('combobox', { name: 'Instances' })).toHaveFocus()
    })

    it.each([['{Enter}'], [' '], ['{ArrowDown}']])(
      'opens with %s',
      async (key) => {
        const user = userEvent.setup()
        render(<ControlledGlobal variant="category" />)

        getTrigger().focus()
        await user.keyboard(key)

        expect(getOpenMenus()).toHaveLength(1)
        expect(activeOption()).toHaveTextContent('Nodes')
      },
    )

    it('moves with Home / End, closes with Escape and keeps focus on the trigger', async () => {
      const user = userEvent.setup()
      render(<ControlledGlobal variant="category" />)

      getTrigger().focus()
      await user.keyboard('{Enter}{End}')
      expect(activeOption()).toHaveTextContent('Instances')
      await user.keyboard('{Home}')
      expect(activeOption()).toHaveTextContent('Nodes')
      await user.keyboard('{Escape}')

      expect(getOpenMenus()).toHaveLength(0)
      expect(getTrigger()).toHaveFocus()
    })

    it('announces "No Category" as a disabled option and chooses nothing from it', async () => {
      const user = userEvent.setup()
      const onCategoryClick = vi.fn()
      render(
        <ControlledGlobal
          variant="category"
          categories={[]}
          onCategoryClick={onCategoryClick}
        />,
      )

      getTrigger().focus()
      await user.keyboard('{Enter}')
      const empty = screen.getByRole('option', { name: 'No Category' })
      expect(empty).toHaveAttribute('aria-disabled', 'true')
      expect(getTrigger()).toHaveAttribute('aria-activedescendant', empty.id)
      await user.keyboard('{Enter}')

      expect(onCategoryClick).not.toHaveBeenCalled()
    })

    it('outlines "No Category" when it is the active option', async () => {
      const user = userEvent.setup()
      render(<ControlledGlobal variant="category" categories={[]} />)

      getTrigger().focus()
      await user.keyboard('{Enter}')

      expect(screen.getByRole('option', { name: 'No Category' })).toHaveClass(
        'outline-2',
      )
    })

    it('puts only phrasing content inside the trigger button', () => {
      render(<ControlledGlobal variant="category" />)

      expect(getTrigger().querySelector('div, p')).toBeNull()
    })

    it('keeps focus on the trigger when a category is pressed with the mouse', async () => {
      const user = userEvent.setup()
      render(<ControlledGlobal variant="category" />)

      await user.click(getTrigger())
      const notPrevented = fireEvent.mouseDown(
        screen.getByRole('option', { name: 'Nodes' }),
      )

      expect(notPrevented).toBe(false)
      expect(getTrigger()).toHaveFocus()
    })

    it('puts focus on the trigger when Tab leaves the open picker', async () => {
      const user = userEvent.setup()
      render(<ControlledGlobal variant="category" />)

      getTrigger().focus()
      await user.keyboard('{Enter}')
      const notPrevented = fireEvent.keyDown(getTrigger(), { key: 'Tab' })

      expect(notPrevented).toBe(true)
      expect(getOpenMenus()).toHaveLength(0)
      expect(getTrigger()).toHaveFocus()
    })
  })

  it('shows "No Category" without categories', async () => {
    const user = userEvent.setup()
    render(<ControlledGlobal variant="category" categories={[]} />)

    await user.click(screen.getByText('Category'))

    expect(getOpenMenus()[0]).toHaveTextContent('No Category')
  })

  it('shows a rounded skeleton while loading', () => {
    const { container } = render(<ControlledGlobal isLoading />)

    expect(
      screen.queryByRole('combobox', { name: 'Search' }),
    ).not.toBeInTheDocument()
    expect(container.firstChild).toHaveClass('cube-skeleton', 'rounded-full')
  })

  it('leaves the keys to an IME while it composes', async () => {
    const getCombobox = () => screen.getByRole('combobox', { name: 'Search' })
    const user = userEvent.setup()
    render(<ControlledGlobal />)

    await user.type(getCombobox(), 'no')
    await user.keyboard('{ArrowDown}')
    const active = getCombobox().getAttribute('aria-activedescendant')

    fireEvent.keyDown(getCombobox(), { key: 'ArrowDown', isComposing: true })
    fireEvent.keyDown(getCombobox(), { key: 'Enter', keyCode: 229 })
    fireEvent.keyDown(getCombobox(), { key: 'Escape', isComposing: true })

    expect(getCombobox()).toHaveAttribute('aria-activedescendant', active)
    expect(getCombobox()).toHaveValue('no')
    expect(getOpenMenus()).toHaveLength(1)
  })

  it('points aria-controls at the list only when there is one', () => {
    const { rerender } = render(
      <CubeSearchBarGlobal
        variant="regular"
        value=""
        onChange={() => {}}
        onInputClear={() => {}}
      />,
    )
    const getInput = () => screen.getByRole('combobox', { name: 'Search' })

    expect(getInput()).not.toHaveAttribute('aria-controls')

    rerender(
      <CubeSearchBarGlobal
        variant="regular"
        value=""
        onChange={() => {}}
        onInputClear={() => {}}
      >
        {[]}
      </CubeSearchBarGlobal>,
    )
    expect(getInput()).toHaveAttribute('aria-controls')
  })

  it('adds no empty name when there is no placeholder', () => {
    render(<ControlledGlobal placeholder="" />)

    expect(screen.getByRole('combobox')).not.toHaveAttribute('aria-label')
  })

  it('translates the labels in zh-TW', async () => {
    const user = userEvent.setup()
    await act(() => i18n.changeLanguage('zh-TW'))
    render(<ControlledGlobal variant="category" categories={[]} />)

    expect(screen.getByRole('combobox', { name: '搜尋' })).toHaveAttribute(
      'placeholder',
      '搜尋',
    )
    await user.click(screen.getByText('類別'))
    expect(getOpenMenus()[0]).toHaveTextContent('無類別')

    await act(() => i18n.changeLanguage('en-US'))
  })

  it('has no axe violations', async () => {
    const { container } = render(
      <ControlledGlobal variant="category" initialValue="node" />,
    )

    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('CubeSearchBarGlobal test IDs', () => {
  const Harness = (props: { testId?: string; categories?: string[] }) => {
    const { testId, categories = ['Networks', 'Volumes'] } = props
    const [value, setValue] = useState('')
    const [category, setCategory] = useState<string>()
    return (
      <CubeSearchBarGlobal
        variant="category"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onInputClear={() => setValue('')}
        categories={categories}
        selectedCategory={category}
        onCategoryClick={setCategory}
        data-testid={testId}
      >
        <CubeSearchBarGlobal.Item type="suggestion" onClick={vi.fn()}>
          web-net
        </CubeSearchBarGlobal.Item>
        <CubeSearchBarGlobal.Item
          type="recentSuggestion"
          onClick={vi.fn()}
          onSuggestionClear={vi.fn()}
        >
          db-net
        </CubeSearchBarGlobal.Item>
      </CubeSearchBarGlobal>
    )
  }

  it('puts data-testid on the input and tags the clear icon, menu and options', async () => {
    const user = userEvent.setup()
    const { container } = render(<Harness testId="search" />)

    const input = screen.getByTestId('search')
    expect(input.tagName).toBe('INPUT')
    await user.type(input, 'net')

    expect(screen.getByTestId('search-clear')).toBeInTheDocument()
    expect(container).not.toContainElement(screen.getByTestId('search-menu'))
    const options = screen.getAllByTestId('search-option')
    expect(options.map((o) => o.getAttribute('data-key'))).toEqual([
      'web-net',
      'db-net',
    ])
    expect(screen.getAllByTestId('search-option-clear')).toHaveLength(1)
  })

  it('tags the category picker, its menu and each category', async () => {
    const user = userEvent.setup()
    render(<Harness testId="search" />)

    await user.click(screen.getByTestId('search-category-trigger'))
    expect(screen.getByTestId('search-category-menu')).toHaveAttribute(
      'role',
      'listbox',
    )
    const volumes = document.querySelector(
      '[data-testid="search-category-option"][data-key="Volumes"]',
    )
    if (!volumes) throw new Error('Volumes category not found')
    await user.click(volumes)

    expect(screen.getByTestId('search-category-trigger')).toHaveTextContent(
      'Volumes',
    )
  })

  it('tags the empty category list', () => {
    render(<Harness testId="search" categories={[]} />)

    expect(screen.getByTestId('search-category-empty')).toBeInTheDocument()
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

describe('CubeSearchBarGlobal keyboard', () => {
  it('clears with an Enter on "Clear Search" and returns focus to the input', async () => {
    const user = userEvent.setup()
    render(<ControlledGlobal initialValue="node" withItems={false} />)

    const input = screen.getByRole('combobox', { name: 'Search' })
    screen.getByRole('button', { name: 'Clear Search' }).focus()
    await user.keyboard('{Enter}')

    expect(input).toHaveValue('')
    expect(input).toHaveFocus()
  })

  it('disables "Clear Search" when the search bar is disabled', () => {
    render(
      <CubeSearchBarGlobal
        variant="regular"
        value="node"
        onChange={vi.fn()}
        onInputClear={vi.fn()}
        disabled
      />,
    )

    expect(screen.getByRole('button', { name: 'Clear Search' })).toBeDisabled()
  })

  it('keeps a callback ref attached while typing, and runs its cleanup', async () => {
    const user = userEvent.setup()
    const cleanup = vi.fn()
    const ref = vi.fn(() => cleanup)
    const Search = () => {
      const [value, setValue] = useState('')
      return (
        <CubeSearchBarGlobal
          variant="regular"
          ref={ref}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onInputClear={() => setValue('')}
        />
      )
    }
    const { unmount } = render(<Search />)

    await user.type(screen.getByRole('combobox', { name: 'Search' }), 'no')
    expect(ref).toHaveBeenCalledOnce()

    unmount()
    expect(cleanup).toHaveBeenCalledOnce()
  })

  it('returns focus to the input after removing a recent suggestion with the mouse', async () => {
    const user = userEvent.setup()
    render(<ControlledGlobal initialValue="node" />)

    await user.click(screen.getByTitle('Remove node-2'))

    expect(screen.getByRole('combobox', { name: 'Search' })).toHaveFocus()
  })

  it('removes a recent suggestion with a click, without choosing it', async () => {
    const user = userEvent.setup()
    const onSuggestionClick = vi.fn()
    const onSuggestionClear = vi.fn()
    render(
      <ControlledGlobal
        initialValue="node"
        onSuggestionClick={onSuggestionClick}
        onSuggestionClear={onSuggestionClear}
      />,
    )

    await user.click(screen.getByTitle('Remove node-2'))

    expect(onSuggestionClear).toHaveBeenCalledExactlyOnceWith('node-2')
    expect(onSuggestionClick).not.toHaveBeenCalled()
  })
})

describe('CubeSearchBarGlobal suggestions as a listbox', () => {
  const getCombobox = () => screen.getByRole('combobox', { name: 'Search' })
  const activeOption = () => {
    const id = getCombobox().getAttribute('aria-activedescendant')
    return id ? document.getElementById(id) : null
  }

  it('is a named combobox that controls a listbox of suggestions', async () => {
    const user = userEvent.setup()
    render(<ControlledGlobal />)

    expect(getCombobox()).toHaveAttribute('aria-expanded', 'false')
    expect(getCombobox()).toHaveAttribute('aria-autocomplete', 'list')
    expect(getCombobox()).toHaveAttribute('aria-haspopup', 'listbox')

    await user.type(getCombobox(), 'no')

    expect(getCombobox()).toHaveAttribute('aria-expanded', 'true')
    const listbox = screen.getByRole('listbox', { name: 'Search' })
    expect(getCombobox()).toHaveAttribute('aria-controls', listbox.id)
    expect(screen.getAllByRole('option')).toHaveLength(2)
    expect(screen.getByRole('option', { name: 'node-1' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'node-2' })).toBeInTheDocument()
  })

  it('names the input after a custom placeholder, an aria-label or aria-labelledby', () => {
    const { rerender } = render(<ControlledGlobal placeholder="Search nodes" />)
    expect(
      screen.getByRole('combobox', { name: 'Search nodes' }),
    ).toBeInTheDocument()

    rerender(<ControlledGlobal aria-label="Find anything" />)
    expect(
      screen.getByRole('combobox', { name: 'Find anything' }),
    ).toBeInTheDocument()

    rerender(
      <>
        <span id="heading">Global lookup</span>
        <ControlledGlobal aria-labelledby="heading" />
      </>,
    )
    expect(
      screen.getByRole('combobox', { name: 'Global lookup' }),
    ).toBeInTheDocument()
  })

  it('keeps no suggestion active while typing, so Enter still submits the text', async () => {
    const user = userEvent.setup()
    const onSuggestionClick = vi.fn()
    render(<ControlledGlobal onSuggestionClick={onSuggestionClick} />)

    await user.type(getCombobox(), 'no')
    expect(getCombobox()).not.toHaveAttribute('aria-activedescendant')

    const notPrevented = fireEvent.keyDown(getCombobox(), { key: 'Enter' })

    expect(notPrevented).toBe(true)
    expect(onSuggestionClick).not.toHaveBeenCalled()
  })

  it('moves with Down and Up while focus stays in the input, and Up from the first goes back to the text', async () => {
    const user = userEvent.setup()
    render(<ControlledGlobal />)

    await user.type(getCombobox(), 'no')
    await user.keyboard('{ArrowDown}')
    expect(activeOption()).toHaveTextContent('node-1')
    await user.keyboard('{ArrowDown}')
    expect(activeOption()).toHaveTextContent('node-2')
    await user.keyboard('{ArrowDown}')
    expect(activeOption()).toHaveTextContent('node-2')
    await user.keyboard('{ArrowUp}')
    expect(activeOption()).toHaveTextContent('node-1')
    await user.keyboard('{ArrowUp}')
    expect(activeOption()).toBeNull()
    expect(getCombobox()).toHaveFocus()
  })

  it('chooses the active suggestion with Enter and keeps focus in the input', async () => {
    const user = userEvent.setup()
    const onSuggestionClick = vi.fn()
    render(<ControlledGlobal onSuggestionClick={onSuggestionClick} />)

    await user.type(getCombobox(), 'no')
    await user.keyboard('{ArrowDown}{ArrowDown}{Enter}')

    expect(onSuggestionClick).toHaveBeenCalledExactlyOnceWith('node-2')
    expect(getCombobox()).toHaveFocus()
  })

  it('keeps Space, Home and End for the text', async () => {
    const user = userEvent.setup()
    const onSuggestionClick = vi.fn()
    render(<ControlledGlobal onSuggestionClick={onSuggestionClick} />)

    await user.type(getCombobox(), 'no')
    await user.keyboard('{ArrowDown} {Home}{End}')

    expect(getCombobox()).toHaveValue('no ')
    expect(onSuggestionClick).not.toHaveBeenCalled()
  })

  it('goes back to no active suggestion when the text changes', async () => {
    const user = userEvent.setup()
    render(<ControlledGlobal />)

    await user.type(getCombobox(), 'no')
    await user.keyboard('{ArrowDown}')
    expect(activeOption()).not.toBeNull()
    await user.keyboard('d')

    expect(activeOption()).toBeNull()
  })

  it('closes the list with Escape, keeps the text, and Down opens it again', async () => {
    const user = userEvent.setup()
    render(<ControlledGlobal />)

    await user.type(getCombobox(), 'no')
    await user.keyboard('{Escape}')

    expect(getCombobox()).toHaveAttribute('aria-expanded', 'false')
    expect(getCombobox()).toHaveValue('no')
    expect(getCombobox()).toHaveFocus()

    await user.keyboard('{ArrowDown}')
    expect(getCombobox()).toHaveAttribute('aria-expanded', 'true')
    expect(activeOption()).toBeNull()
    await user.keyboard('{ArrowDown}')
    expect(activeOption()).toHaveTextContent('node-1')
  })

  it('clears the text with Escape when the list is already closed', async () => {
    const user = userEvent.setup()
    render(<ControlledGlobal />)

    await user.type(getCombobox(), 'no')
    await user.keyboard('{Escape}{Escape}')

    expect(getCombobox()).toHaveValue('')
    expect(getCombobox()).toHaveFocus()
  })

  it('leaves a modal open for the Escape that closes the list or clears the text, but not for the next', async () => {
    const user = userEvent.setup()
    const onCloseClick = vi.fn()
    render(
      <CubeModal title="Find" isOpen onCloseClick={onCloseClick}>
        <ControlledGlobal />
      </CubeModal>,
    )

    await user.type(getCombobox(), 'no')
    await user.keyboard('{Escape}')
    await user.keyboard('{Escape}')
    expect(getCombobox()).toHaveValue('')
    // Closing the list and clearing the text used up two presses.
    expect(getCombobox()).toHaveFocus()

    // The modal's own rule: Escape first leaves a focused field, then closes.
    await user.keyboard('{Escape}')
    expect(getCombobox()).not.toHaveFocus()
    await user.keyboard('{Escape}')
    expect(onCloseClick).toHaveBeenCalledOnce()
  })

  it('does not let a held Escape that cleared the text reach a modal', async () => {
    const user = userEvent.setup()
    const onCloseClick = vi.fn()
    render(
      <CubeModal title="Find" isOpen onCloseClick={onCloseClick}>
        <ControlledGlobal />
      </CubeModal>,
    )

    await user.type(getCombobox(), 'no')
    await user.keyboard('{Escape}')
    fireEvent.keyDown(getCombobox(), { key: 'Escape' })
    expect(getCombobox()).toHaveValue('')
    fireEvent.keyDown(getCombobox(), { key: 'Escape', repeat: true })
    fireEvent.keyUp(getCombobox(), { key: 'Escape' })

    // The repeat did not reach the modal, which would have blurred the input.
    expect(getCombobox()).toHaveFocus()
    expect(onCloseClick).not.toHaveBeenCalled()
  })

  it('removes the active recent suggestion with Shift+Delete and stays in the input', async () => {
    const user = userEvent.setup()
    const onSuggestionClear = vi.fn()
    const onSuggestionClick = vi.fn()
    render(
      <ControlledGlobal
        onSuggestionClear={onSuggestionClear}
        onSuggestionClick={onSuggestionClick}
      />,
    )

    await user.type(getCombobox(), 'no')
    await user.keyboard('{ArrowDown}{ArrowDown}{Shift>}{Delete}{/Shift}')

    expect(onSuggestionClear).toHaveBeenCalledExactlyOnceWith('node-2')
    expect(onSuggestionClick).not.toHaveBeenCalled()
    expect(getCombobox()).toHaveFocus()
  })

  it('ignores Shift+Delete on a plain suggestion, and Delete alone on any', async () => {
    const user = userEvent.setup()
    const onSuggestionClear = vi.fn()
    render(<ControlledGlobal onSuggestionClear={onSuggestionClear} />)

    await user.type(getCombobox(), 'no')
    await user.keyboard('{ArrowDown}{Shift>}{Delete}{/Shift}')
    await user.keyboard('{ArrowDown}{Delete}')

    expect(onSuggestionClear).not.toHaveBeenCalled()
  })

  it('describes a recent suggestion with the key that removes it', async () => {
    const user = userEvent.setup()
    render(<ControlledGlobal />)

    await user.type(getCombobox(), 'no')

    expect(
      screen.getByRole('option', { name: 'node-2' }),
    ).toHaveAccessibleDescription('Press Shift+Delete to remove')
    expect(
      screen.getByRole('option', { name: 'node-1' }),
    ).not.toHaveAccessibleDescription()
  })

  it('makes the remove icon a plain element, so an option holds no control', async () => {
    const user = userEvent.setup()
    render(<ControlledGlobal />)

    await user.type(getCombobox(), 'no')
    const remove = screen.getByTitle('Remove node-2')

    expect(remove.tagName).toBe('SPAN')
    expect(remove).toHaveAttribute('aria-hidden', 'true')
    expect(
      screen.queryByRole('button', { name: /Remove/, hidden: true }),
    ).not.toBeInTheDocument()
  })

  it('keeps focus in the input when a suggestion is pressed with the mouse', async () => {
    const user = userEvent.setup()
    render(<ControlledGlobal />)

    await user.type(getCombobox(), 'no')
    const notPrevented = fireEvent.mouseDown(
      screen.getByRole('option', { name: 'node-1' }),
    )

    expect(notPrevented).toBe(false)
    expect(getCombobox()).toHaveFocus()
  })

  it('outlines the active suggestion', async () => {
    const user = userEvent.setup()
    render(<ControlledGlobal />)

    await user.type(getCombobox(), 'no')
    await user.keyboard('{ArrowDown}')

    expect(activeOption()).toHaveClass('outline-2')
  })

  it('has no accessibility violations while the list is open', async () => {
    const user = userEvent.setup()
    render(<ControlledGlobal variant="category" />)
    await user.type(getCombobox(), 'no')
    await user.keyboard('{ArrowDown}')

    expect(
      await axe(document.body, { rules: { region: { enabled: false } } }),
    ).toHaveNoViolations()
  })
})
