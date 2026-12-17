import { useState } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { CubeModal } from '../CubeModal/CubeModal'
import { CubeDropdown } from './CubeDropdown'
import {
  cubeDropdownSizes,
  type CubeDropdownSize,
  type CubeDropdownVariant,
} from './cubeDropdownTypes'

type Fruit = { label: string; disabled?: boolean }

const apple: Fruit = { label: 'Apple' }
const banana: Fruit = { label: 'Banana' }
const cherry: Fruit = { label: 'Cherry', disabled: true }

const fruits: Fruit[] = [apple, banana, cherry]

type HarnessProps = {
  size?: CubeDropdownSize
  variant?: CubeDropdownVariant
  initialSelected?: Fruit[]
  disabled?: boolean
  isLoading?: boolean
  label?: string
  placeholder?: string
  items?: Fruit[]
  onItemClick?: (fruit: Fruit) => void
}

const RadioHarness = (props: HarnessProps) => {
  const {
    initialSelected = [],
    items = fruits,
    onItemClick,
    placeholder,
    ...rest
  } = props
  const [selectedItems, setSelectedItems] = useState<Fruit[]>(initialSelected)

  return (
    <CubeDropdown type="radio" selectedItems={selectedItems} {...rest}>
      <CubeDropdown.Trigger placeholder={placeholder}>
        {selectedItems[0]?.label}
      </CubeDropdown.Trigger>
      <CubeDropdown.Menu>
        {items.map((fruit) => (
          <CubeDropdown.Item
            key={fruit.label}
            item={fruit}
            disabled={fruit.disabled}
            onClick={() => {
              onItemClick?.(fruit)
              setSelectedItems([fruit])
            }}
          >
            {fruit.label}
          </CubeDropdown.Item>
        ))}
      </CubeDropdown.Menu>
    </CubeDropdown>
  )
}

const CheckboxHarness = (
  props: HarnessProps & {
    onAllCheckChange?: (checked: boolean) => void
    onClearSelection?: () => void
  },
) => {
  const {
    initialSelected = [],
    items = fruits,
    variant = 'regular',
    onAllCheckChange,
    onClearSelection,
    placeholder,
    ...rest
  } = props
  const [selectedItems, setSelectedItems] = useState<Fruit[]>(initialSelected)

  const toggle = (fruit: Fruit) =>
    setSelectedItems((prev) =>
      prev.includes(fruit) ? prev.filter((f) => f !== fruit) : [...prev, fruit],
    )

  const handleAllCheckChange = (checked: boolean) => {
    onAllCheckChange?.(checked)
    setSelectedItems(checked ? items.filter((f) => !f.disabled) : [])
  }

  const handleClearSelection = () => {
    onClearSelection?.()
    setSelectedItems([])
  }

  const trigger = (
    <CubeDropdown.Trigger placeholder={placeholder}>
      {selectedItems.map((f) => f.label).join(', ') || undefined}
    </CubeDropdown.Trigger>
  )

  const menu = (
    <CubeDropdown.Menu>
      {items.map((fruit) => (
        <CubeDropdown.Item
          key={fruit.label}
          item={fruit}
          disabled={fruit.disabled}
          onClick={() => toggle(fruit)}
        >
          {fruit.label}
        </CubeDropdown.Item>
      ))}
    </CubeDropdown.Menu>
  )

  if (variant === 'withFilter') {
    return (
      <CubeDropdown
        type="checkbox"
        variant="withFilter"
        selectedItems={selectedItems}
        onAllCheckChange={handleAllCheckChange}
        onClearSelection={handleClearSelection}
        {...rest}
      >
        {trigger}
        {menu}
      </CubeDropdown>
    )
  }

  return (
    <CubeDropdown
      type="checkbox"
      variant="regular"
      selectedItems={selectedItems}
      onAllCheckChange={handleAllCheckChange}
      {...rest}
    >
      {trigger}
      {menu}
    </CubeDropdown>
  )
}

// The menu is always portaled into document.body and hidden with
// `invisible` while closed.
const getMenu = () =>
  document.body.querySelector<HTMLDivElement>('body > .overflow-y-auto')!

