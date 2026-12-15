import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { MonochromeTag } from '@icons'
import { CubeTag } from './CubeTag'
import type { CubeTagColor } from './cubeTagTypes'

describe('CubeTag', () => {
  it('renders its children', () => {
    render(<CubeTag variant="filled">Text only</CubeTag>)

    expect(screen.getByText('Text only')).toBeInTheDocument()
  })

  it('renders the icon when Icon is provided', () => {
    const { container } = render(
      <CubeTag variant="filled" Icon={MonochromeTag}>
        With icon
      </CubeTag>,
    )

    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  it('calls onClose when the close button is clicked', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    const { container } = render(
      <CubeTag variant="filled" showCloseButton onClose={onClose}>
        Closable
      </CubeTag>,
    )

    await user.click(container.querySelector('svg') as SVGSVGElement)

    expect(onClose).toHaveBeenCalledOnce()
  })

  it('does not call onClose when disabled', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    const { container } = render(
      <CubeTag variant="filled" showCloseButton onClose={onClose} disabled>
        Closable
      </CubeTag>,
    )

    await user.click(container.querySelector('svg') as SVGSVGElement)

    expect(onClose).not.toHaveBeenCalled()
  })

  it('renders its skeleton instead of the real tag while loading', () => {
    render(
      <CubeTag variant="filled" isLoading>
        Text only
      </CubeTag>,
    )

    expect(screen.queryByText('Text only')).not.toBeInTheDocument()
  })

  it('uses color-1 when no color is given', () => {
    render(<CubeTag variant="filled">Tag</CubeTag>)

    expect(screen.getByText('Tag')).toHaveClass('bg-functional-border-divider')
  })

  it.each([
    ['color-1', 'bg-functional-border-divider'],
    ['color-2', 'bg-primary-200'],
    ['color-3', 'bg-blue-200'],
    ['color-4', 'bg-secondary-200'],
    ['color-5', 'bg-dark-500'],
  ] as const)('styles the filled %s tag', (color, bgClass) => {
    render(
      <CubeTag color={color} variant="filled">
        Tag
      </CubeTag>,
    )

    expect(screen.getByText('Tag')).toHaveClass(bgClass)
  })

  it('accepts only numbered colors', () => {
    // Checked by `tsc`: the semantic names are gone.
    // @ts-expect-error - renamed to color-2
    const primaryBlue: CubeTagColor = 'primary-blue'
    // @ts-expect-error - renamed to color-4
    const cyan: CubeTagColor = 'cyan'

    expect([primaryBlue, cyan]).toHaveLength(2)
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<CubeTag variant="filled">Text only</CubeTag>)

    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('CubeTag test IDs', () => {
  it('tags the tag, its key and its close icon', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(
      <CubeTag
        variant="filled"
        showCloseButton
        onClose={onClose}
        data-testid="volume-tag"
        data-key="env:prod"
      >
        env:prod
      </CubeTag>,
    )

    expect(screen.getByTestId('volume-tag')).toHaveAttribute(
      'data-key',
      'env:prod',
    )
    await user.click(screen.getByTestId('volume-tag-close'))
    expect(onClose).toHaveBeenCalledOnce()
  })

  it.each([undefined, ''])(
    'renders no test IDs for a data-testid of %j',
    (testId) => {
      const { container } = render(
        <CubeTag variant="filled" showCloseButton data-testid={testId}>
          env:prod
        </CubeTag>,
      )

      expect(container.querySelector('[data-testid]')).toBeNull()
    },
  )
})

describe('CubeTag data-key without a test ID', () => {
  it.each([undefined, ''])(
    'renders no data-key for a data-testid of %j',
    (testId) => {
      const { container } = render(
        <CubeTag variant="filled" data-testid={testId} data-key="env:prod">
          env:prod
        </CubeTag>,
      )

      expect(container.querySelector('[data-key]')).toBeNull()
    },
  )
})

describe('CubeTag keyboard', () => {
  it('has a close button named after the tag, used with Enter and Space', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(
      <CubeTag variant="filled" showCloseButton onClose={onClose}>
        Closable
      </CubeTag>,
    )

    const button = screen.getByRole('button', { name: 'Remove Closable' })
    button.focus()
    await user.keyboard('{Enter}')
    await user.keyboard(' ')

    expect(onClose).toHaveBeenCalledTimes(2)
  })

  it('names the close button "Remove Tag" when the tag has no text', () => {
    render(<CubeTag variant="filled" showCloseButton onClose={vi.fn()} />)

    expect(
      screen.getByRole('button', { name: 'Remove Tag' }),
    ).toBeInTheDocument()
  })

  it('disables the close button when the tag is disabled', () => {
    render(
      <CubeTag variant="filled" showCloseButton onClose={vi.fn()} disabled>
        Closable
      </CubeTag>,
    )

    expect(
      screen.getByRole('button', { name: 'Remove Closable' }),
    ).toBeDisabled()
  })
})
