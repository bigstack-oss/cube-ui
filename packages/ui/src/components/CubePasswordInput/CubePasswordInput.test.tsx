import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import i18n from '@i18n/i18n'
import { CubePasswordInput } from './CubePasswordInput'

// Only the test-ID behavior is covered here so far; the component's other
// behavior has no tests yet.
describe('CubePasswordInput test IDs', () => {
  it('puts data-testid on the password input and tags its help message', () => {
    render(
      <CubePasswordInput
        label="Password"
        helpMessage="At least 12 characters."
        data-testid="login-password"
      />,
    )

    expect(screen.getByTestId('login-password')).toBe(
      screen.getByLabelText('Password'),
    )
    expect(screen.getByTestId('login-password')).toHaveAttribute(
      'type',
      'password',
    )
    expect(screen.getByTestId('login-password-help')).toHaveTextContent(
      'At least 12 characters.',
    )
  })
})

describe('CubePasswordInput show / hide test ID', () => {
  it('tags the show / hide toggle, which reveals the password', async () => {
    const user = userEvent.setup()
    render(<CubePasswordInput label="Password" data-testid="login-password" />)

    expect(screen.getByTestId('login-password')).toHaveAttribute(
      'type',
      'password',
    )
    await user.click(screen.getByTestId('login-password-toggle'))
    expect(screen.getByTestId('login-password')).toHaveAttribute('type', 'text')
  })

  it.each([undefined, ''])(
    'renders no test IDs for a data-testid of %j',
    (testId) => {
      const { container } = render(
        <CubePasswordInput label="Password" data-testid={testId} />,
      )

      expect(container.querySelector('[data-testid]')).toBeNull()
    },
  )
})

describe('CubePasswordInput label spacing', () => {
  it('keeps 4px between the label and the field, like CubeInput', () => {
    render(<CubePasswordInput label="Password" />)

    const labelRow = screen.getByText('Password').parentElement
    expect(labelRow?.parentElement).toHaveClass('gap-1')
  })
})

describe('CubePasswordInput show / hide button', () => {
  it('is a button named for what it does, with a hidden icon', () => {
    render(<CubePasswordInput label="Password" />)

    const toggle = screen.getByRole('button', { name: 'Show Password' })
    expect(toggle).toHaveAttribute('type', 'button')
    expect(toggle).not.toHaveAttribute('aria-pressed')
    expect(toggle.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  it('is reached by Tab after the input', async () => {
    const user = userEvent.setup()
    render(<CubePasswordInput label="Password" />)

    await user.tab()
    expect(screen.getByLabelText('Password')).toHaveFocus()
    await user.tab()
    expect(screen.getByRole('button', { name: 'Show Password' })).toHaveFocus()
  })

  it('toggles with Enter and Space, keeping focus and the value', async () => {
    const user = userEvent.setup()
    render(<CubePasswordInput label="Password" />)

    const input = screen.getByLabelText('Password')
    await user.type(input, 'hunter2')
    await user.tab()

    await user.keyboard('{Enter}')
    const hide = screen.getByRole('button', { name: 'Hide Password' })
    expect(input).toHaveAttribute('type', 'text')
    expect(hide).toHaveFocus()

    await user.keyboard(' ')
    expect(input).toHaveAttribute('type', 'password')
    expect(screen.getByRole('button', { name: 'Show Password' })).toHaveFocus()
    expect(input).toHaveValue('hunter2')
  })

  it('starts as "Hide Password" when the password is shown initially', () => {
    render(<CubePasswordInput label="Password" initialShowPassword />)

    expect(
      screen.getByRole('button', { name: 'Hide Password' }),
    ).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'text')
  })

  it('is disabled with the input', () => {
    render(<CubePasswordInput label="Password" disabled />)

    expect(screen.getByRole('button', { name: 'Show Password' })).toBeDisabled()
  })

  it('translates the name in zh-TW', async () => {
    await act(() => i18n.changeLanguage('zh-TW'))
    try {
      render(<CubePasswordInput label="Password" />)

      expect(
        screen.getByRole('button', { name: '顯示密碼' }),
      ).toBeInTheDocument()
    } finally {
      await act(() => i18n.changeLanguage('en-US'))
    }
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<CubePasswordInput label="Password" />)

    expect(await axe(container)).toHaveNoViolations()
  })
})
