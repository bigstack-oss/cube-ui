import { render } from '@testing-library/react'
import { CubeLoadingSpinner } from './CubeLoadingSpinner'
import {
  cubeLoadingSpinnerVariants,
  type CubeLoadingSpinnerVariant,
} from './cubeLoadingSpinnerTypes'

describe('CubeLoadingSpinner', () => {
  it.each(cubeLoadingSpinnerVariants)(
    'renders the %s variant',
    (variant: CubeLoadingSpinnerVariant) => {
      const { container } = render(<CubeLoadingSpinner variant={variant} />)

      expect(container.querySelector('svg')).toBeInTheDocument()
    },
  )

  it('forwards the className to the wrapping container', () => {
    const { container } = render(
      // Deliberately not a real Tailwind class - just verifying passthrough.
      // eslint-disable-next-line tailwindcss/no-custom-classname
      <CubeLoadingSpinner variant="dot45" className="custom-class" />,
    )

    expect(container.firstChild).toHaveClass('custom-class')
  })
})

describe('CubeLoadingSpinner test IDs', () => {
  it.each(['dot45', 'dot120', 'cube'] as const)(
    'tags the %s spinner, so a test can wait for it to go away',
    (variant) => {
      const { container } = render(
        <CubeLoadingSpinner variant={variant} data-testid="loading" />,
      )

      expect(
        container.querySelectorAll('[data-testid="loading"]'),
      ).toHaveLength(1)
    },
  )

  it.each([undefined, ''])(
    'renders no test IDs for a data-testid of %j',
    (testId) => {
      const { container } = render(
        <CubeLoadingSpinner variant="dot45" data-testid={testId} />,
      )

      expect(container.querySelector('[data-testid]')).toBeNull()
    },
  )
})
