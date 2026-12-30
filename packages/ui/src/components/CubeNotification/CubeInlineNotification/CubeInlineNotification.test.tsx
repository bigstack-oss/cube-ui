import type { PropsWithChildren } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { CubeLogConsole } from '../../CubeLogConsole/CubeLogConsole'
import { CubeInlineNotification } from './CubeInlineNotification'

const link = { text: 'Go to the page', href: '/page' }

const LinkContainer = (props: PropsWithChildren) => (
  <span data-testid="link-container">{props.children}</span>
)

describe('CubeInlineNotification', () => {
  it('renders the title and content', () => {
    render(
      <CubeInlineNotification title="Notification title">
        Content text goes here.
      </CubeInlineNotification>,
    )

    expect(screen.getByText('Notification title')).toBeInTheDocument()
    expect(screen.getByText('Content text goes here.')).toBeInTheDocument()
  })

  it.each([
    ['neutral', 'border-notification-neutral-border', 0],
    ['positive', 'border-status-positive', 1],
    ['warning', 'border-status-warning', 1],
    ['error', 'border-status-negative', 1],
  ] as const)(
    'styles the %s type and shows its icon (neutral has none)',
    (type, borderClass, iconCount) => {
      const { container } = render(
        <CubeInlineNotification type={type} isClosable={false}>
          Content
        </CubeInlineNotification>,
      )

      expect(container.firstChild).toHaveClass(borderClass, 'shadow-xs')
      expect(container.querySelectorAll('svg')).toHaveLength(iconCount)
    },
  )

  it('renders the link', () => {
    render(<CubeInlineNotification link={link}>Content</CubeInlineNotification>)

    expect(
      screen.getByRole('link', { name: 'Go to the page' }),
    ).toHaveAttribute('href', '/page')
  })

  it('wraps the link in its Container', () => {
    render(
      <CubeInlineNotification link={{ ...link, Container: <LinkContainer /> }}>
        Content
      </CubeInlineNotification>,
    )

    expect(screen.getByTestId('link-container')).toContainElement(
      screen.getByRole('link', { name: 'Go to the page' }),
    )
  })

  it('calls onClose and hides itself when the close icon is clicked', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    const { container } = render(
      <CubeInlineNotification onClose={onClose}>
        Content
      </CubeInlineNotification>,
    )

    await user.click(container.querySelectorAll('svg').item(0))

    expect(onClose).toHaveBeenCalledOnce()
    expect(container.firstChild).toHaveClass('hidden')
  })

  it('renders no close icon when isClosable is false', () => {
    const { container } = render(
      <CubeInlineNotification isClosable={false}>
        Content
      </CubeInlineNotification>,
    )

    expect(container.querySelector('svg')).not.toBeInTheDocument()
  })

  it('renders the skeleton instead of the content while loading', () => {
    const { container } = render(
      <CubeInlineNotification
        type="positive"
        title="Notification title"
        link={link}
        isLoading
        skeletonClassName="mt-4"
      >
        Content
      </CubeInlineNotification>,
    )

    expect(screen.queryByText('Notification title')).not.toBeInTheDocument()
    expect(container.firstChild).toHaveClass('mt-4')
    // icon, title, content, link, close
    expect(container.querySelectorAll('.cube-skeleton')).toHaveLength(5)
  })

  it('renders its skeleton via the compound API', () => {
    const { container } = render(<CubeInlineNotification.Skeleton />)

    // the close placeholder is always shown
    expect(container.querySelectorAll('.cube-skeleton')).toHaveLength(1)
  })

  it('merges className onto the container', () => {
    const { container } = render(
      <CubeInlineNotification className="mt-4">Content</CubeInlineNotification>,
    )

    expect(container.firstChild).toHaveClass('mt-4', 'rounded-[5px]')
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <CubeInlineNotification
        type="warning"
        title="Notification title"
        link={link}
      >
        Content text goes here.
      </CubeInlineNotification>,
    )

    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('CubeInlineNotification with a detail', () => {
  const log = 'step 1 ok\nError: failed'

  const draw = (props: { title?: string; children?: string } = {}) =>
    render(
      <CubeInlineNotification
        type="error"
        link={link}
        detail={<CubeLogConsole data-testid="log">{log}</CubeLogConsole>}
        data-testid="note"
        {...props}
      >
        {props.children ?? 'The switch failed.'}
      </CubeInlineNotification>,
    )

  it('puts the detail below the message, inside the notification', () => {
    draw({ title: 'The switch stopped' })

    const message = screen.getByText('The switch failed.')
    const detail = screen.getByTestId('note-detail')
    expect(
      message.compareDocumentPosition(detail) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
    expect(detail).toContainElement(screen.getByTestId('log'))
    expect(screen.getByTestId('note')).toContainElement(detail)
  })

  it('keeps the icon and the title in one column, and the message beside them', () => {
    const { container } = draw({ title: 'The switch stopped' })

    const body = (container.firstChild as HTMLElement).firstElementChild!
    expect(body).toHaveClass(
      'grid',
      'grid-cols-[fit-content(50%)_minmax(0,1fr)]',
    )
    const lead = body.firstElementChild!
    expect(lead).toContainElement(screen.getByTestId('note-title'))
    expect(lead.querySelector('svg')).toBeInTheDocument()
    expect(screen.getByText('The switch failed.')).toHaveClass(
      'col-start-2',
      'row-start-1',
    )
  })

  it('starts the detail at the left edge of the message, on the next row', () => {
    draw({ title: 'The switch stopped' })

    expect(screen.getByTestId('note-detail')).toHaveClass(
      'col-start-2',
      'row-start-2',
      'mt-3',
      'min-w-0',
    )
  })

  it('keeps the link and the close icon at the top right, outside the detail', () => {
    const { container } = draw({ title: 'The switch stopped' })

    const root = container.firstChild as HTMLElement
    const body = root.children[0] as HTMLElement
    const actions = root.children[1] as HTMLElement
    expect(body).toContainElement(screen.getByTestId('note-detail'))
    expect(actions).toHaveClass('self-start')
    expect(actions).toContainElement(
      screen.getByRole('link', { name: 'Go to the page' }),
    )
    expect(actions.querySelector('svg')).toBeInTheDocument()
    expect(screen.getByTestId('note-detail')).not.toContainElement(actions)
  })

  it('has one column when there is no icon and no title', () => {
    const { container } = render(
      <CubeInlineNotification detail={<p>The detail</p>} data-testid="note">
        The message
      </CubeInlineNotification>,
    )

    const body = (container.firstChild as HTMLElement).firstElementChild!
    expect(body).toHaveClass('grid-cols-[minmax(0,1fr)]')
    expect(screen.getByText('The message')).toHaveClass('col-start-1')
    expect(screen.getByTestId('note-detail')).toHaveClass(
      'col-start-1',
      'row-start-2',
    )
  })

  it('adds no gap above a detail that has nothing above it', () => {
    render(
      <CubeInlineNotification detail={<p>The detail</p>} data-testid="note" />,
    )

    expect(screen.getByTestId('note-detail')).not.toHaveClass('mt-3')
  })

  it('hides the detail with the rest when it is closed', async () => {
    const user = userEvent.setup()
    const { container } = draw({ title: 'The switch stopped' })

    await user.click(screen.getByTestId('note-close'))

    expect(container.firstChild).toHaveClass('hidden')
  })

  it('lets the log be copied from inside the notification', async () => {
    const user = userEvent.setup()
    draw({ title: 'The switch stopped' })

    await user.click(screen.getByRole('button', { name: 'Copy' }))

    expect(await navigator.clipboard.readText()).toBe(log)
  })

  it('leaves the layout as it was when there is no detail', () => {
    const { container } = render(
      <CubeInlineNotification type="error" title="Title">
        Content
      </CubeInlineNotification>,
    )

    const body = (container.firstChild as HTMLElement).firstElementChild!
    expect(body).toHaveClass('flex', 'flex-1', 'items-start', 'gap-2')
    expect(body).not.toHaveClass('grid')
    // The icon, the title and the content are direct children, as before.
    expect(Array.from(body.children).map((e) => e.tagName)).toEqual([
      'svg',
      'DIV',
    ])
    expect(body.lastChild).toHaveTextContent('Content')
    expect(screen.queryByTestId('note-detail')).not.toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = draw({ title: 'The switch stopped' })

    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('CubeInlineNotification test IDs', () => {
  it('tags the detail', () => {
    render(
      <CubeInlineNotification detail={<p>log</p>} data-testid="note">
        Content
      </CubeInlineNotification>,
    )

    expect(screen.getByTestId('note-detail')).toHaveTextContent('log')
  })

  it('tags the notification, its title and its close icon', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(
      <CubeInlineNotification
        type="warning"
        title="Quota"
        onClose={onClose}
        data-testid="quota-warning"
      >
        80% used
      </CubeInlineNotification>,
    )

    expect(screen.getByTestId('quota-warning')).toHaveTextContent('80% used')
    expect(screen.getByTestId('quota-warning-title')).toHaveTextContent('Quota')
    await user.click(screen.getByTestId('quota-warning-close'))
    expect(onClose).toHaveBeenCalledOnce()
  })

  it.each([undefined, ''])(
    'renders no test IDs for a data-testid of %j',
    (testId) => {
      const { container } = render(
        <CubeInlineNotification title="Quota" data-testid={testId}>
          80% used
        </CubeInlineNotification>,
      )

      expect(container.querySelector('[data-testid]')).toBeNull()
    },
  )
})

describe('CubeInlineNotification keyboard', () => {
  it('has a close button named "Close", used with Enter', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(
      <CubeInlineNotification onClose={onClose}>
        Content
      </CubeInlineNotification>,
    )

    screen.getByRole('button', { name: 'Close' }).focus()
    await user.keyboard('{Enter}')

    expect(onClose).toHaveBeenCalledOnce()
  })

  it('has a close button named "Close", used with Space', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(
      <CubeInlineNotification onClose={onClose}>
        Content
      </CubeInlineNotification>,
    )

    screen.getByRole('button', { name: 'Close' }).focus()
    await user.keyboard(' ')

    expect(onClose).toHaveBeenCalledOnce()
  })
})
