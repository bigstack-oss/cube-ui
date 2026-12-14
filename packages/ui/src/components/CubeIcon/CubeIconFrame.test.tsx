import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { MonochromeHome01 } from '@icons'
import { CubeIconFrame } from './CubeIconFrame'
import { cubeIconSizes, type CubeIconSize } from './cubeIconTypes'

const renderFrame = (
  props: Partial<Parameters<typeof CubeIconFrame>[0]> = {},
) =>
  render(
    <CubeIconFrame {...props}>
      <MonochromeHome01 data-testid="icon" />
    </CubeIconFrame>,
  )

describe('CubeIconFrame', () => {
  it('renders its icon inside a centered container', () => {
    const { container } = renderFrame()

    expect(container.firstChild).toHaveClass(
      'inline-flex',
      'items-center',
      'justify-center',
    )
    expect(container.firstChild).toContainElement(screen.getByTestId('icon'))
  })

  it('uses the md size by default', () => {
    const { container } = renderFrame()

    expect(container.firstChild).toHaveClass('icon-frame-md')
    expect(screen.getByTestId('icon')).toHaveClass('icon-md')
  })

  it.each(cubeIconSizes)(
    'sizes the frame and the icon for size %s',
    (size: CubeIconSize) => {
      const { container } = renderFrame({ size })

      expect(container.firstChild).toHaveClass(`icon-frame-${size}`)
      expect(screen.getByTestId('icon')).toHaveClass(`icon-${size}`)
    },
  )

  it('merges a className onto the frame', () => {
    const { container } = renderFrame({ className: 'text-functional-text' })

    expect(container.firstChild).toHaveClass(
      'text-functional-text',
      'icon-frame-md',
    )
  })

  it("keeps the icon's own className and adds the size class", () => {
    render(
      <CubeIconFrame size="sm">
        <MonochromeHome01 data-testid="icon" className="text-status-negative" />
      </CubeIconFrame>,
    )

    expect(screen.getByTestId('icon')).toHaveClass(
      'text-status-negative',
      'icon-sm',
    )
  })

  it('calls onClick when the frame is clicked', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    const { container } = renderFrame({ onClick })

    await user.click(container.firstChild as HTMLElement)

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('has no accessibility violations', async () => {
    const { container } = renderFrame()

    expect(await axe(container)).toHaveNoViolations()
  })
})
