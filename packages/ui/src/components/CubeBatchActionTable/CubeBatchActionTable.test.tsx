import { render, renderHook, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { CubeUiLocaleProvider } from '@i18n/CubeUiLocaleProvider'
import { GetCubeBatchActionTable } from './CubeBatchActionTable'
import type { CubeBatchActionTableProps } from './cubeBatchActionTableTypes'
import { useHeaderCheckboxStatus } from './useHeaderCheckboxStatus'

type Template = {
  id: string
  name: string
}

const TemplateTable = GetCubeBatchActionTable<Template>()

const templates: Template[] = [
  { id: '1', name: 'Admin alert' },
  { id: '2', name: 'User alert' },
  { id: '3', name: 'Maintenance' },
]

// Flat overrides: the props union (`showHeaderCheckbox` true or false) can't be
// made `Partial` as one object.
type TableProps = Partial<
  Omit<
    CubeBatchActionTableProps<Template>,
    'showHeaderCheckbox' | 'onAllCheckChange'
  >
> & {
  showHeaderCheckbox?: boolean
  onAllCheckChange?: (checked: boolean) => void
}

const renderTable = (props: TableProps = {}) => {
  const onCheckChange = vi.fn()
  const onAllCheckChange = vi.fn()
  const result = render(
    <TemplateTable
      rows={templates}
      selectedRowIds={[]}
      onCheckChange={onCheckChange}
      showHeaderCheckbox
      onAllCheckChange={onAllCheckChange}
      {...(props as object)}
    >
      <TemplateTable.Column label="Template" property="name" />
    </TemplateTable>,
  )
  return { ...result, onCheckChange, onAllCheckChange }
}

// Data rows only, skipping the header row.
const getBodyRows = () => screen.getAllByRole('row').slice(1)

const getRowCheckboxes = () =>
  screen.getAllByRole('checkbox', { name: 'Select Row' })

describe('CubeBatchActionTable', () => {
  it('adds a checkbox column before the data columns', () => {
    renderTable()

    expect(
      screen.getAllByRole('columnheader').map((th) => th.textContent),
    ).toEqual(['', 'Template'])
    expect(
      screen.getByRole('checkbox', { name: 'Select All Rows' }),
    ).toBeInTheDocument()
    expect(getRowCheckboxes()).toHaveLength(3)
  })

  it('checks the selected rows and highlights them', () => {
    renderTable({ selectedRowIds: ['2'] })

    const [first, second] = getRowCheckboxes()
    expect(first).not.toBeChecked()
    expect(second).toBeChecked()
    expect(getBodyRows()[1]).toHaveClass('[&>td]:bg-table-row-selected')
    expect(getBodyRows()[0]).not.toHaveClass('[&>td]:bg-table-row-selected')
  })

  it('reports the next checked value of a row', async () => {
    const user = userEvent.setup()
    const { onCheckChange } = renderTable({ selectedRowIds: ['2'] })

    const [first, second] = getRowCheckboxes()
    await user.click(first!)
    expect(onCheckChange).toHaveBeenLastCalledWith('1', true)

    await user.click(second!)
    expect(onCheckChange).toHaveBeenLastCalledWith('2', false)
  })

  it('reports the header checkbox value', async () => {
    const user = userEvent.setup()
    const { onAllCheckChange, rerender } = renderTable()

    await user.click(screen.getByRole('checkbox', { name: 'Select All Rows' }))
    expect(onAllCheckChange).toHaveBeenLastCalledWith(true)

    rerender(
      <TemplateTable
        rows={templates}
        selectedRowIds={['1', '2', '3']}
        onCheckChange={() => {}}
        showHeaderCheckbox
        onAllCheckChange={onAllCheckChange}
      >
        <TemplateTable.Column label="Template" property="name" />
      </TemplateTable>,
    )
    const header = screen.getByRole('checkbox', { name: 'Select All Rows' })
    expect(header).toBeChecked()
    await user.click(header)
    expect(onAllCheckChange).toHaveBeenLastCalledWith(false)
  })

  it('shows no checkbox and dims disabled rows', () => {
    renderTable({ disabledRowIds: ['3'] })

    expect(getRowCheckboxes()).toHaveLength(2)
    expect(getBodyRows()[2]).toHaveClass(
      '[&>td]:bg-white',
      '[&>td]:text-functional-disable-text',
    )
  })

  it('hides the header checkbox', () => {
    renderTable({ showHeaderCheckbox: false, onAllCheckChange: undefined })

    expect(
      screen.queryByRole('checkbox', { name: 'Select All Rows' }),
    ).not.toBeInTheDocument()
    expect(getRowCheckboxes()).toHaveLength(3)
  })

  it('merges rowClassName with the selection classes', () => {
    renderTable({
      selectedRowIds: ['1'],
      rowClassName: (row) => (row.id === '1' ? 'font-bold' : undefined),
    })

    expect(getBodyRows()[0]).toHaveClass(
      'font-bold',
      '[&>td]:bg-table-row-selected',
    )
  })

  it('renders skeletons instead of checkboxes while loading', () => {
    const { container } = renderTable({ isLoading: true })

    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
    expect(
      container.querySelector('th .cube-skeleton.size-4'),
    ).toBeInTheDocument()
  })

  it('translates the checkbox labels', async () => {
    render(
      <CubeUiLocaleProvider locale="zh-TW">
        <TemplateTable
          rows={templates.slice(0, 1)}
          selectedRowIds={[]}
          onCheckChange={() => {}}
          showHeaderCheckbox
          onAllCheckChange={() => {}}
        >
          <TemplateTable.Column label="Template" property="name" />
        </TemplateTable>
      </CubeUiLocaleProvider>,
    )

    expect(
      await screen.findByRole('checkbox', { name: '全選' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('checkbox', { name: '選取此列' }),
    ).toBeInTheDocument()
  })

  it('has no axe violations', async () => {
    const { container } = renderTable({
      selectedRowIds: ['1'],
      disabledRowIds: ['3'],
    })

    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('useHeaderCheckboxStatus', () => {
  const rows = [{ id: '1' }, { id: '2' }, { id: '3', disabled: true }]

  it.each<[string, string[], boolean | null]>([
    ['nothing is selected', [], false],
    ['some enabled rows are selected', ['1'], null],
    ['every enabled row is selected', ['1', '2'], true],
  ])('is %s', (_, selected, expected) => {
    const { result } = renderHook(() =>
      useHeaderCheckboxStatus(rows, new Set(selected)),
    )

    expect(result.current).toBe(expected)
  })
})

describe('CubeBatchActionTable test IDs', () => {
  type Vol = { id: string; name: string }
  const VolTable = GetCubeBatchActionTable<Vol>()
  const vols: Vol[] = [
    { id: 'v-1', name: 'data-01' },
    { id: 'v-2', name: 'data-02' },
  ]

  const renderVols = (props: {
    testId?: string
    onCheckChange?: (rowId: string, checked: boolean) => void
  }) =>
    render(
      <VolTable
        rows={vols}
        selectedRowIds={[]}
        onCheckChange={props.onCheckChange ?? vi.fn()}
        showHeaderCheckbox
        onAllCheckChange={vi.fn()}
        getRowTestKey={(row) => row.name}
        data-testid={props.testId}
      >
        <VolTable.Column label="Name" property="name" />
      </VolTable>,
    )

  it('tags each row checkbox on its label, keyed like its row, and the select-all checkbox', async () => {
    const user = userEvent.setup()
    const onCheckChange = vi.fn()
    renderVols({ testId: 'vols', onCheckChange })

    expect(screen.getByTestId('vols-all').tagName).toBe('LABEL')
    const selects = screen.getAllByTestId('vols-select')
    expect(selects.map((s) => s.tagName)).toEqual(['LABEL', 'LABEL'])
    expect(selects.map((s) => s.getAttribute('data-key'))).toEqual([
      'data-01',
      'data-02',
    ])
    const second = document.querySelector(
      '[data-testid="vols-select"][data-key="data-02"]',
    )
    if (!second) throw new Error('data-02 checkbox not found')
    await user.click(second)
    expect(onCheckChange).toHaveBeenCalledWith('v-2', true)
  })

  it.each([undefined, ''])(
    'renders no test IDs for a data-testid of %j',
    (testId) => {
      const { container } = renderVols({ testId })

      expect(container.querySelector('[data-testid]')).toBeNull()
      expect(container.querySelector('[data-key]')).toBeNull()
    },
  )
})

describe('CubeBatchActionTable keyboard sort', () => {
  it('sorts with Enter and Space and reports aria-sort', async () => {
    const user = userEvent.setup()
    render(
      <TemplateTable
        rows={templates}
        selectedRowIds={[]}
        onCheckChange={() => {}}
        showHeaderCheckbox
        onAllCheckChange={() => {}}
      >
        <TemplateTable.Column label="Template" property="name" isSortable />
      </TemplateTable>,
    )
    const getNames = () =>
      getBodyRows().map(
        (row) => within(row).getAllByRole('cell')[1]?.textContent,
      )
    const header = screen.getByRole('columnheader', { name: 'Template' })

    expect(screen.getAllByRole('columnheader')[0]).not.toHaveAttribute(
      'aria-sort',
    )
    expect(header).toHaveAttribute('aria-sort', 'none')

    // The header checkbox is the first Tab stop.
    await user.tab()
    await user.tab()
    expect(screen.getByRole('button', { name: 'Template' })).toHaveFocus()

    await user.keyboard('{Enter}')
    expect(getNames()).toEqual(['User alert', 'Maintenance', 'Admin alert'])
    expect(header).toHaveAttribute('aria-sort', 'descending')

    await user.keyboard(' ')
    expect(getNames()).toEqual(['Admin alert', 'Maintenance', 'User alert'])
    expect(header).toHaveAttribute('aria-sort', 'ascending')
  })
})
