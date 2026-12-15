import { MonochromeXSmall } from '@icons'
import { useCubeUiTranslation } from '@i18n/useCubeUiTranslation'

// The close button shared by the inline and toast notifications.
export const CubeNotificationCloseButton = (props: {
  onClick: () => void
  testId?: string
}) => {
  const { onClick, testId } = props
  const { t } = useCubeUiTranslation()

  return (
    <button
      type="button"
      // `items-start` keeps the icon at the top when the toast row stretches
      // the button to its full height.
      className="flex shrink-0 items-start"
      aria-label={t('component.notification.close')}
      data-testid={testId}
      onClick={onClick}
    >
      <MonochromeXSmall
        className="icon-md shrink-0 cursor-pointer text-functional-text hover:text-functional-text-light"
        aria-hidden
      />
    </button>
  )
}
