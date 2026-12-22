import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { CubeTabs } from './CubeTabs'

describe('CubeTabs', () => {
  it('renders its children as tab labels', () => {
    render(
      <CubeTabs>
        <CubeTabs.Tab isActive>Label 1</CubeTabs.Tab>
        <CubeTabs.Tab isActive={false}>Label 2</CubeTabs.Tab>
      </CubeTabs>,
    )

    expect(screen.getByText('Label 1')).toBeInTheDocument()
    expect(screen.getByText('Label 2')).toBeInTheDocument()
  })

  it('renders a decorative number when the number prop is set', () => {
    render(
      <CubeTabs>
        <CubeTabs.Tab isActive number={2}>
          Label 1
        </CubeTabs.Tab>
      </CubeTabs>,
    )

    expect(screen.getByText('2')).toBeInTheDocument()
  })

  it('spaces the number from the label and mutes it on a disabled tab', () => {
    render(
      <CubeTabs>
        <CubeTabs.Tab isActive number={2}>
          Label 1
        </CubeTabs.Tab>
        <CubeTabs.Tab isActive={false} disabled number={3}>
          Label 2
        </CubeTabs.Tab>
      </CubeTabs>,
    )

    expect(screen.getByText('2')).toHaveClass('ml-1', 'bg-secondary')
    expect(screen.getByText('3')).toHaveClass(
      'ml-1',
      'bg-secondary-150',
      'text-badge-disabled-text',
    )
    expect(screen.getByText('3')).not.toHaveClass('bg-secondary')
  })

  it('shows a number above 999 as 999+', () => {
    render(
      <CubeTabs>
        <CubeTabs.Tab isActive number={1000}>
          Label 1
        </CubeTabs.Tab>
        <CubeTabs.Tab isActive={false} number={999}>
          Label 2
        </CubeTabs.Tab>
      </CubeTabs>,
    )

    expect(screen.getByText('999+')).toBeInTheDocument()
    expect(screen.getByText('999')).toBeInTheDocument()
    expect(screen.queryByText('1000')).not.toBeInTheDocument()
  })

  it('renders as a link when href is given', () => {
    render(
      <CubeTabs>
        <CubeTabs.Tab isActive href="hello-world">
          Label 1
        </CubeTabs.Tab>
      </CubeTabs>,
    )

    expect(screen.getByRole('link', { name: 'Label 1' })).toHaveAttribute(
      'href',
      'hello-world',
    )
  })

  it('renders as a non-link element when disabled, even with an href', () => {
    render(
      <CubeTabs>
        <CubeTabs.Tab isActive href="hello-world" disabled>
          Label 1
        </CubeTabs.Tab>
      </CubeTabs>,
    )

    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <CubeTabs>
        <CubeTabs.Tab isActive={false} onClick={onClick}>
          Label 1
        </CubeTabs.Tab>
      </CubeTabs>,
    )

    await user.click(screen.getByText('Label 1'))

    expect(onClick).toHaveBeenCalledOnce()
  })

  it('does not call onClick when disabled', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <CubeTabs>
        <CubeTabs.Tab isActive={false} disabled onClick={onClick}>
          Label 1
        </CubeTabs.Tab>
      </CubeTabs>,
    )

    await user.click(screen.getByText('Label 1'))

    expect(onClick).not.toHaveBeenCalled()
  })

  it('renders its skeleton via the compound API', () => {
    const { container } = render(
      <CubeTabs>
        <CubeTabs.Skeleton />
      </CubeTabs>,
    )

    expect(screen.queryByText(/label/i)).not.toBeInTheDocument()
    expect(container.querySelector('div > div')).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <CubeTabs>
        <CubeTabs.Tab isActive number={2}>
          Label 1
        </CubeTabs.Tab>
        <CubeTabs.Tab isActive={false} dot href="hello-world">
          Label 2
        </CubeTabs.Tab>
        <CubeTabs.Tab isActive={false} disabled>
          Label 3
        </CubeTabs.Tab>
      </CubeTabs>,
    )

    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('CubeTabs test IDs', () => {
  it('tags the tab bar and each tab, keyed by its label unless it passes data-key', async () => {
    const user = userEvent.setup()
    const onVolumes = vi.fn()
    render(
      <CubeTabs data-testid="project-tabs">
        <CubeTabs.Tab isActive>Networks</CubeTabs.Tab>
        <CubeTabs.Tab isActive={false} data-key="volumes" onClick={onVolumes}>
          Volumes
        </CubeTabs.Tab>
      </CubeTabs>,
    )

    expect(screen.getByTestId('project-tabs')).toBeInTheDocument()
    const tabs = screen.getAllByTestId('project-tabs-tab')
    expect(tabs.map((t) => t.getAttribute('data-key'))).toEqual([
      'Networks',
      'volumes',
    ])
    const volumes = tabs[1]
    if (!volumes) throw new Error('volumes tab not found')
    await user.click(volumes)
    expect(onVolumes).toHaveBeenCalledOnce()
  })

  it.each([undefined, ''])(
    'renders no test IDs for a data-testid of %j',
    (testId) => {
      const { container } = render(
        <CubeTabs data-testid={testId}>
          <CubeTabs.Tab isActive>Networks</CubeTabs.Tab>
        </CubeTabs>,
      )

      expect(container.querySelector('[data-testid]')).toBeNull()
      expect(container.querySelector('[data-key]')).toBeNull()
    },
  )
})
