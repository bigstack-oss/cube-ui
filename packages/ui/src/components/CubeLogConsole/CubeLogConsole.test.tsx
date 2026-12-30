import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { CubeUiLocaleProvider } from '@i18n/CubeUiLocaleProvider'
import i18n from '@i18n/i18n'
import { CubeLogConsole } from './CubeLogConsole'

const log = `> Checking water pressure... OK
Exit Code: 0`

describe('CubeLogConsole', () => {
  it('renders the log as preformatted text below the header', () => {
    const { container } = render(<CubeLogConsole>{log}</CubeLogConsole>)

    const logBox = (container.firstChild as HTMLElement).lastElementChild
    expect(logBox).toHaveTextContent('> Checking water pressure... OK')
    expect(logBox?.textContent).toBe(log)
    expect(logBox).toHaveClass('whitespace-pre', 'bg-dark-700')
  })

  it('shows only the Copy button when there is no title', () => {
    render(<CubeLogConsole>{log}</CubeLogConsole>)

    expect(screen.getByRole('button', { name: 'Copy' })).toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it('shows a plain title', () => {
    render(
      <CubeLogConsole title={{ label: 'Test Result' }}>{log}</CubeLogConsole>,
    )

    expect(screen.getByText('Test Result')).toHaveClass(
      'primary-body2',
      'text-primary',
    )
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it('shows a title link that opens in a new tab', () => {
    render(
      <CubeLogConsole title={{ label: 'Details log', href: '/logs/1' }}>
        {log}
      </CubeLogConsole>,
    )

    const link = screen.getByRole('link', { name: 'Details log' })
    expect(link).toHaveAttribute('href', '/logs/1')
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('copies the log to the clipboard', async () => {
    const user = userEvent.setup()
    render(<CubeLogConsole>{log}</CubeLogConsole>)

    await user.click(screen.getByRole('button', { name: 'Copy' }))

    expect(await navigator.clipboard.readText()).toBe(log)
  })

  it('explains the button on hover and confirms the copy on click', async () => {
    const user = userEvent.setup()
    render(<CubeLogConsole>{log}</CubeLogConsole>)

    const button = screen.getByRole('button', { name: 'Copy' })
    await user.hover(button)
    expect(screen.getAllByText('Click to copy details').length).toBeGreaterThan(
      0,
    )

    await user.click(button)
    expect(screen.getAllByText('Copied!').length).toBeGreaterThan(0)
  })

  it('uses a custom hover tooltip', async () => {
    const user = userEvent.setup()
    render(
      <CubeLogConsole copyTooltip="Copy the script output">
        {log}
      </CubeLogConsole>,
    )

    await user.hover(screen.getByRole('button', { name: 'Copy' }))
    expect(
      screen.getAllByText('Copy the script output').length,
    ).toBeGreaterThan(0)
  })

  describe('with an icon-only copy button', () => {
    // The language is shared; switch it back even when a test fails.
    afterEach(() => act(() => i18n.changeLanguage('en-US')))

    it('shows an icon named by the default tooltip text, and no Copy text', () => {
      render(<CubeLogConsole copyVariant="icon">{log}</CubeLogConsole>)

      const button = screen.getByRole('button', {
        name: 'Click to copy details',
      })
      expect(button.querySelector('svg')).toBeInTheDocument()
      expect(button).not.toHaveTextContent('Copy')
      expect(
        screen.queryByRole('button', { name: 'Copy' }),
      ).not.toBeInTheDocument()
    })

    it('is named by a custom copyTooltip', () => {
      render(
        <CubeLogConsole copyVariant="icon" copyTooltip="Copy the output">
          {log}
        </CubeLogConsole>,
      )

      expect(
        screen.getByRole('button', { name: 'Copy the output' }),
      ).toBeInTheDocument()
    })

    it.each([undefined, ''])(
      'falls back to the default name for a copyTooltip of %j',
      (copyTooltip) => {
        render(
          <CubeLogConsole copyVariant="icon" copyTooltip={copyTooltip}>
            {log}
          </CubeLogConsole>,
        )

        expect(
          screen.getByRole('button', { name: 'Click to copy details' }),
        ).toBeInTheDocument()
      },
    )

    it('copies the log, and confirms it, as the text button does', async () => {
      const user = userEvent.setup()
      render(<CubeLogConsole copyVariant="icon">{log}</CubeLogConsole>)

      await user.click(
        screen.getByRole('button', { name: 'Click to copy details' }),
      )

      expect(await navigator.clipboard.readText()).toBe(log)
      expect(screen.getAllByText('Copied!').length).toBeGreaterThan(0)
    })

    it('is translated', async () => {
      render(
        <CubeUiLocaleProvider locale="zh-TW">
          <CubeLogConsole copyVariant="icon">{log}</CubeLogConsole>
        </CubeUiLocaleProvider>,
      )

      expect(
        await screen.findByRole('button', { name: '點擊複製詳細資訊' }),
      ).toBeInTheDocument()
    })

    it('has no axe violations', async () => {
      const { container } = render(
        <CubeLogConsole copyVariant="icon">{log}</CubeLogConsole>,
      )

      expect(await axe(container)).toHaveNoViolations()
    })
  })

  it('keeps the text Copy button by default', () => {
    render(<CubeLogConsole>{log}</CubeLogConsole>)

    expect(screen.getByRole('button', { name: 'Copy' })).toHaveTextContent(
      'Copy',
    )
  })

  it('merges className and logWrapperClassName', () => {
    const { container } = render(
      <CubeLogConsole className="mt-4" logWrapperClassName="max-h-40">
        {log}
      </CubeLogConsole>,
    )

    const outer = container.firstChild as HTMLElement
    expect(outer).toHaveClass('flex', 'flex-col', 'mt-4')
    expect(outer.lastElementChild).toHaveClass('max-h-40', 'bg-dark-700')
  })

  it('translates the button', async () => {
    render(
      <CubeUiLocaleProvider locale="zh-TW">
        <CubeLogConsole>{log}</CubeLogConsole>
      </CubeUiLocaleProvider>,
    )

    expect(
      await screen.findByRole('button', { name: '複製' }),
    ).toBeInTheDocument()

    // The provider switches the shared i18n instance; switch it back.
    await act(() => i18n.changeLanguage('en-US'))
  })

  it('has no axe violations', async () => {
    const { container } = render(
      <CubeLogConsole title={{ label: 'Details log', href: '/logs/1' }}>
        {log}
      </CubeLogConsole>,
    )

    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('CubeLogConsole test IDs', () => {
  it('tags the console, its title, the copy button and the log', async () => {
    const user = userEvent.setup()
    render(
      <CubeLogConsole title={{ label: 'Install log' }} data-testid="log">
        {'step 1 ok\nstep 2 ok'}
      </CubeLogConsole>,
    )

    expect(screen.getByTestId('log')).toBeInTheDocument()
    expect(screen.getByTestId('log-title')).toHaveTextContent('Install log')
    expect(screen.getByTestId('log-log')).toHaveTextContent('step 2 ok')
    await user.click(screen.getByTestId('log-copy'))
    expect(await navigator.clipboard.readText()).toBe('step 1 ok\nstep 2 ok')
  })

  it('tags a title that is a link', () => {
    render(
      <CubeLogConsole
        title={{ label: 'Install log', href: '/logs/1' }}
        data-testid="log"
      >
        ok
      </CubeLogConsole>,
    )

    expect(screen.getByTestId('log-title')).toBe(
      screen.getByRole('link', { name: 'Install log' }),
    )
  })

  it('tags the icon copy button the same way', async () => {
    const user = userEvent.setup()
    render(
      <CubeLogConsole copyVariant="icon" data-testid="log">
        ok
      </CubeLogConsole>,
    )

    await user.click(screen.getByTestId('log-copy'))
    expect(await navigator.clipboard.readText()).toBe('ok')
  })

  it.each([undefined, ''])(
    'renders no test IDs for a data-testid of %j',
    (testId) => {
      const { container } = render(
        <CubeLogConsole
          title={{ label: 'Install log', href: '/logs/1' }}
          data-testid={testId}
        >
          ok
        </CubeLogConsole>,
      )

      expect(container.querySelector('[data-testid]')).toBeNull()
    },
  )
})
