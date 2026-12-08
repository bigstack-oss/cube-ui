import { useState } from 'react'
import { CubeOverflowMenu } from '@components/CubeOverflowMenu/CubeOverflowMenu'
import { OverflowMenuTrigger } from './OverflowMenuTrigger'

const providers = ['CUBE', 'AWS', 'GCP'] as const

/**
 * Pick one: a check mark marks the choice, and picking closes the menu.
 */
export const CloudProviderOverflowMenu = () => {
  const [provider, setProvider] = useState<(typeof providers)[number]>('CUBE')

  return (
    <CubeOverflowMenu triggerElement={<OverflowMenuTrigger />}>
      <CubeOverflowMenu.Title>Cloud Provider</CubeOverflowMenu.Title>
      {providers.map((value) => (
        <CubeOverflowMenu.Item
          key={value}
          title={value}
          isSelected={provider === value}
          disabled={value === 'GCP'}
          leading={<CubeOverflowMenu.CheckMark checked={provider === value} />}
          onClick={() => setProvider(value)}
        />
      ))}
    </CubeOverflowMenu>
  )
}
