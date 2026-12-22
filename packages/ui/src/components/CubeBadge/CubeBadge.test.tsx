import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import { CubeBadge } from './CubeBadge'

describe('CubeBadge', () => {
  it('shows the count', () => {
    render(<CubeBadge count={2} />)

    expect(screen.getByText('2')).toHaveClass(
      'bg-secondary',
      'text-badge-text',
      'h-4',
      'rounded-[10px]',
    )
  })

  it('shows 0 as it is, so the caller decides whether to hide it', () => {
    render(<CubeBadge count={0} />)

    expect(screen.getByText('0')).toBeInTheDocument()
  })

  it('shows a number above 999 as 999+', () => {
    render(
      <>
        <CubeBadge count={999} />
        <CubeBadge count={1000} />
      </>,
    )

    expect(screen.getByText('999')).toBeInTheDocument()
    expect(screen.getByText('999+')).toBeInTheDocument()
    expect(screen.queryByText('1000')).not.toBeInTheDocument()
  })

  it('cuts at `max`', () => {
    render(
      <>
        <CubeBadge count={99} max={99} />
        <CubeBadge count={100} max={99} />
      </>,
    )

    expect(screen.getByText('99')).toBeInTheDocument()
    expect(screen.getByText('99+')).toBeInTheDocument()
  })

  it('pads the pill by how many characters it holds', () => {
    render(
      <>
        <CubeBadge count={2} />
        <CubeBadge count={22} />
        <CubeBadge count={999} />
        <CubeBadge count={1000} />
      </>,
    )

    expect(screen.getByText('2')).toHaveClass('px-[2.5px]')
    expect(screen.getByText('22')).toHaveClass('px-[2.5px]')
    expect(screen.getByText('999')).toHaveClass('px-[3.5px]')
    expect(screen.getByText('999+')).toHaveClass('px-1')
  })

  it('is muted when disabled', () => {
    render(<CubeBadge count={2} disabled />)

    const badge = screen.getByText('2')
    expect(badge).toHaveClass('bg-secondary-150', 'text-badge-disabled-text')
    expect(badge).not.toHaveClass('bg-secondary', 'text-badge-text')
  })

  it('merges `className` and sets the test ID', () => {
    render(<CubeBadge count={2} className="ml-1" data-testid="inbox-badge" />)

    expect(screen.getByTestId('inbox-badge')).toHaveClass('ml-1', 'h-4')
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<CubeBadge count={2} />)

    expect(await axe(container)).toHaveNoViolations()
  })
})