describe('CubeDropdown', () => {
  it('renders the default translated placeholder when nothing is selected', () => {
    render(<RadioHarness />)

    expect(screen.getByRole('combobox', { name: 'Choose' })).toBeInTheDocument()
  })

  it('renders a custom placeholder and the label', () => {
    render(<RadioHarness label="Fruit" placeholder="Select an Item" />)

    expect(screen.getByText('Fruit')).toBeInTheDocument()
    expect(
      screen.getByRole('combobox', { name: 'Fruit Select an Item' }),
    ).toBeInTheDocument()
  })

  it('shows the selected item text in the trigger', () => {
    render(<RadioHarness initialSelected={[banana]} />)

    expect(screen.getByRole('combobox', { name: 'Banana' })).toBeInTheDocument()
  })

  it('toggles the menu open and closed when the trigger is clicked', async () => {
    const user = userEvent.setup()
    render(<RadioHarness />)

    const trigger = screen.getByRole('combobox', { name: 'Choose' })
    expect(getMenu()).toHaveClass('invisible')

    await user.click(trigger)
    expect(getMenu()).not.toHaveClass('invisible')

    await user.click(trigger)
    expect(getMenu()).toHaveClass('invisible')
  })

  it('closes the menu on an outside click', async () => {
    const user = userEvent.setup()
    render(
      <>
        <RadioHarness />
        <p>Outside</p>
      </>,
    )

    await user.click(screen.getByRole('combobox', { name: 'Choose' }))
    expect(getMenu()).not.toHaveClass('invisible')

    await user.click(screen.getByText('Outside'))
    expect(getMenu()).toHaveClass('invisible')
  })

  it('selects a radio item and closes the menu', async () => {
    const user = userEvent.setup()
    const onItemClick = vi.fn()
    render(<RadioHarness onItemClick={onItemClick} />)

    await user.click(screen.getByRole('combobox', { name: 'Choose' }))
    await user.click(screen.getByText('Apple'))

    expect(onItemClick).toHaveBeenCalledWith(apple)
    expect(getMenu()).toHaveClass('invisible')
    expect(screen.getByRole('combobox', { name: 'Apple' })).toBeInTheDocument()
  })

  it('does not select a disabled item', async () => {
    const user = userEvent.setup()
    const onItemClick = vi.fn()
    render(<RadioHarness onItemClick={onItemClick} />)

    await user.click(screen.getByRole('combobox', { name: 'Choose' }))
    await user.click(screen.getByText('Cherry'))

    expect(onItemClick).not.toHaveBeenCalled()
    expect(getMenu()).not.toHaveClass('invisible')
  })

  it('disables the trigger when disabled', async () => {
    const user = userEvent.setup()
    render(<RadioHarness disabled />)

    const trigger = screen.getByRole('combobox', { name: 'Choose' })
    expect(trigger).toBeDisabled()

    await user.click(trigger)
    expect(getMenu()).toHaveClass('invisible')
  })

  it('renders the skeleton instead of the trigger while loading', () => {
    const { container } = render(<RadioHarness isLoading label="Fruit" />)

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(container.querySelectorAll('.cube-skeleton')).toHaveLength(2)
  })

  it.each(cubeDropdownSizes)(
    'keeps 4px between the label and the trigger at %s size',
    (size) => {
      render(<RadioHarness size={size} label="Fruit" />)

      expect(screen.getByText('Fruit').parentElement).toHaveClass('gap-1')
    },
  )

  it.each(cubeDropdownSizes)(
    'keeps 4px between the label and input skeletons at %s size',
    (size) => {
      const { container } = render(
        <RadioHarness size={size} isLoading label="Fruit" />,
      )

      const labelSkeleton = container.querySelector('.cube-skeleton')
      expect(labelSkeleton?.parentElement).toHaveClass('gap-1')
    },
  )

  it.each(cubeDropdownSizes)('applies the %s trigger size', (size) => {
    render(<RadioHarness size={size} />)

    // The box is the trigger button's parent, which also holds the clear button.
    expect(
      screen.getByRole('combobox', { name: 'Choose' }).parentElement,
    ).toHaveClass(size === 'md' ? 'h-[38px]' : 'h-[34px]')
  })

  it('toggles checkbox items and shows the selected count', async () => {
    const user = userEvent.setup()
    render(<CheckboxHarness />)

    await user.click(screen.getByRole('combobox', { name: 'Choose' }))
    await user.click(screen.getByRole('option', { name: 'Apple' }))
    await user.click(screen.getByRole('option', { name: 'Banana' }))

    expect(screen.getByText('(2)')).toBeInTheDocument()
    expect(getMenu()).not.toHaveClass('invisible')
  })

  it('selects and clears all enabled items with the "All" checkbox', async () => {
    const user = userEvent.setup()
    const onAllCheckChange = vi.fn()
    render(<CheckboxHarness onAllCheckChange={onAllCheckChange} />)

    await user.click(screen.getByRole('combobox', { name: 'Choose' }))
    const all = screen.getByRole('option', { name: 'All' })

    await user.click(all)
    expect(onAllCheckChange).toHaveBeenLastCalledWith(true)
    expect(screen.getByText('(2)')).toBeInTheDocument()

    await user.click(all)
    expect(onAllCheckChange).toHaveBeenLastCalledWith(false)
    expect(screen.queryByText('(2)')).not.toBeInTheDocument()
  })

  it('filters items by the search value', async () => {
    const user = userEvent.setup()
    render(<CheckboxHarness variant="withFilter" />)

    await user.click(screen.getByRole('combobox', { name: 'Choose' }))
    await user.type(screen.getByPlaceholderText('Search'), 'ban')

    expect(screen.getByRole('option', { name: 'Banana' })).toBeInTheDocument()
    expect(screen.queryByText('Apple')).not.toBeInTheDocument()
    // The "All" checkbox is hidden while a search value is set.
    expect(
      screen.queryByRole('option', { name: 'All' }),
    ).not.toBeInTheDocument()
  })

  it('shows "No Data" when nothing matches the search value', async () => {
    const user = userEvent.setup()
    render(<CheckboxHarness variant="withFilter" />)

    await user.click(screen.getByRole('combobox', { name: 'Choose' }))
    await user.type(screen.getByPlaceholderText('Search'), 'zzz')

    expect(screen.getByText('No Data')).toBeInTheDocument()
  })

  it('shows "No Data" when the menu has no items', async () => {
    const user = userEvent.setup()
    render(<RadioHarness items={[]} />)

    await user.click(screen.getByRole('combobox', { name: 'Choose' }))

    expect(screen.getByText('No Data')).toBeInTheDocument()
  })

  it('clears the selection with the clear button without opening the menu', async () => {
    const user = userEvent.setup()
    const onClearSelection = vi.fn()
    render(
      <CheckboxHarness
        variant="withFilter"
        initialSelected={[apple]}
        onClearSelection={onClearSelection}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Clear Selection' }))

    expect(onClearSelection).toHaveBeenCalledOnce()
    expect(screen.getByRole('combobox', { name: 'Choose' })).toBeInTheDocument()
    expect(getMenu()).toHaveClass('invisible')
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<CheckboxHarness label="Fruit" />)

    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('CubeDropdown accessible name', () => {
  it('names the trigger by its label, then the placeholder', () => {
    render(<RadioHarness label="Fruit" />)

    expect(
      screen.getByRole('combobox', { name: 'Fruit Choose' }),
    ).toBeInTheDocument()
  })

  it('names the trigger by its label, then the selected item', () => {
    render(<RadioHarness label="Fruit" initialSelected={[banana]} />)

    expect(
      screen.getByRole('combobox', { name: 'Fruit Banana' }),
    ).toBeInTheDocument()
  })

  it('names a checkbox trigger by its label, the selection, and the count', () => {
    render(<CheckboxHarness label="Fruit" initialSelected={[apple, banana]} />)

    expect(
      screen.getByRole('combobox', { name: /^Fruit Apple, Banana ?\(2\)$/ }),
    ).toBeInTheDocument()
  })

  it('keeps the trigger named by its text without a label', () => {
    render(<RadioHarness initialSelected={[banana]} />)

    expect(screen.getByRole('combobox', { name: 'Banana' })).toBeInTheDocument()
  })
})

describe('CubeDropdown test IDs', () => {
  type Network = { id: string; name: string }
  const webNet: Network = { id: 'n-1', name: 'web-net' }
  const dbNet: Network = { id: 'n-2', name: 'db-net' }
  const networks: Network[] = [webNet, dbNet]

  const TestIdHarness = (props: {
    type: 'radio' | 'checkbox'
    withFilter?: boolean
    testId?: string
    keyById?: boolean
    initialSelected?: Network[]
    onPick?: (network: Network) => void
  }) => {
    const {
      type,
      withFilter = false,
      testId,
      keyById = false,
      initialSelected = [],
      onPick,
    } = props
    const [selected, setSelected] = useState<Network[]>(initialSelected)
    const items = networks.map((network) => (
      <CubeDropdown.Item
        key={network.id}
        item={network}
        data-key={keyById ? network.id : undefined}
        onClick={() => {
          onPick?.(network)
          setSelected((prev) =>
            type === 'radio'
              ? [network]
              : prev.includes(network)
                ? prev.filter((n) => n !== network)
                : [...prev, network],
          )
        }}
      >
        {network.name}
      </CubeDropdown.Item>
    ))
    const children = [
      <CubeDropdown.Trigger key="trigger">
        {selected.map((n) => n.name).join(', ')}
      </CubeDropdown.Trigger>,
      <CubeDropdown.Menu key="menu">{items}</CubeDropdown.Menu>,
    ]

    if (type === 'radio') {
      return (
        <CubeDropdown
          type="radio"
          selectedItems={selected}
          data-testid={testId}
        >
          {children}
        </CubeDropdown>
      )
    }
    return withFilter ? (
      <CubeDropdown
        type="checkbox"
        variant="withFilter"
        selectedItems={selected}
        onAllCheckChange={(all) => setSelected(all ? networks : [])}
        onClearSelection={() => setSelected([])}
        data-testid={testId}
      >
        {children}
      </CubeDropdown>
    ) : (
      <CubeDropdown
        type="checkbox"
        selectedItems={selected}
        onAllCheckChange={(all) => setSelected(all ? networks : [])}
        data-testid={testId}
      >
        {children}
      </CubeDropdown>
    )
  }

  it('tags the dropdown, its trigger, and the menu rendered in a portal', () => {
    const { container } = render(
      <TestIdHarness type="radio" testId="network" />,
    )

    expect(container).toContainElement(screen.getByTestId('network'))
    expect(screen.getByTestId('network-trigger').tagName).toBe('BUTTON')
    expect(container).not.toContainElement(screen.getByTestId('network-menu'))
  })

  it('tags each option with its label as data-key by default', () => {
    render(<TestIdHarness type="radio" testId="network" />)

    const options = screen.getAllByTestId('network-option')
    expect(options.map((o) => o.getAttribute('data-key'))).toEqual([
      'web-net',
      'db-net',
    ])
  })

  it('uses the data-key an item passes, and a test can pick by it', async () => {
    const user = userEvent.setup()
    const onPick = vi.fn()
    render(
      <TestIdHarness type="radio" testId="network" keyById onPick={onPick} />,
    )

    await user.click(screen.getByTestId('network-trigger'))
    const option = document.querySelector(
      '[data-testid="network-option"][data-key="n-2"]',
    )
    if (!option) throw new Error('option n-2 not found')
    await user.click(option)

    expect(onPick).toHaveBeenCalledWith(dbNet)
  })

  it('puts a checkbox option on its row, which a test can click', async () => {
    const user = userEvent.setup()
    const onPick = vi.fn()
    render(<TestIdHarness type="checkbox" testId="network" onPick={onPick} />)

    await user.click(screen.getByTestId('network-trigger'))
    const first = screen.getAllByTestId('network-option')[0]
    if (!first) throw new Error('no option rendered')
    expect(first).toHaveAttribute('role', 'option')
    expect(first).toHaveAttribute('data-key', 'web-net')
    await user.click(first)

    expect(onPick).toHaveBeenCalledWith(webNet)
  })

  it('tags select-all, the search field, the clear button and the empty result', async () => {
    const user = userEvent.setup()
    render(
      <TestIdHarness
        type="checkbox"
        withFilter
        testId="network"
        initialSelected={[webNet]}
      />,
    )

    expect(screen.getByTestId('network-clear')).toBeInTheDocument()
    await user.click(screen.getByTestId('network-trigger'))
    expect(screen.getByTestId('network-all')).toBeInTheDocument()
    await user.type(screen.getByTestId('network-search'), 'nothing-matches')
    expect(screen.getByTestId('network-empty')).toBeInTheDocument()
  })

  it.each([undefined, ''])(
    'renders no test IDs for a data-testid of %j',
    (testId) => {
      render(
        <TestIdHarness
          type="checkbox"
          withFilter
          testId={testId}
          initialSelected={[webNet]}
        />,
      )

      expect(document.body.querySelector('[data-testid]')).toBeNull()
      expect(document.body.querySelector('[data-key]')).toBeNull()
    },
  )
})

describe('CubeDropdown keyboard', () => {
  it('has a clear button outside the trigger button, used with Enter', async () => {
    const user = userEvent.setup()
    const onClearSelection = vi.fn()
    render(
      <CheckboxHarness
        variant="withFilter"
        initialSelected={[apple]}
        onClearSelection={onClearSelection}
      />,
    )

    const trigger = screen.getByRole('combobox', { name: /Apple/ })
    const button = screen.getByRole('button', { name: 'Clear Selection' })
    expect(trigger).not.toContainElement(button)

    button.focus()
    await user.keyboard('{Enter}')

    expect(onClearSelection).toHaveBeenCalledOnce()
    expect(getMenu()).toHaveClass('invisible')
  })

  it('moves focus to the trigger after a clear, so the keyboard keeps its place', async () => {
    const user = userEvent.setup()
    render(
      <CheckboxHarness
        variant="withFilter"
        initialSelected={[apple]}
        onClearSelection={vi.fn()}
      />,
    )

    screen.getByRole('button', { name: 'Clear Selection' }).focus()
    await user.keyboard('{Enter}')

    expect(screen.getByRole('combobox', { name: 'Choose' })).toHaveFocus()
  })

  it('clears with Space', async () => {
    const user = userEvent.setup()
    const onClearSelection = vi.fn()
    render(
      <CheckboxHarness
        variant="withFilter"
        initialSelected={[apple]}
        onClearSelection={onClearSelection}
      />,
    )

    screen.getByRole('button', { name: 'Clear Selection' }).focus()
    await user.keyboard(' ')

    expect(onClearSelection).toHaveBeenCalledOnce()
  })

  it('keeps an open menu open when the clear button is clicked', async () => {
    const user = userEvent.setup()
    const onClearSelection = vi.fn()
    render(
      <CheckboxHarness
        variant="withFilter"
        initialSelected={[apple]}
        onClearSelection={onClearSelection}
      />,
    )

    await user.click(screen.getByRole('combobox', { name: /Apple/ }))
    expect(getMenu()).not.toHaveClass('invisible')

    await user.click(screen.getByRole('button', { name: 'Clear Selection' }))

    expect(onClearSelection).toHaveBeenCalledOnce()
    expect(getMenu()).not.toHaveClass('invisible')
  })

  it('shows no clear button when the dropdown is disabled', () => {
    render(
      <CheckboxHarness
        variant="withFilter"
        initialSelected={[apple]}
        disabled
      />,
    )

    expect(
      screen.queryByRole('button', { name: 'Clear Selection' }),
    ).not.toBeInTheDocument()
  })

  it('hides the chevron from assistive technology', () => {
    render(<RadioHarness />)

    const box = screen.getByRole('combobox', { name: 'Choose' }).parentElement!
    expect(box.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })
})

describe('CubeDropdown listbox', () => {
  const getTrigger = (name: string | RegExp = 'Choose') =>
    screen.getByRole('combobox', { name })

  const activeOption = () => {
    const id = screen
      .getByRole('combobox')
      .getAttribute('aria-activedescendant')
    return id ? document.getElementById(id) : null
  }

  it('is a select-only combobox that controls a listbox of options', async () => {
    const user = userEvent.setup()
    render(<RadioHarness initialSelected={[banana]} />)

    const trigger = getTrigger('Banana')
    expect(trigger).toHaveAttribute('aria-haspopup', 'listbox')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')

    await user.click(trigger)

    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    const listbox = screen.getByRole('listbox', { name: 'Banana' })
    expect(trigger).toHaveAttribute('aria-controls', listbox.id)
    expect(listbox).not.toHaveAttribute('aria-multiselectable')
    expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual([
      'Apple',
      'Banana',
      'Cherry',
    ])
    expect(screen.getByRole('option', { name: 'Banana' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    expect(screen.getByRole('option', { name: 'Apple' })).toHaveAttribute(
      'aria-selected',
      'false',
    )
    expect(screen.getByRole('option', { name: 'Cherry' })).toHaveAttribute(
      'aria-disabled',
      'true',
    )
  })

  it('names the listbox after the label, and the trigger after label and value', async () => {
    const user = userEvent.setup()
    render(<RadioHarness label="Fruit" initialSelected={[apple]} />)

    await user.click(getTrigger('Fruit Apple'))

    expect(screen.getByRole('listbox', { name: 'Fruit' })).toBeInTheDocument()
  })

  it('marks a checkbox listbox as multiselectable and names each option', async () => {
    const user = userEvent.setup()
    render(<CheckboxHarness initialSelected={[apple]} />)

    await user.click(getTrigger(/Apple/))

    expect(screen.getByRole('listbox')).toHaveAttribute(
      'aria-multiselectable',
      'true',
    )
    expect(
      screen.getByRole('option', { name: 'Apple', selected: true }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('option', { name: 'Banana', selected: false }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('option', { name: 'All', selected: false }),
    ).toBeInTheDocument()
    // The checkbox inside a row is only a picture of the state, and inert.
    const boxes = document.body.querySelectorAll('input[type="checkbox"]')
    expect(boxes.length).toBeGreaterThan(0)
    boxes.forEach((box) => expect(box.closest('[inert]')).not.toBeNull())
  })

  it('outlines the "No Data" row when it is the active option', async () => {
    const user = userEvent.setup()
    render(<RadioHarness items={[]} />)

    getTrigger().focus()
    await user.keyboard('{Enter}')

    expect(screen.getByRole('option', { name: 'No Data' })).toHaveClass(
      'outline-2',
    )
  })

  it('announces the "No Data" row as a disabled option', async () => {
    const user = userEvent.setup()
    render(<RadioHarness items={[]} />)

    getTrigger().focus()
    await user.keyboard('{Enter}')

    const noData = screen.getByRole('option', { name: 'No Data' })
    expect(noData).toHaveAttribute('aria-disabled', 'true')
    expect(getTrigger()).toHaveAttribute('aria-activedescendant', noData.id)
  })

  describe('radio, with the keyboard', () => {
    it('picks the second option with Down, Down, Enter', async () => {
      const user = userEvent.setup()
      const onItemClick = vi.fn()
      render(<RadioHarness onItemClick={onItemClick} />)

      await user.tab()
      expect(getTrigger()).toHaveFocus()
      await user.keyboard('{ArrowDown}')
      expect(getTrigger()).toHaveAttribute('aria-expanded', 'true')
      expect(activeOption()).toHaveTextContent('Apple')
      await user.keyboard('{ArrowDown}')
      expect(activeOption()).toHaveTextContent('Banana')
      await user.keyboard('{Enter}')

      expect(onItemClick).toHaveBeenCalledExactlyOnceWith(banana)
      expect(getMenu()).toHaveClass('invisible')
      expect(getTrigger('Banana')).toHaveFocus()
      expect(getTrigger('Banana')).not.toHaveAttribute('aria-activedescendant')
    })

    it.each([['{Enter}'], [' '], ['{ArrowDown}'], ['{ArrowUp}']])(
      'opens with %s',
      async (key) => {
        const user = userEvent.setup()
        render(<RadioHarness />)

        getTrigger().focus()
        await user.keyboard(key)

        expect(getMenu()).not.toHaveClass('invisible')
        expect(activeOption()).toHaveTextContent('Apple')
        expect(getTrigger()).toHaveFocus()
      },
    )

    it('starts on the selected option', async () => {
      const user = userEvent.setup()
      render(<RadioHarness initialSelected={[banana]} />)

      getTrigger('Banana').focus()
      await user.keyboard('{Enter}')

      expect(activeOption()).toHaveTextContent('Banana')
    })

    it('moves with the arrows and Home / End, and stops at the ends', async () => {
      const user = userEvent.setup()
      render(<RadioHarness />)

      getTrigger().focus()
      await user.keyboard('{Enter}{ArrowUp}')
      expect(activeOption()).toHaveTextContent('Apple')
      await user.keyboard('{End}')
      expect(activeOption()).toHaveTextContent('Cherry')
      await user.keyboard('{ArrowDown}')
      expect(activeOption()).toHaveTextContent('Cherry')
      await user.keyboard('{Home}')
      expect(activeOption()).toHaveTextContent('Apple')
    })

    it('reaches a disabled option but does not choose it', async () => {
      const user = userEvent.setup()
      const onItemClick = vi.fn()
      render(<RadioHarness onItemClick={onItemClick} />)

      getTrigger().focus()
      await user.keyboard('{Enter}{End}')
      expect(activeOption()).toHaveTextContent('Cherry')
      await user.keyboard('{Enter}')

      expect(onItemClick).not.toHaveBeenCalled()
      expect(getMenu()).not.toHaveClass('invisible')
    })

    it('chooses with Space', async () => {
      const user = userEvent.setup()
      render(<RadioHarness />)

      getTrigger().focus()
      await user.keyboard('{Enter}{ArrowDown} ')

      expect(getMenu()).toHaveClass('invisible')
      expect(getTrigger('Banana')).toHaveFocus()
    })

    it('opens with Space after an earlier Space chose an option and its keyup never arrived', async () => {
      const user = userEvent.setup()
      render(<RadioHarness />)

      getTrigger().focus()
      await user.keyboard('{Enter}')
      // Space chooses on keydown; the keyup went elsewhere (focus moved, or the
      // window lost it), so the trigger never saw it.
      fireEvent.keyDown(getTrigger(), { key: ' ' })
      expect(getMenu()).toHaveClass('invisible')

      await user.keyboard(' ')

      expect(getMenu()).not.toHaveClass('invisible')
    })

    it('closes with Escape and keeps focus on the trigger', async () => {
      const user = userEvent.setup()
      render(<RadioHarness />)

      getTrigger().focus()
      await user.keyboard('{Enter}{ArrowDown}{Escape}')

      expect(getMenu()).toHaveClass('invisible')
      expect(getTrigger()).toHaveFocus()
      expect(getTrigger()).toHaveAttribute('aria-expanded', 'false')
    })

    it('leaves a surrounding modal open when Escape closes the menu', async () => {
      const user = userEvent.setup()
      const onCloseClick = vi.fn()
      render(
        <CubeModal title="Pick" isOpen onCloseClick={onCloseClick}>
          <RadioHarness />
        </CubeModal>,
      )

      getTrigger().focus()
      await user.keyboard('{Enter}{Escape}')
      expect(onCloseClick).not.toHaveBeenCalled()

      await user.keyboard('{Escape}')
      expect(onCloseClick).toHaveBeenCalledOnce()
    })

    it('closes on Tab and lets the browser move on from the trigger', async () => {
      const user = userEvent.setup()
      render(<RadioHarness />)

      getTrigger().focus()
      await user.keyboard('{Enter}')
      const notPrevented = fireEvent.keyDown(getTrigger(), { key: 'Tab' })

      expect(notPrevented).toBe(true)
      expect(getMenu()).toHaveClass('invisible')
      expect(getTrigger()).toHaveFocus()
    })

    it('ignores a held Enter and Escape after they act', async () => {
      const user = userEvent.setup()
      const onItemClick = vi.fn()
      render(<RadioHarness onItemClick={onItemClick} />)

      getTrigger().focus()
      await user.keyboard('{Enter}')
      fireEvent.keyDown(getTrigger(), { key: 'Enter' })
      expect(onItemClick).toHaveBeenCalledTimes(1)
      // The key is still down: repeats must not open the menu again.
      fireEvent.keyDown(getTrigger('Apple'), { key: 'Enter', repeat: true })
      fireEvent.keyUp(getTrigger('Apple'), { key: 'Enter' })

      expect(getMenu()).toHaveClass('invisible')
    })

    it('starts with no active option after a mouse open, and Down picks the first', async () => {
      const user = userEvent.setup()
      render(<RadioHarness />)

      await user.click(getTrigger())
      expect(getTrigger()).not.toHaveAttribute('aria-activedescendant')

      await user.keyboard('{ArrowDown}')
      expect(getMenu()).not.toHaveClass('invisible')
      expect(activeOption()).toHaveTextContent('Apple')
    })

    it('keeps focus on the trigger when an option is pressed with the mouse', async () => {
      const user = userEvent.setup()
      render(<RadioHarness />)

      await user.click(getTrigger())
      const notPrevented = fireEvent.mouseDown(
        screen.getByRole('option', { name: 'Apple' }),
      )

      expect(notPrevented).toBe(false)
      expect(getTrigger()).toHaveFocus()
    })

    it('does not move focus on an outside click', async () => {
      const user = userEvent.setup()
      render(
        <>
          <RadioHarness />
          <button>Elsewhere</button>
        </>,
      )

      await user.click(getTrigger())
      await user.click(screen.getByRole('button', { name: 'Elsewhere' }))

      expect(getMenu()).toHaveClass('invisible')
      expect(screen.getByRole('button', { name: 'Elsewhere' })).toHaveFocus()
    })
  })

  describe('checkbox, with the keyboard', () => {
    it('toggles two options with Space, then Escape closes with both selected', async () => {
      const user = userEvent.setup()
      render(<CheckboxHarness />)

      getTrigger().focus()
      await user.keyboard('{Enter}')
      // The first row is "All": move to Apple and Banana.
      await user.keyboard('{ArrowDown} ')
      await user.keyboard('{ArrowDown} ')
      expect(getMenu()).not.toHaveClass('invisible')
      expect(
        screen.getByRole('option', { name: 'Apple', selected: true }),
      ).toBeInTheDocument()
      expect(
        screen.getByRole('option', { name: 'Banana', selected: true }),
      ).toBeInTheDocument()

      await user.keyboard('{Escape}')

      expect(getMenu()).toHaveClass('invisible')
      expect(getTrigger(/Apple, Banana/)).toHaveFocus()
      expect(screen.getByText('(2)')).toBeInTheDocument()
    })

    it('toggles an option off again with Enter', async () => {
      const user = userEvent.setup()
      render(<CheckboxHarness initialSelected={[apple]} />)

      getTrigger(/Apple/).focus()
      await user.keyboard('{Enter}{ArrowDown}{Enter}')

      expect(
        screen.getByRole('option', { name: 'Apple', selected: false }),
      ).toBeInTheDocument()
      expect(getMenu()).not.toHaveClass('invisible')
    })

    it('selects every enabled item with the "All" option', async () => {
      const user = userEvent.setup()
      const onAllCheckChange = vi.fn()
      render(<CheckboxHarness onAllCheckChange={onAllCheckChange} />)

      getTrigger().focus()
      await user.keyboard('{Enter} ')
      expect(onAllCheckChange).toHaveBeenLastCalledWith(true)
      expect(screen.getByText('(2)')).toBeInTheDocument()

      await user.keyboard(' ')
      expect(onAllCheckChange).toHaveBeenLastCalledWith(false)
    })

    it('toggles only once while Enter is held', async () => {
      const user = userEvent.setup()
      render(<CheckboxHarness />)

      getTrigger().focus()
      await user.keyboard('{Enter}{ArrowDown}')
      const trigger = screen.getByRole('combobox')
      fireEvent.keyDown(trigger, { key: 'Enter' })
      fireEvent.keyDown(trigger, { key: 'Enter', repeat: true })
      fireEvent.keyDown(trigger, { key: 'Enter', repeat: true })

      expect(screen.getByText('(1)')).toBeInTheDocument()
    })
  })

  it('puts only phrasing content inside the trigger button', async () => {
    render(<CheckboxHarness initialSelected={[apple]} />)

    expect(getTrigger(/Apple/).querySelector('div, p')).toBeNull()
  })

  describe('with a filter', () => {
    it('moves focus into the filter when the keyboard opens the menu', async () => {
      const user = userEvent.setup()
      render(<CheckboxHarness variant="withFilter" />)

      getTrigger().focus()
      await user.keyboard('{ArrowDown}')

      const filter = screen.getByRole('textbox', { name: 'Search' })
      expect(filter).toHaveFocus()
      expect(filter).toHaveAttribute(
        'aria-controls',
        screen.getByRole('listbox').id,
      )
      expect(filter).toHaveAttribute(
        'aria-activedescendant',
        getTrigger().getAttribute('aria-activedescendant'),
      )
    })

    it('keeps focus on the trigger when the mouse opens the menu', async () => {
      const user = userEvent.setup()
      render(<CheckboxHarness variant="withFilter" />)

      await user.click(getTrigger())

      expect(getTrigger()).toHaveFocus()
    })

    it('filters while typing, moves the active option to the first match and toggles it with Enter', async () => {
      const user = userEvent.setup()
      render(<CheckboxHarness variant="withFilter" />)

      getTrigger().focus()
      await user.keyboard('{Enter}')
      await user.keyboard('an')
      expect(screen.getByRole('textbox', { name: 'Search' })).toHaveValue('an')
      expect(screen.getAllByRole('option')).toHaveLength(1)
      expect(activeOption()).toHaveTextContent('Banana')

      await user.keyboard('{Enter}')

      expect(screen.getByText('(1)')).toBeInTheDocument()
      expect(screen.getByRole('textbox', { name: 'Search' })).toHaveFocus()
    })

    it('types a space in the filter and keeps Home / End for the text', async () => {
      const user = userEvent.setup()
      render(<CheckboxHarness variant="withFilter" />)

      getTrigger().focus()
      await user.keyboard('{Enter}a b{Home}{End}')

      expect(screen.getByRole('textbox', { name: 'Search' })).toHaveValue('a b')
      expect(screen.queryByText('(1)')).not.toBeInTheDocument()
    })

    it('returns focus to the trigger with Escape from the filter', async () => {
      const user = userEvent.setup()
      render(<CheckboxHarness variant="withFilter" />)

      getTrigger().focus()
      await user.keyboard('{Enter}{Escape}')

      expect(getMenu()).toHaveClass('invisible')
      expect(getTrigger()).toHaveFocus()
    })

    it('puts focus on the trigger when Tab leaves the filter', async () => {
      const user = userEvent.setup()
      render(<CheckboxHarness variant="withFilter" />)

      getTrigger().focus()
      await user.keyboard('{Enter}')
      const notPrevented = fireEvent.keyDown(
        screen.getByRole('textbox', { name: 'Search' }),
        { key: 'Tab' },
      )

      expect(notPrevented).toBe(true)
      expect(getTrigger()).toHaveFocus()
      expect(getMenu()).toHaveClass('invisible')
    })

    it('says "No Data" for a search without a match and keeps it active', async () => {
      const user = userEvent.setup()
      render(<CheckboxHarness variant="withFilter" />)

      getTrigger().focus()
      await user.keyboard('{Enter}zzz')

      expect(activeOption()).toHaveTextContent('No Data')
      await user.keyboard('{Enter}')
      expect(screen.queryByText('(1)')).not.toBeInTheDocument()
    })

    it('keeps focus in the filter when an option is pressed with the mouse', async () => {
      const user = userEvent.setup()
      render(<CheckboxHarness variant="withFilter" />)

      getTrigger().focus()
      await user.keyboard('{Enter}')
      const notPrevented = fireEvent.mouseDown(
        screen.getByRole('option', { name: 'Apple' }),
      )

      expect(notPrevented).toBe(false)
      expect(screen.getByRole('textbox', { name: 'Search' })).toHaveFocus()
    })

    it('lets the mouse use the filter field', async () => {
      const user = userEvent.setup()
      render(<CheckboxHarness variant="withFilter" />)

      await user.click(getTrigger())
      const notPrevented = fireEvent.mouseDown(
        screen.getByRole('textbox', { name: 'Search' }),
      )

      expect(notPrevented).toBe(true)
    })
  })

  it('has no accessibility violations while open', async () => {
    const user = userEvent.setup()
    render(<CheckboxHarness label="Fruit" variant="withFilter" />)
    await user.click(getTrigger(/Fruit/))

    // The portaled menu is outside the container, so check the whole page;
    // a lone component is not a page, so landmarks do not apply.
    expect(
      await axe(document.body, { rules: { region: { enabled: false } } }),
    ).toHaveNoViolations()
  })
})
