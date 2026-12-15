import { createRef, useState, type ChangeEvent } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { CubeTextarea, type CubeTextareaProps } from './CubeTextarea'

// jsdom has no ResizeObserver; `useVisibleRowsCount` needs one to observe
// the textarea. A no-op stub is enough since these tests don't assert on
// the line-clamp behavior it drives.
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
vi.stubGlobal('ResizeObserver', ResizeObserverStub)

// `CubeTextarea` is fully controlled: it has no internal `value` state, so
// `defaultValue` alone won't populate the character counter. Mirrors how
// the old repo's story wrapper drove it.
const ControlledTextarea = (
  props: Omit<CubeTextareaProps, 'value' | 'onChange'> & {
    defaultValue?: string
  },
) => {
  const { defaultValue, ...restProps } = props
  const [value, setValue] = useState(defaultValue)

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setValue(event.target.value)
  }

  return <CubeTextarea {...restProps} value={value} onChange={handleChange} />
}

describe('CubeTextarea', () => {
  it('associates the label with the textarea when an id is provided', () => {
    render(<CubeTextarea id="bio" label="Bio" maxLength={100} />)

    expect(screen.getByLabelText('Bio', { exact: false })).toBeInTheDocument()
  })

  it('shows the character count against maxLength', () => {
    render(
      <ControlledTextarea
        id="bio"
        label="Bio"
        maxLength={100}
        defaultValue="Hello"
      />,
    )

    expect(screen.getByText('5/100')).toBeInTheDocument()
  })

  it('lets the user type up to maxLength and no further', async () => {
    const user = userEvent.setup()
    render(<ControlledTextarea id="bio" label="Bio" maxLength={5} />)

    const textarea = screen.getByLabelText('Bio')
    await user.type(textarea, 'Hello World')

    expect(textarea).toHaveValue('Hello')
    expect(screen.getByText('5/5')).toBeInTheDocument()
  })

  it('disables the underlying textarea when disabled', () => {
    render(<CubeTextarea id="bio" label="Bio" maxLength={100} disabled />)

    expect(screen.getByLabelText('Bio', { exact: false })).toBeDisabled()
  })

  it('shows the error message when provided', () => {
    render(
      <CubeTextarea
        id="bio"
        label="Bio"
        maxLength={100}
        errorMessage="Bio is required"
      />,
    )

    expect(screen.getByText('Bio is required')).toBeInTheDocument()
  })

  it('renders its skeleton instead of the real textarea while loading', () => {
    render(<CubeTextarea id="bio" label="Bio" maxLength={100} isLoading />)

    expect(screen.queryByLabelText('Bio')).not.toBeInTheDocument()
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
  })

  it('keeps 4px between the label and the textarea, and 6px above the error', () => {
    render(
      <CubeTextarea
        id="bio"
        label="Bio"
        maxLength={100}
        errorMessage="Bio is required"
      />,
    )

    const labelRow = screen.getByText('Bio').parentElement
    const field = screen.getByRole('textbox')
    expect(labelRow?.parentElement).toHaveClass('gap-1')
    expect(field.parentElement).toHaveClass('gap-1.5')
    expect(field.parentElement).toContainElement(
      screen.getByText('Bio is required'),
    )
  })

  it('keeps 4px between the label and textarea skeletons while loading', () => {
    const { container } = render(
      <CubeTextarea id="bio" label="Bio" maxLength={100} isLoading />,
    )

    expect(
      container.querySelector('.cube-skeleton')?.parentElement,
    ).toHaveClass('gap-1')
  })

  it('forwards the ref to the underlying textarea element', () => {
    const ref = createRef<HTMLTextAreaElement>()
    render(<CubeTextarea id="bio" label="Bio" maxLength={100} ref={ref} />)

    expect(ref.current).toBeInstanceOf(HTMLTextAreaElement)
  })

  it('has no accessibility violations when an id is provided', async () => {
    const { container } = render(
      <CubeTextarea id="bio" label="Bio" maxLength={100} />,
    )

    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('CubeTextarea test IDs', () => {
  it('puts data-testid on the textarea, so a test can type into it', () => {
    render(<CubeTextarea label="Notes" maxLength={100} data-testid="notes" />)

    // Not found by its label: the label is not linked to the textarea unless
    // the consumer passes an id (pre-existing, tracked in cubecos#2456).
    expect(screen.getByTestId('notes')).toBe(screen.getByRole('textbox'))
  })

  it('tags the error message', () => {
    render(
      <CubeTextarea
        label="Notes"
        maxLength={100}
        errorMessage="Too short"
        data-testid="notes"
      />,
    )

    expect(screen.getByTestId('notes-error')).toHaveTextContent('Too short')
  })

  it.each([undefined, ''])(
    'renders no test IDs for a data-testid of %j',
    (testId) => {
      const { container } = render(
        <CubeTextarea
          label="Notes"
          maxLength={100}
          errorMessage="Too short"
          data-testid={testId}
        />,
      )

      expect(container.querySelector('[data-testid]')).toBeNull()
    },
  )
})

describe('CubeTextarea accessibility semantics', () => {
  it('is named by its label without a consumer id', () => {
    render(<CubeTextarea label="Bio" maxLength={100} />)

    expect(screen.getByRole('textbox', { name: 'Bio' })).toBeInTheDocument()
  })

  it('keeps the id the consumer passes', () => {
    render(<CubeTextarea id="bio" label="Bio" maxLength={100} />)

    expect(screen.getByRole('textbox', { name: 'Bio' })).toHaveAttribute(
      'id',
      'bio',
    )
  })

  it('is valid and described by its character count without an error', () => {
    render(<ControlledTextarea label="Bio" maxLength={100} defaultValue="Hi" />)

    const textarea = screen.getByRole('textbox', { name: 'Bio' })
    expect(textarea).toBeValid()
    expect(textarea).toHaveAccessibleDescription('2/100')
  })

  it('marks the textarea invalid and describes it with the error, then the count', () => {
    render(
      <CubeTextarea
        label="Bio"
        maxLength={100}
        errorMessage="Bio is required"
      />,
    )

    const textarea = screen.getByRole('textbox', { name: 'Bio' })
    expect(textarea).toBeInvalid()
    expect(textarea).toHaveAccessibleDescription('Bio is required 0/100')
  })

  it('keeps a description the consumer passes', () => {
    render(
      <>
        <p id="bio-hint">Tell us about yourself.</p>
        <CubeTextarea label="Bio" maxLength={100} aria-describedby="bio-hint" />
      </>,
    )

    expect(
      screen.getByRole('textbox', { name: 'Bio' }),
    ).toHaveAccessibleDescription('Tell us about yourself. 0/100')
  })

  it('has no accessibility violations without an id, with an error', async () => {
    const { container } = render(
      <CubeTextarea
        label="Bio"
        maxLength={100}
        errorMessage="Bio is required"
      />,
    )

    expect(await axe(container)).toHaveNoViolations()
  })
})
