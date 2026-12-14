import { useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { CubeRadioButton } from './CubeRadioButton'

describe('CubeRadioButton', () => {
  it('renders unchecked by default', () => {
    render(<CubeRadioButton label="Option A" />)

    expect(screen.getByRole('radio', { name: 'Option A' })).not.toBeChecked()
  })

  it('renders checked when defaultChecked is true', () => {
    render(<CubeRadioButton label="Option A" defaultChecked />)

    expect(screen.getByRole('radio', { name: 'Option A' })).toBeChecked()
  })

  it('toggles its own state when uncontrolled', async () => {
    const user = userEvent.setup()
    render(<CubeRadioButton label="Option A" />)

    const radio = screen.getByRole('radio', { name: 'Option A' })
    await user.click(radio)

    expect(radio).toBeChecked()
  })

  it('respects the controlled checked prop instead of toggling itself', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <CubeRadioButton label="Option A" checked={false} onChange={onChange} />,
    )

    const radio = screen.getByRole('radio', { name: 'Option A' })
    await user.click(radio)

    expect(onChange).toHaveBeenCalledOnce()
    expect(radio).not.toBeChecked()
  })

  it('does not call onChange when disabled', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<CubeRadioButton label="Option A" onChange={onChange} disabled />)

    const radio = screen.getByRole('radio', { name: 'Option A' })
    await user.click(radio)

    expect(onChange).not.toHaveBeenCalled()
    expect(radio).toBeDisabled()
  })

  it('renders its skeleton instead of the real radio button while loading', () => {
    render(<CubeRadioButton label="Option A" isLoading />)

    expect(screen.queryByRole('radio')).not.toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<CubeRadioButton label="Option A" />)

    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('CubeRadioButton keyboard', () => {
  it('keeps its input in the tab order: visually hidden, not display: none', () => {
    render(<CubeRadioButton label="Option A" />)

    // jsdom applies no Tailwind CSS, so a `hidden` input would still pass
    // the keyboard tests below while a real browser skips it on Tab.
    const radio = screen.getByRole('radio', { name: 'Option A' })
    expect(radio).toHaveClass('sr-only')
    expect(radio).not.toHaveClass('hidden')
  })

  it('moves and selects with the arrow keys within a group that shares a name', async () => {
    const user = userEvent.setup()
    const PlanGroup = () => {
      const [plan, setPlan] = useState('a')
      return (
        <>
          <CubeRadioButton
            label="Option A"
            name="plan"
            checked={plan === 'a'}
            onChange={() => setPlan('a')}
          />
          <CubeRadioButton
            label="Option B"
            name="plan"
            checked={plan === 'b'}
            onChange={() => setPlan('b')}
          />
        </>
      )
    }
    render(<PlanGroup />)

    await user.tab()
    expect(screen.getByRole('radio', { name: 'Option A' })).toHaveFocus()

    await user.keyboard('{ArrowDown}')
    const optionB = screen.getByRole('radio', { name: 'Option B' })
    expect(optionB).toHaveFocus()
    expect(optionB).toBeChecked()
  })
})

describe('CubeRadioButton test IDs', () => {
  it('puts data-testid on the visible label, which a test can click', async () => {
    const user = userEvent.setup()
    render(
      <CubeRadioButton
        label="Monthly"
        name="group"
        data-testid="billing-monthly"
      />,
    )

    const target = screen.getByTestId('billing-monthly')
    expect(target.tagName).toBe('LABEL')
    expect(screen.getByRole('radio', { hidden: true })).not.toHaveAttribute(
      'data-testid',
    )
    await user.click(target)
    expect(screen.getByRole('radio', { hidden: true })).toBeChecked()
  })

  it.each([undefined, ''])(
    'renders no test IDs for a data-testid of %j',
    (testId) => {
      const { container } = render(
        <CubeRadioButton label="Monthly" name="group" data-testid={testId} />,
      )

      expect(container.querySelector('[data-testid]')).toBeNull()
    },
  )
})
