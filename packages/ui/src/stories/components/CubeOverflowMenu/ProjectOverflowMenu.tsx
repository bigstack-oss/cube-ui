import { Fragment, useState } from 'react'
import { CubeOverflowMenu } from '@components/CubeOverflowMenu/CubeOverflowMenu'
import { OverflowMenuTrigger } from './OverflowMenuTrigger'

const groups = [
  { title: 'Admin', projects: ['Project 1', 'Project 2'] },
  { title: 'Member', projects: ['Project 3', 'Project 4'] },
]

/**
 * One choice across titled groups.
 */
export const ProjectOverflowMenu = () => {
  const [project, setProject] = useState('Project 1')

  return (
    <CubeOverflowMenu
      triggerElement={<OverflowMenuTrigger aria-label="Project" />}
    >
      {groups.map((group, index) => (
        <Fragment key={group.title}>
          {index > 0 && <CubeOverflowMenu.Divider />}
          <CubeOverflowMenu.Group title={group.title}>
            {group.projects.map((value) => (
              <CubeOverflowMenu.Item
                key={value}
                title={value}
                isSelected={project === value}
                leading={
                  <CubeOverflowMenu.CheckMark checked={project === value} />
                }
                onClick={() => setProject(value)}
              />
            ))}
          </CubeOverflowMenu.Group>
        </Fragment>
      ))}
    </CubeOverflowMenu>
  )
}
