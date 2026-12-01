import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import { CubeIconText } from './CubeIconText'
import { cubeIconTextTypes } from './cubeIconTextTypes'

describe('CubeIconText', () => {
  it('renders its text', () => {
    render(<CubeIconText type="primary">Tag</CubeIconText>)

    expect(screen.getByText('Tag')).toBeInTheDocument()
  })

  it.each(cubeIconTextTypes)('renders the %s type', (type) => {
    render(<CubeIconText type={type}>Tag</CubeIconText>)

    expect(screen.getByText('Tag')).toHaveClass('rounded', 'whitespace-nowrap')
  })

  it('applies the filled background for the primary type', () => {
    render(<CubeIconText type="primary">Tag</CubeIconText>)

    expect(screen.getByText('Tag')).toHaveClass(
      'bg-cosmos-primary',
      'text-scene-white',
    )
  })

  it('applies the outline styles for the primary-outline type', () => {
    render(<CubeIconText type="primary-outline">Tag</CubeIconText>)

    expect(screen.getByText('Tag')).toHaveClass(
      'border-cosmos-primary',
      'bg-scene-white',
      'text-cosmos-primary',
    )
  })

  it('merges className onto the element', () => {
    render(
      <CubeIconText type="primary" className="mt-4">
        Tag
      </CubeIconText>,
    )

    expect(screen.getByText('Tag')).toHaveClass('mt-4', 'rounded')
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <CubeIconText type="primary">Tag</CubeIconText>,
    )

    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('CubeIconText test IDs', () => {
  it('tags the text', () => {
    render(
      <CubeIconText type="primary" data-testid="role">
        Admin
      </CubeIconText>,
    )

    expect(screen.getByTestId('role')).toHaveTextContent('Admin')
  })

  it.each([undefined, ''])(
    'renders no test IDs for a data-testid of %j',
    (testId) => {
      const { container } = render(
        <CubeIconText type="primary" data-testid={testId}>
          Admin
        </CubeIconText>,
      )

      expect(container.querySelector('[data-testid]')).toBeNull()
      expect(container.querySelector('[data-key]')).toBeNull()
    },
  )
})
