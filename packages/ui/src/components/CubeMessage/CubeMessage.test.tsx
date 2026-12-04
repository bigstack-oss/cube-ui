import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import { CubeMessage } from './CubeMessage'

describe('CubeMessage', () => {
  it('renders the title and message content', () => {
    render(<CubeMessage title="%Variable%">Message content</CubeMessage>)

    expect(screen.getByText('%Variable%')).toBeInTheDocument()
    expect(screen.getByText('Message content')).toBeInTheDocument()
  })

  it('renders no header without label or time', () => {
    const { container } = render(
      <CubeMessage title="%Variable%">Message content</CubeMessage>,
    )

    expect(container.firstChild?.childNodes).toHaveLength(1)
  })

  it('renders the label in the header', () => {
    render(
      <CubeMessage label="Label" title="%Variable%">
        Message content
      </CubeMessage>,
    )

    expect(screen.getByText('Label')).toBeInTheDocument()
    expect(screen.queryByText(/^Time:/)).not.toBeInTheDocument()
  })

  it('renders the time in the header', () => {
    render(
      <CubeMessage time="2026/10/15 09:00:00" title="%Variable%">
        Message content
      </CubeMessage>,
    )

    expect(screen.getByText('Time: 2026/10/15 09:00:00')).toBeInTheDocument()
  })

  it('renders the tag with the message tag background and white icon text', () => {
    render(
      <CubeMessage title="%Variable%" tag="Tag">
        Message content
      </CubeMessage>,
    )

    const tag = screen.getByText('Tag')
    expect(tag).toHaveClass('bg-message-tag-bg', 'text-scene-white')
    expect(tag).not.toHaveClass('bg-primary')
  })

  it('renders no tag when tag is omitted', () => {
    const { container } = render(
      <CubeMessage title="%Variable%">Message content</CubeMessage>,
    )

    expect(container.querySelector('span')).not.toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <CubeMessage
        label="Label"
        time="2026/10/15 09:00:00"
        title="%Variable%"
        tag="Tag"
      >
        Message content
      </CubeMessage>,
    )

    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('CubeMessage test IDs', () => {
  it('tags the message and its parts', () => {
    render(
      <CubeMessage
        data-testid="notice"
        label="Deploy"
        time="10:30"
        tag="New"
        title="Done"
      >
        All good
      </CubeMessage>,
    )

    expect(screen.getByTestId('notice')).toBeInTheDocument()
    expect(screen.getByTestId('notice-label')).toHaveTextContent('Deploy')
    expect(screen.getByTestId('notice-time')).toHaveTextContent('10:30')
    expect(screen.getByTestId('notice-tag')).toHaveTextContent('New')
    expect(screen.getByTestId('notice-title')).toHaveTextContent('Done')
    expect(screen.getByTestId('notice-body')).toHaveTextContent('All good')
  })

  it.each([undefined, ''])(
    'renders no test IDs for a data-testid of %j',
    (testId) => {
      const { container } = render(
        <CubeMessage
          data-testid={testId}
          label="Deploy"
          time="10:30"
          tag="New"
          title="Done"
        >
          All good
        </CubeMessage>,
      )

      expect(container.querySelector('[data-testid]')).toBeNull()
      expect(container.querySelector('[data-key]')).toBeNull()
    },
  )
})
