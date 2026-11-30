import { testIdOf } from '@utils/testId'
import { stackCard } from './cubeStackCardStyles'
import type { CubeStackCardProps } from './cubeStackCardTypes'

export const CubeStackCard = (props: CubeStackCardProps) => {
  const { title, subtext, children, 'data-testid': testId } = props
  return (
    <div className={stackCard()} data-testid={testId || undefined}>
      <div className="flex items-center gap-3">
        <h5
          className="primary-h5 text-functional-title"
          data-testid={testIdOf(testId, 'title')}
        >
          {title}
        </h5>
        {subtext && (
          <p
            className="primary-body3 text-functional-text"
            data-testid={testIdOf(testId, 'subtext')}
          >
            {subtext}
          </p>
        )}
      </div>
      <div
        className="primary-body5 text-functional-text-light"
        data-testid={testIdOf(testId, 'body')}
      >
        {children}
      </div>
    </div>
  )
}
