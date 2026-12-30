import { useState } from 'react'
import { CubeOverflowMenu } from '@components/CubeOverflowMenu/CubeOverflowMenu'
import { OverflowMenuTrigger } from './OverflowMenuTrigger'

const projects = Array.from(
  { length: 40 },
  (_, index) => `Project ${index + 1}`,
)

/**
 * A menu that searches its items in the browser. The menu does not filter: the
 * product keeps the text and draws the items that match. A product that asks a
 * server does the same, with the server's answer.
 */
export const SearchableOverflowMenu = () => {
  const [search, setSearch] = useState('')
  const [project, setProject] = useState('Project 1')

  const shown = projects.filter((title) =>
    title.toLowerCase().includes(search.trim().toLowerCase()),
  )

  return (
    <CubeOverflowMenu
      triggerElement={<OverflowMenuTrigger aria-label="Pick a project" />}
      search={
        <CubeOverflowMenu.Search
          label="Search projects"
          value={search}
          onChange={setSearch}
          resultCount={shown.length}
        />
      }
    >
      {shown.length === 0 ? (
        <CubeOverflowMenu.Item title="No results" />
      ) : (
        shown.map((title) => (
          <CubeOverflowMenu.Item
            key={title}
            title={title}
            isSelected={project === title}
            leading={<CubeOverflowMenu.CheckMark checked={project === title} />}
            onClick={() => setProject(title)}
          />
        ))
      )}
    </CubeOverflowMenu>
  )
}
