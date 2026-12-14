import { createRef, useState } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { CubeCheckbox } from './CubeCheckbox'

describe('CubeCheckbox', () => {
  it('renders unchecked by default', () => {
    render(<CubeCheckbox label="Accept terms" />)

    expect(
      screen.getByRole('checkbox', { name: 'Accept terms' }),
    ).not.toBeChecked()
  })

  it('renders checked when defaultChecked is true', () => {
    render(<CubeCheckbox label="Accept terms" defaultChecked />)

    expect(screen.getByRole('checkbox', { name: 'Accept terms' })).toBeChecked()
  })

  it('toggles its own state when uncontrolled', async () => {
    const user = userEvent.setup()
    render(<CubeCheckbox label="Accept terms" />)

    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' })
    await user.click(checkbox)

    expect(checkbox).toBeChecked()
  })

  it('respects the controlled checked prop instead of toggling itself', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <CubeCheckbox label="Accept terms" checked={false} onChange={onChange} />,
    )

    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' })
    await user.click(checkbox)

    expect(onChange).toHaveBeenCalledOnce()
    expect(checkbox).not.toBeChecked()
  })

  it('is reported as partially checked when checked is null', () => {
    const { rerender } = render(
      <CubeCheckbox label="Accept terms" checked={null} onChange={vi.fn()} />,
    )

    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' })
    expect(checkbox).not.toBeChecked()
    expect(checkbox).toBePartiallyChecked()

    rerender(
      <CubeCheckbox label="Accept terms" checked={true} onChange={vi.fn()} />,
    )

    expect(checkbox).toBeChecked()
    expect(checkbox).not.toBePartiallyChecked()
  })

  it('is still partially checked after its loading skeleton', () => {
    const { rerender } = render(
      <CubeCheckbox
        label="Accept terms"
        checked={null}
        onChange={vi.fn()}
        isLoading
      />,
    )

    rerender(
      <CubeCheckbox label="Accept terms" checked={null} onChange={vi.fn()} />,
    )

    expect(
      screen.getByRole('checkbox', { name: 'Accept terms' }),
    ).toBePartiallyChecked()
  })

  it('stays partially checked when a click does not change a controlled null', async () => {
    const user = userEvent.setup()
    render(
      <CubeCheckbox label="Accept terms" checked={null} onChange={vi.fn()} />,
    )

    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' })
    await user.click(checkbox)

    expect(checkbox).not.toBeChecked()
    expect(checkbox).toBePartiallyChecked()
  })

  it('is fully checked when a click changes a controlled null to true', async () => {
    const user = userEvent.setup()
    const SelectAll = () => {
      const [checked, setChecked] = useState<boolean | null>(null)
      return (
        <CubeCheckbox
          label="Accept terms"
          checked={checked}
          onChange={(event) => setChecked(event.target.checked)}
        />
      )
    }
    render(<SelectAll />)

    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' })
    await user.click(checkbox)

    expect(checkbox).toBeChecked()
    expect(checkbox).not.toBePartiallyChecked()
  })

  it('passes its ref to the input', () => {
    const ref = createRef<HTMLInputElement>()
    render(<CubeCheckbox label="Accept terms" ref={ref} />)

    expect(ref.current).toBe(
      screen.getByRole('checkbox', { name: 'Accept terms' }),
    )
  })

  it('does not call onChange when disabled', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<CubeCheckbox label="Accept terms" onChange={onChange} disabled />)

    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' })
    await user.click(checkbox)

    expect(onChange).not.toHaveBeenCalled()
    expect(checkbox).toBeDisabled()
  })

  it('renders its skeleton instead of the real checkbox while loading', () => {
    render(<CubeCheckbox label="Accept terms" isLoading />)

    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<CubeCheckbox label="Accept terms" />)

    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('CubeCheckbox keyboard', () => {
  it('keeps its input in the tab order: visually hidden, not display: none', () => {
    render(<CubeCheckbox label="Accept terms" />)

    // jsdom applies no Tailwind CSS, so a `hidden` input would still pass
    // the keyboard test below while a real browser skips it on Tab.
    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' })
    expect(checkbox).toHaveClass('sr-only')
    expect(checkbox).not.toHaveClass('hidden')
  })

  it('is reached with Tab and toggled with Space', async () => {
    const user = userEvent.setup()
    render(<CubeCheckbox label="Accept terms" />)

    await user.tab()
    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' })
    expect(checkbox).toHaveFocus()

    await user.keyboard(' ')
    expect(checkbox).toBeChecked()
  })
})

describe('CubeCheckbox test IDs', () => {
  it('puts data-testid on the visible label, which a test can click', async () => {
    const user = userEvent.setup()
    render(
      <CubeCheckbox
        label="Accept the terms"
        name="group"
        data-testid="terms"
      />,
    )

    const target = screen.getByTestId('terms')
    expect(target.tagName).toBe('LABEL')
    expect(screen.getByRole('checkbox', { hidden: true })).not.toHaveAttribute(
      'data-testid',
    )
    await user.click(target)
    expect(screen.getByRole('checkbox', { hidden: true })).toBeChecked()
  })

  it.each([undefined, ''])(
    'renders no test IDs for a data-testid of %j',
    (testId) => {
      const { container } = render(
        <CubeCheckbox
          label="Accept the terms"
          name="group"
          data-testid={testId}
        />,
      )

      expect(container.querySelector('[data-testid]')).toBeNull()
    },
  )
})

describe('CubeCheckbox data-key', () => {
  it('puts data-key on the label next to its test ID', () => {
    render(<CubeCheckbox label="web-net" data-testid="net" data-key="n-1" />)

    expect(screen.getByTestId('net')).toHaveAttribute('data-key', 'n-1')
    expect(screen.getByRole('checkbox', { hidden: true })).not.toHaveAttribute(
      'data-key',
    )
  })
})

describe('CubeCheckbox data-key without a test ID', () => {
  it.each([undefined, ''])(
    'renders no data-key for a data-testid of %j',
    (testId) => {
      const { container } = render(
        <CubeCheckbox label="web-net" data-testid={testId} data-key="n-1" />,
      )

      expect(container.querySelector('[data-key]')).toBeNull()
    },
  )
})
