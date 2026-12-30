import type { CubeNotificationLink } from '@components/CubeNotification/cubeNotificationTypes'

export const notificationTitle = 'Notification title goes here'

export const notificationContent = 'Content text goes here.'

export const longNotificationContent =
  'Lorem ipsum dolor sit amet consectetur. Metus velit tincidunt hendrerit lectus ornare sed. Et adipiscing scelerisque id posuere. Senectus gravida risus vitae est. Tortor laoreet molestie semper consectetur non mauris dui ut at. Risus egestas lectus euismod pretium volutpat donec. Sem mauris posuere risus et aliquet. Hendrerit sit sed dictum cras sed morbi. Vel nibh nisl sed et dolor rhoncus id gravida sit. Pulvinar lacinia viverra sed sed dolor.'

export const createLink = (): CubeNotificationLink => ({
  text: 'Go to the page',
  href: `/#${Math.random()}`,
})

export const notificationLog = `step 1: the certificate is on every control
step 2: the dashboard certificate is committed
step 3: the ingress certificate is committed
step 4: the identity provider is updated
step 5: the SAML client is updated
Error: failed: the server url is not reachable`

export const longNotificationLog = Array.from(
  { length: 40 },
  (_, i) => `step ${i + 1}: the node is switched`,
).join('\n')

export const longNotificationTitle =
  'The cluster-wide switch of the certificate stopped before every node was finished and needs a person to look at it'
