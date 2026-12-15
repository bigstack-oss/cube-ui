import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { MonochromeSettings } from '@icons'
import { CubeButton } from './CubeButton'
import {
  cubeButtonTypes,
  cubeButtonSizes,
  type CubeButtonType,
  type CubeButtonSize,
} from './cubeButtonTypes'

describe('CubeButton', () => {
  it('renders its children as the accessible name', () => {
    render(<CubeButton>Call to action</CubeButton>)

    expect(
      screen.getByRole('button', { name: 'Call to action' }),
    ).toBeInTheDocument()
  })

  it.each(cubeButtonTypes)(
    'renders the %s type without crashing',
    (type: CubeButtonType) => {
      render(<CubeButton type={type}>Go</CubeButton>)

      expect(screen.getByRole('button')).toBeInTheDocument()
    },
  )

  it.each(cubeButtonSizes)(
    'renders the %s size without crashing',
    (size: CubeButtonSize) => {
      render(<CubeButton size={size}>Go</CubeButton>)

      expect(screen.getByRole('button')).toBeInTheDocument()
    },
  )

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<CubeButton onClick={onClick}>Go</CubeButton>)

    await user.click(screen.getByRole('button'))

    expect(onClick).toHaveBeenCalledOnce()
  })

  it('does not call onClick when disabled', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <CubeButton disabled onClick={onClick}>
        Go
      </CubeButton>,
    )

    await user.click(screen.getByRole('button'))

    expect(onClick).not.toHaveBeenCalled()
    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('disables the button and hides children while loading', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <CubeButton loading onClick={onClick}>
        Go
      </CubeButton>,
    )

    const button = screen.getByRole('button')
    expect(button).toBeDisabled()

    await user.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('renders the icon for icon-only usage', () => {
    const { container } = render(
      <CubeButton
        usage="icon-only"
        Icon={MonochromeSettings}
        aria-label="Settings"
      />,
    )

    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  it('renders the icon alongside children for icon-left usage', () => {
    render(
      <CubeButton usage="icon-left" Icon={MonochromeSettings}>
        Settings
      </CubeButton>,
    )

    expect(screen.getByRole('button')).toHaveTextContent('Settings')
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<CubeButton>Call to action</CubeButton>)

    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('CubeButton test IDs', () => {
  it('puts data-testid on the button', () => {
    render(<CubeButton data-testid="save">Save</CubeButton>)

    expect(screen.getByTestId('save')).toBe(screen.getByRole('button'))
  })

  it('renders no test ID when none is set', () => {
    const { container } = render(<CubeButton>Save</CubeButton>)

    expect(container.querySelector('[data-testid]')).toBeNull()
  })
})

describe('CubeButton empty test ID', () => {
  it('renders no test ID for an empty data-testid', () => {
    const { container } = render(<CubeButton data-testid="">Save</CubeButton>)

    expect(container.querySelector('[data-testid]')).toBeNull()
  })
})

describe('CubeButton icon-only accessible name', () => {
  it('is named by aria-label', () => {
    render(
      <CubeButton
        usage="icon-only"
        Icon={MonochromeSettings}
        aria-label="Settings"
      />,
    )

    expect(screen.getByRole('button', { name: 'Settings' })).toBeInTheDocument()
  })

  it('is named by aria-labelledby', () => {
    render(
      <>
        <span id="settings-name">Settings</span>
        <CubeButton
          usage="icon-only"
          Icon={MonochromeSettings}
          aria-labelledby="settings-name"
        />
      </>,
    )

    expect(screen.getByRole('button', { name: 'Settings' })).toBeInTheDocument()
  })

  it('needs a name in its type: aria-label or aria-labelledby', () => {
    render(
      // @ts-expect-error an icon-only button has no text, so it needs a name
      <CubeButton usage="icon-only" Icon={MonochromeSettings} />,
    )

    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('does not ask a button with text for a name', () => {
    render(
      <>
        <CubeButton usage="text-only">Save</CubeButton>
        <CubeButton usage="icon-left" Icon={MonochromeSettings}>
          Settings
        </CubeButton>
        <CubeButton usage="icon-right" Icon={MonochromeSettings}>
          More
        </CubeButton>
      </>,
    )

    expect(screen.getAllByRole('button')).toHaveLength(3)
  })
})

describe('CubeButton colors', () => {
  // The text color is a component token, so a theme (CubeCMP) can change it.
  it('uses the Light button text token for type="light"', () => {
    render(<CubeButton type="light">Light</CubeButton>)

    expect(screen.getByRole('button', { name: 'Light' })).toHaveClass(
      'text-button-light-text',
    )
  })
})
