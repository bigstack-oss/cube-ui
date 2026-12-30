import { Fragment, useState } from 'react'
import { CubeOverflowMenu } from '@components/CubeOverflowMenu/CubeOverflowMenu'
import { OverflowMenuTrigger } from './OverflowMenuTrigger'

const groups = [
  { title: 'Admin', first: 1 },
  { title: 'Member', first: 11 },
].map(({ title, first }) => ({
  title,
  projects: Array.from({ length: 10 }, (_, i) => `Project ${first + i}`),
}))

/**
 * A searchable menu whose groups scroll on their own. A group with no match
 * disappears with its title, and the count is of the items left in all.
 */
export const ScrollGroupsOverflowMenu = () => {
  const [search, setSearch] = useState('')
  const [project, setProject] = useState('Project 1')

  const query = search.trim().toLowerCase()
  const shown = groups
    .map((group) => ({
      ...group,
      projects: group.projects.filter((title) =>
        title.toLowerCase().includes(query),
      ),
    }))
    .filter((group) => group.projects.length > 0)
  const count = shown.reduce((sum, group) => sum + group.projects.length, 0)

  return (
    <CubeOverflowMenu
      triggerElement={
        <OverflowMenuTrigger aria-label="Pick a project by group" />
      }
      scrollGroups
      search={
        <CubeOverflowMenu.Search
          label="Search projects"
          value={search}
          onChange={setSearch}
          resultCount={count}
        />
      }
    >
      {shown.length === 0 ? (
        <CubeOverflowMenu.Item title="No results" />
      ) : (
        shown.map((group, index) => (
          <Fragment key={group.title}>
            {index > 0 && <CubeOverflowMenu.Divider />}
            <CubeOverflowMenu.Group title={group.title}>
              {group.projects.map((title) => (
                <CubeOverflowMenu.Item
                  key={title}
                  title={title}
                  isSelected={project === title}
                  leading={
                    <CubeOverflowMenu.CheckMark checked={project === title} />
                  }
                  onClick={() => setProject(title)}
                />
              ))}
            </CubeOverflowMenu.Group>
          </Fragment>
        ))
      )}
    </CubeOverflowMenu>
  )
}
