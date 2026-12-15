import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { MonochromeSearch } from '@icons'
import { CubeInput } from './CubeInput'

describe('CubeInput', () => {
  it('associates the label with the input for accessibility', () => {
    render(<CubeInput label="Email" />)

    expect(screen.getByLabelText('Email', { exact: false })).toBeInTheDocument()
  })

  it('renders a required marker when required', () => {
    render(<CubeInput label="Email" required />)

    expect(screen.getByText('*')).toBeInTheDocument()
  })

  it('lets the user type into the input', async () => {
    const user = userEvent.setup()
    render(<CubeInput label="Email" />)

    const input = screen.getByLabelText('Email')
    await user.type(input, 'hello@cube.dev')

    expect(input).toHaveValue('hello@cube.dev')
  })

  it('shows the error message and hides the help message when errored', () => {
    render(
      <CubeInput
        label="Email"
        helpMessage="We'll never share your email."
        errorMessage="Email is invalid"
      />,
    )

    expect(screen.getByText('Email is invalid')).toBeInTheDocument()
    expect(
      screen.queryByText("We'll never share your email."),
    ).not.toBeInTheDocument()
  })

  it('shows the help message when there is no error', () => {
    render(<CubeInput label="Email" helpMessage="We'll never share it." />)

    expect(screen.getByText("We'll never share it.")).toBeInTheDocument()
  })

  it('renders skeletons instead of the real input while loading', () => {
    render(<CubeInput label="Email" isLoading />)

    expect(screen.queryByLabelText('Email')).not.toBeInTheDocument()
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
  })

  it('keeps 4px between the label and the field, and 6px above the help message', () => {
    render(<CubeInput label="Email" helpMessage="We'll never share it." />)

    const labelRow = screen.getByText('Email').parentElement
    const field = screen.getByRole('textbox').parentElement
    expect(labelRow?.parentElement).toHaveClass('gap-1')
    expect(field?.parentElement).toHaveClass('gap-1.5')
    expect(field?.parentElement).toContainElement(
      screen.getByText("We'll never share it."),
    )
  })

  it('keeps 4px between the label and field skeletons while loading', () => {
    const { container } = render(
      <CubeInput label="Email" helpMessage="Help" isLoading />,
    )

    const [labelSkeleton, , footerSkeleton] =
      container.querySelectorAll('.cube-skeleton')
    expect(labelSkeleton?.parentElement).toHaveClass('gap-1')
    expect(footerSkeleton?.parentElement).toHaveClass('gap-1.5')
  })

  it('forwards the ref to the underlying input element', () => {
    const ref = createRef<HTMLInputElement>()
    render(<CubeInput label="Email" ref={ref} />)

    expect(ref.current).toBeInstanceOf(HTMLInputElement)
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <CubeInput label="Email" helpMessage="We'll never share your email." />,
    )

    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('CubeInput test IDs', () => {
  it('puts data-testid on the input itself, so a test can type into it', async () => {
    const user = userEvent.setup()
    render(<CubeInput label="Email" data-testid="email" />)

    const input = screen.getByTestId('email')
    expect(input).toBe(screen.getByLabelText('Email'))
    await user.type(input, 'hello@cube.dev')
    expect(input).toHaveValue('hello@cube.dev')
  })

  it('tags the help message', () => {
    render(
      <CubeInput
        label="Email"
        helpMessage="We'll never share it."
        data-testid="email"
      />,
    )

    expect(screen.getByTestId('email-help')).toHaveTextContent(
      "We'll never share it.",
    )
  })

  it('tags the error message instead of the help message when errored', () => {
    render(
      <CubeInput
        label="Email"
        helpMessage="We'll never share it."
        errorMessage="Email is invalid"
        data-testid="email"
      />,
    )

    expect(screen.getByTestId('email-error')).toHaveTextContent(
      'Email is invalid',
    )
    expect(screen.queryByTestId('email-help')).not.toBeInTheDocument()
  })

  it('renders no test IDs when none is set', () => {
    const { container } = render(
      <CubeInput label="Email" helpMessage="We'll never share it." />,
    )

    expect(container.querySelector('[data-testid]')).toBeNull()
  })
})

describe('CubeInput footer and empty test IDs', () => {
  it.each([true, ''])(
    'shows the help message for an errorMessage of %j, which is not an error',
    (errorMessage) => {
      render(
        <CubeInput
          label="Email"
          helpMessage="We'll never share it."
          errorMessage={errorMessage}
          data-testid="email"
        />,
      )

      expect(screen.getByTestId('email-help')).toHaveTextContent(
        "We'll never share it.",
      )
    },
  )

  it('renders no test IDs for an empty data-testid', () => {
    const { container } = render(
      <CubeInput label="Email" helpMessage="Hint" data-testid="" />,
    )

    expect(container.querySelector('[data-testid]')).toBeNull()
  })
})

describe('CubeInput accessibility semantics', () => {
  it('describes the input with its help message', () => {
    render(<CubeInput label="Email" helpMessage="We'll never share it." />)

    const input = screen.getByLabelText('Email')
    expect(input).toHaveAccessibleDescription("We'll never share it.")
    expect(input).toBeValid()
  })

  it('marks the input invalid and describes it with the error message', () => {
    render(
      <CubeInput
        label="Email"
        helpMessage="We'll never share it."
        errorMessage="Email is invalid"
      />,
    )

    const input = screen.getByLabelText('Email')
    expect(input).toBeInvalid()
    expect(input).toHaveAccessibleDescription('Email is invalid')
  })

  it('keeps a description the consumer passes', () => {
    render(
      <>
        <p id="email-hint">Use your work email.</p>
        <CubeInput
          label="Email"
          helpMessage="We'll never share it."
          aria-describedby="email-hint"
        />
      </>,
    )

    expect(screen.getByLabelText('Email')).toHaveAccessibleDescription(
      "Use your work email. We'll never share it.",
    )
  })

  it('hides the decorative error icon from assistive technology', () => {
    const { container } = render(
      <CubeInput label="Email" errorMessage="Email is invalid" />,
    )

    const icons = container.querySelectorAll('svg')
    expect(icons).toHaveLength(1)
    expect(icons[0]).toHaveAttribute('aria-hidden', 'true')
  })

  it('has no description without a message', () => {
    render(<CubeInput label="Email" />)

    expect(screen.getByLabelText('Email')).not.toHaveAttribute(
      'aria-describedby',
    )
  })
})

describe('CubeInput trailing button', () => {
  it('renders a named button with a hidden icon in the trailing slot', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <CubeInput
        label="Search"
        trailingButton={{
          icon: <MonochromeSearch />,
          label: 'Run Search',
          onClick,
          'data-testid': 'search-run',
        }}
      />,
    )

    const button = screen.getByRole('button', { name: 'Run Search' })
    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveAttribute('data-testid', 'search-run')
    expect(button.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    expect(button.querySelector('svg')).toHaveClass('icon-md')

    await user.click(button)
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('pads the input for the button as it does for an icon', () => {
    render(
      <CubeInput
        label="Search"
        trailingButton={{
          icon: <MonochromeSearch />,
          label: 'Run Search',
          onClick: () => {},
        }}
      />,
    )

    expect(screen.getByLabelText('Search')).toHaveClass('pr-8')
  })

  it('disables the button with the input', () => {
    render(
      <CubeInput
        label="Search"
        disabled
        trailingButton={{
          icon: <MonochromeSearch />,
          label: 'Run Search',
          onClick: () => {},
        }}
      />,
    )

    expect(screen.getByRole('button', { name: 'Run Search' })).toBeDisabled()
  })

  it('keeps a trailing icon decorative, not a button', () => {
    render(<CubeInput label="Search" trailingIcon={<MonochromeSearch />} />)

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
