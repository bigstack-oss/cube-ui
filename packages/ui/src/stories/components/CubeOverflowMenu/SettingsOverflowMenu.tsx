import { useState } from 'react'
import { MonochromePower } from '@icons'
import { CubeOverflowMenu } from '@components/CubeOverflowMenu/CubeOverflowMenu'
import { CubeToggle } from '@components/CubeToggle/CubeToggle'
import { OverflowMenuTrigger } from './OverflowMenuTrigger'

/**
 * Switches: the items have no onClick, so the menu stays open while the
 * toggles change.
 */
export const SettingsOverflowMenu = () => {
  const [settings, setSettings] = useState({ alerts: true, autoRefresh: false })

  return (
    <CubeOverflowMenu triggerElement={<OverflowMenuTrigger />}>
      <CubeOverflowMenu.Title>Settings</CubeOverflowMenu.Title>
      <CubeOverflowMenu.Item
        title="Alerts"
        subText="Notify me about errors"
        trailing={
          <CubeToggle
            checked={settings.alerts}
            aria-label="Alerts"
            onCheckedChange={(alerts) =>
              setSettings((prev) => ({ ...prev, alerts }))
            }
          />
        }
      />
      <CubeOverflowMenu.Item
        title="Auto refresh"
        trailing={
          <>
            <MonochromePower className="icon-md" />
            <CubeToggle
              checked={settings.autoRefresh}
              aria-label="Auto refresh"
              onCheckedChange={(autoRefresh) =>
                setSettings((prev) => ({ ...prev, autoRefresh }))
              }
            />
          </>
        }
      />
      <CubeOverflowMenu.Item
        title="Maintenance mode"
        disabled
        trailing={
          <CubeToggle
            checked={false}
            disabled
            aria-label="Maintenance mode"
            onCheckedChange={() => {}}
          />
        }
      />
    </CubeOverflowMenu>
  )
}
