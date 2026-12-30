import { createRef, useRef, useState, type ReactNode } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { CubeCheckbox } from '../CubeCheckbox'
import { CubeRadioButton } from '../CubeRadioButton'
import { CubeModal } from './CubeModal'
import type { CubeModalProps } from './cubeModalTypes'

const renderModal = (props: Partial<CubeModalProps> = {}) =>
  render(
    <CubeModal isOpen title="Delete resource" onCloseClick={vi.fn()} {...props}>
      {props.children ?? 'Do you want to delete this resource?'}
    </CubeModal>,
  )

// The modal panel is the portal's second child (after the backdrop).
const getPanel = () => document.body.querySelector('.fixed.left-1\\/2')
const getBackdrop = () => document.body.querySelector('.fixed.left-0')

describe('CubeModal', () => {
  it('renders the title and body in a portal on document.body', () => {
    const { container } = renderModal()

    const body = screen.getByText('Do you want to delete this resource?')
    expect(screen.getByText('Delete resource')).toBeInTheDocument()
    expect(container).not.toContainElement(body)
    expect(document.body).toContainElement(body)
  })

  it('stays mounted but hidden and inert when closed', () => {
    renderModal({ isOpen: false })

    expect(getPanel()).toHaveClass('opacity-0', 'pointer-events-none')
    expect(getBackdrop()).toHaveClass('opacity-0', 'pointer-events-none')
  })

  it.each([
    ['sm', 'w-2/5'],
    ['md', 'w-[70%]'],
  ] as const)('applies the %s size', (size, widthClass) => {
    renderModal({ size })

    expect(getPanel()).toHaveClass(widthClass)
  })

  it('gives the icon-only close button an accessible name', () => {
    renderModal()

    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument()
  })

  it('renders the default Cancel and Action buttons', async () => {
    const user = userEvent.setup()
    const onActionClick = vi.fn()
    renderModal({ onActionClick })

    expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Action' }))

    expect(onActionClick).toHaveBeenCalledOnce()
  })

  it('uses actionText for the action button', () => {
    renderModal({ actionText: 'Add Attribute' })

    expect(
      screen.getByRole('button', { name: 'Add Attribute' }),
    ).toBeInTheDocument()
  })

  it('hides the action and cancel buttons when asked', () => {
    renderModal({ isActionButtonVisible: false, isCancelButtonVisible: false })

    expect(
      screen.queryByRole('button', { name: 'Action' }),
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Cancel' }),
    ).not.toBeInTheDocument()
  })

  it('passes actionButtonProps and cancelButtonProps to the buttons', () => {
    renderModal({
      actionButtonProps: { disabled: true },
      cancelButtonProps: { disabled: true },
    })

    expect(screen.getByRole('button', { name: 'Action' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled()
  })

  it.each([
    ['the close button', () => screen.getByRole('button', { name: 'Close' })],
    ['Cancel', () => screen.getByRole('button', { name: 'Cancel' })],
    ['the backdrop', () => getBackdrop()],
  ])('calls onCloseClick when %s is clicked', (_, getTarget) => {
    const onCloseClick = vi.fn()
    renderModal({ onCloseClick })

    const target = getTarget()
    if (!target) throw new Error('target not found')
    fireEvent.click(target)

    expect(onCloseClick).toHaveBeenCalledOnce()
  })

  it('renders a string footerMessage as text and a node as-is', () => {
    const { rerender } = renderModal({ footerMessage: 'Lorem ipsum.' })
    expect(screen.getByText('Lorem ipsum.')).toHaveClass(
      'text-functional-text-light',
    )

    rerender(
      <CubeModal
        isOpen
        title="Delete resource"
        onCloseClick={vi.fn()}
        footerMessage={<span data-testid="custom-footer">Copied</span>}
      >
        Body
      </CubeModal>,
    )
    expect(screen.getByTestId('custom-footer')).toBeInTheDocument()
  })

  it('attaches bodyRef to the body container', () => {
    const bodyRef = createRef<HTMLDivElement>()
    renderModal({ bodyRef })

    expect(bodyRef.current).toContainElement(
      screen.getByText('Do you want to delete this resource?'),
    )
  })

  it('keeps the last content while closed', () => {
    const { rerender } = renderModal()

    rerender(
      <CubeModal isOpen={false} title="Changed title" onCloseClick={vi.fn()}>
        Changed body
      </CubeModal>,
    )

    expect(screen.getByText('Delete resource')).toBeInTheDocument()
    expect(screen.queryByText('Changed body')).not.toBeInTheDocument()
  })

  describe('Escape key', () => {
    it('calls onCloseClick when open', async () => {
      const user = userEvent.setup()
      const onCloseClick = vi.fn()
      renderModal({ onCloseClick })

      await user.keyboard('{Escape}')

      expect(onCloseClick).toHaveBeenCalledOnce()
    })

    it('does nothing when closed', async () => {
      const user = userEvent.setup()
      const onCloseClick = vi.fn()
      renderModal({ isOpen: false, onCloseClick })

      await user.keyboard('{Escape}')

      expect(onCloseClick).not.toHaveBeenCalled()
    })

    it('blurs a focused input instead of closing', async () => {
      const user = userEvent.setup()
      const onCloseClick = vi.fn()
      renderModal({ onCloseClick, children: <input aria-label="Name" /> })

      const input = screen.getByRole('textbox', { name: 'Name' })
      await user.click(input)
      await user.keyboard('{Escape}')

      expect(input).not.toHaveFocus()
      expect(onCloseClick).not.toHaveBeenCalled()

      await user.keyboard('{Escape}')
      expect(onCloseClick).toHaveBeenCalledOnce()
    })

    it.each([
      ['checkbox', <CubeCheckbox key="checkbox" label="node-1" />],
      ['radio', <CubeRadioButton key="radio" label="node-1" />],
    ])('closes at once after a click on a %s', async (role, control) => {
      const user = userEvent.setup()
      const onCloseClick = vi.fn()
      renderModal({ onCloseClick, children: control })

      await user.click(screen.getByText('node-1'))
      expect(screen.getByRole(role)).toHaveFocus()
      await user.keyboard('{Escape}')

      expect(onCloseClick).toHaveBeenCalledOnce()
    })
  })

  it('has no accessibility violations', async () => {
    renderModal({ footerMessage: 'Lorem ipsum.' })

    const panel = getPanel()
    if (!panel) throw new Error('modal panel not found')
    expect(await axe(panel)).toHaveNoViolations()
  })
})

describe('CubeModal test IDs', () => {
  it('tags the dialog and each of its parts, inside the portal', () => {
    renderModal({ 'data-testid': 'delete-modal' })

    expect(screen.getByTestId('delete-modal')).toBe(getPanel())
    expect(screen.getByTestId('delete-modal-title')).toHaveTextContent(
      'Delete resource',
    )
    expect(screen.getByTestId('delete-modal-body')).toHaveTextContent(
      'Do you want to delete this resource?',
    )
    expect(screen.getByTestId('delete-modal-close')).toHaveAccessibleName(
      'Close',
    )
    expect(screen.getByTestId('delete-modal-cancel')).toHaveTextContent(
      'Cancel',
    )
    expect(screen.getByTestId('delete-modal-action')).toHaveTextContent(
      'Action',
    )
  })

  it('keeps the test IDs while closed, since the modal stays mounted', () => {
    renderModal({ isOpen: false, 'data-testid': 'delete-modal' })

    expect(screen.getByTestId('delete-modal')).toBeInTheDocument()
    expect(screen.getByTestId('delete-modal-action')).toBeInTheDocument()
  })

  it('has no test ID for a button it hides', () => {
    renderModal({
      'data-testid': 'delete-modal',
      isCancelButtonVisible: false,
      isActionButtonVisible: false,
    })

    expect(screen.queryByTestId('delete-modal-cancel')).not.toBeInTheDocument()
    expect(screen.queryByTestId('delete-modal-action')).not.toBeInTheDocument()
  })

  it('renders no test IDs when none is set', () => {
    renderModal()

    expect(document.body.querySelector('[data-testid]')).toBeNull()
  })
})

describe('CubeModal visibility while closed', () => {
  it('hides the closed dialog and backdrop with visibility, so a test sees them as hidden', () => {
    renderModal({ isOpen: false, 'data-testid': 'delete-modal' })

    expect(getPanel()).toHaveClass('invisible')
    expect(getBackdrop()).toHaveClass('invisible')
  })

  it('shows the open dialog and backdrop', () => {
    renderModal({ 'data-testid': 'delete-modal' })

    expect(getPanel()).not.toHaveClass('invisible')
    expect(getBackdrop()).not.toHaveClass('invisible')
  })

  it('transitions visibility with opacity, so the fade-out still plays', () => {
    renderModal({ isOpen: false })

    expect(getPanel()).toHaveClass('transition-[opacity,visibility]')
    expect(getBackdrop()).toHaveClass('transition-[opacity,visibility]')
  })

  it('renders no test IDs for an empty data-testid', () => {
    renderModal({ 'data-testid': '' })

    expect(document.body.querySelector('[data-testid]')).toBeNull()
  })
})

describe('CubeModal accessibility semantics', () => {
  it('is a dialog named by its title', () => {
    renderModal()

    const dialog = screen.getByRole('dialog', { name: 'Delete resource' })
    expect(dialog).toBe(getPanel())
  })

  // aria-modal is declared together with the focus management below:
  // declaring a modal while focus stays on the page behind it misleads
  // screen readers.
  it('declares itself modal', () => {
    renderModal()

    expect(getPanel()).toHaveAttribute('aria-modal', 'true')
  })

  it('points to no label when the title is empty', () => {
    renderModal({ title: '' })

    expect(getPanel()).not.toHaveAttribute('aria-labelledby')
  })
})

describe('CubeModal focus management', () => {
  const Harness = (props: Partial<Omit<CubeModalProps, 'children'>>) => {
    const [isOpen, setIsOpen] = useState(false)
    return (
      <>
        <button onClick={() => setIsOpen(true)}>Open</button>
        <button>Behind the modal</button>
        <CubeModal
          title="Delete resource"
          isOpen={isOpen}
          onCloseClick={() => setIsOpen(false)}
          onActionClick={() => setIsOpen(false)}
          {...props}
        >
          Do you want to delete this resource?
        </CubeModal>
      </>
    )
  }

  type UserEv = ReturnType<typeof userEvent.setup>

  const openModal = async (user: UserEv) => {
    await user.click(screen.getByRole('button', { name: 'Open' }))
  }

  it('moves focus to the first control when it opens', async () => {
    const user = userEvent.setup()
    render(<Harness />)

    await openModal(user)

    expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus()
  })

  it('keeps focus on the dialog when nothing in it can take focus', () => {
    const { rerender } = renderModal({ isOpen: false })
    document.body
      .querySelectorAll('[role="dialog"] button')
      .forEach((button) => button.setAttribute('disabled', ''))

    rerender(
      <CubeModal isOpen title="Delete resource" onCloseClick={vi.fn()}>
        Body
      </CubeModal>,
    )

    expect(screen.getByRole('dialog')).toHaveFocus()
  })

  it('cycles Tab from the last control to the first', async () => {
    const user = userEvent.setup()
    render(<Harness />)
    await openModal(user)

    await user.tab() // Cancel
    await user.tab() // Action
    expect(screen.getByRole('button', { name: 'Action' })).toHaveFocus()
    await user.tab()

    expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus()
  })

  it('cycles Shift+Tab from the first control to the last', async () => {
    const user = userEvent.setup()
    render(<Harness />)
    await openModal(user)

    await user.tab({ shift: true })

    expect(screen.getByRole('button', { name: 'Action' })).toHaveFocus()
  })

  it('never lets Tab reach the page behind the modal', async () => {
    const user = userEvent.setup()
    render(<Harness />)
    await openModal(user)

    const seen = new Set<string>()
    for (let i = 0; i < 10; i++) {
      await user.tab()
      seen.add(document.activeElement?.textContent || 'close icon')
    }
    for (let i = 0; i < 10; i++) {
      await user.tab({ shift: true })
      seen.add(document.activeElement?.textContent || 'close icon')
    }

    expect(seen).not.toContain('Open')
    expect(seen).not.toContain('Behind the modal')
  })

  it('brings focus back into the dialog when Esc blurred a field', async () => {
    const user = userEvent.setup()
    render(<Harness />)
    await openModal(user)
    ;(document.activeElement as HTMLElement).blur()
    expect(document.body).toHaveFocus()

    await user.tab()

    expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus()
  })

  it.each([
    ['Esc', async (user: UserEv) => user.keyboard('{Escape}')],
    [
      'the close button',
      async (user: UserEv) =>
        user.click(screen.getByRole('button', { name: 'Close' })),
    ],
    [
      'Cancel',
      async (user: UserEv) =>
        user.click(screen.getByRole('button', { name: 'Cancel' })),
    ],
    [
      'the action button',
      async (user: UserEv) =>
        user.click(screen.getByRole('button', { name: 'Action' })),
    ],
    [
      'a backdrop click',
      async (user: UserEv) => user.click(getBackdrop() as Element),
    ],
  ])('returns focus to the opener when closed by %s', async (_, close) => {
    const user = userEvent.setup()
    render(<Harness />)
    const opener = screen.getByRole('button', { name: 'Open' })
    opener.focus()
    await user.keyboard('{Enter}')
    expect(opener).not.toHaveFocus()

    await close(user)

    expect(opener).toHaveFocus()
  })

  it('does not call focus on an opener that left the page', async () => {
    const user = userEvent.setup()
    const Gone = () => {
      const [isOpen, setIsOpen] = useState(false)
      const [showOpener, setShowOpener] = useState(true)
      return (
        <>
          {showOpener && <button onClick={() => setIsOpen(true)}>Open</button>}
          <button>Elsewhere</button>
          <CubeModal
            title="Delete resource"
            isOpen={isOpen}
            onCloseClick={() => setIsOpen(false)}
          >
            <button onClick={() => setShowOpener(false)}>Remove opener</button>
          </CubeModal>
        </>
      )
    }
    render(<Gone />)
    const opener = screen.getByRole('button', { name: 'Open' })
    await user.click(opener)
    // user-event focuses what it clicks, so count only what the modal does.
    const focusSpy = vi.spyOn(opener, 'focus')
    // The opener leaves while the modal is open, so the modal has to notice
    // when it closes, not only when it opens.
    await user.click(screen.getByRole('button', { name: 'Remove opener' }))
    expect(opener).not.toBeInTheDocument()

    await user.keyboard('{Escape}')

    expect(focusSpy).not.toHaveBeenCalled()
    expect(screen.getByRole('button', { name: 'Elsewhere' })).not.toHaveFocus()
  })

  it('leaves focus and Tab alone while it stays closed', async () => {
    const user = userEvent.setup()
    render(<Harness />)
    const behind = screen.getByRole('button', { name: 'Behind the modal' })

    await user.click(behind)

    expect(behind).toHaveFocus()
    // fireEvent returns false when a listener called preventDefault.
    expect(fireEvent.keyDown(document.body, { key: 'Tab' })).toBe(true)
    expect(behind).toHaveFocus()
  })

  it('leaves focus that sits outside the dialog, such as in a portaled menu, alone', async () => {
    const user = userEvent.setup()
    render(<Harness />)
    await openModal(user)
    const menu = document.createElement('button')
    menu.textContent = 'Portaled menu item'
    document.body.appendChild(menu)
    menu.focus()

    await user.tab()

    expect(document.activeElement).not.toBe(
      screen.getByRole('button', { name: 'Close' }),
    )
    menu.remove()
  })

  it('leaves focus where the app moved it when the modal closes', async () => {
    const user = userEvent.setup()
    const Moves = () => {
      const [isOpen, setIsOpen] = useState(false)
      const nextRef = useRef<HTMLInputElement>(null)
      return (
        <>
          <button onClick={() => setIsOpen(true)}>Open</button>
          <input aria-label="New row" ref={nextRef} />
          <CubeModal
            title="Create item"
            isOpen={isOpen}
            onCloseClick={() => setIsOpen(false)}
            onActionClick={() => {
              setIsOpen(false)
              nextRef.current?.focus()
            }}
          >
            Body
          </CubeModal>
        </>
      )
    }
    render(<Moves />)
    await user.click(screen.getByRole('button', { name: 'Open' }))

    await user.click(screen.getByRole('button', { name: 'Action' }))

    expect(screen.getByRole('textbox', { name: 'New row' })).toHaveFocus()
  })

  describe('wrapping at the controls Tab really reaches', () => {
    const renderWithBody = async (body: ReactNode) => {
      const user = userEvent.setup()
      render(
        <>
          <button>Behind the modal</button>
          <CubeModal
            isOpen
            title="Delete resource"
            isCancelButtonVisible={false}
            isActionButtonVisible={false}
            onCloseClick={vi.fn()}
          >
            {body}
          </CubeModal>
        </>,
      )
      return user
    }

    it('skips a control inside a disabled fieldset', async () => {
      const user = await renderWithBody(
        <>
          <button>Last real</button>
          <fieldset disabled>
            <button>Dead</button>
          </fieldset>
        </>,
      )
      screen.getByRole('button', { name: 'Last real' }).focus()

      await user.tab()

      expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus()
    })

    it('counts only the checked radio of a group', async () => {
      const user = await renderWithBody(
        <>
          <input type="radio" name="size" aria-label="Small" defaultChecked />
          <input type="radio" name="size" aria-label="Large" />
        </>,
      )
      screen.getByRole('radio', { name: 'Small' }).focus()

      await user.tab()

      expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus()
    })
  })

  it('has the shared shadow, which `className` can replace', () => {
    const { unmount } = renderModal()

    expect(getPanel()).toHaveClass('shadow-xs')
    // The panel has no inline style, which a `className` could not replace.
    expect(getPanel()).not.toHaveAttribute('style')
    unmount()

    renderModal({ className: 'shadow-none' })

    expect(getPanel()).toHaveClass('shadow-none')
    expect(getPanel()).not.toHaveClass('shadow-xs')
  })
})
