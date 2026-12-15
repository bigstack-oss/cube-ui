import { useState } from 'react'
import { MonochromePower } from '@icons'
import { CubeOverflowMenu } from '@components/CubeOverflowMenu/CubeOverflowMenu'
import { CubeToggle } from '@components/CubeToggle/CubeToggle'
import { OverflowMenuTrigger } from './OverflowMenuTrigger'

/**
 * Switches: each item is the switch, and `closeOnClick={false}` keeps the menu
 * open while they change. The toggles only show the state.
 */
export const SettingsOverflowMenu = () => {
  const [settings, setSettings] = useState({ alerts: true, autoRefresh: false })

  const onSwitch = (key: keyof typeof settings) =>
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }))

  return (
    <CubeOverflowMenu
      triggerElement={<OverflowMenuTrigger aria-label="Settings" />}
    >
      <CubeOverflowMenu.Group title="Settings">
        <CubeOverflowMenu.Item
          title="Alerts"
          subText="Notify me about errors"
          isSelected={settings.alerts}
          closeOnClick={false}
          onClick={() => onSwitch('alerts')}
          trailing={
            <CubeToggle
              checked={settings.alerts}
              aria-label="Alerts"
              onCheckedChange={() => {}}
            />
          }
        />
        <CubeOverflowMenu.Item
          title="Auto refresh"
          isSelected={settings.autoRefresh}
          closeOnClick={false}
          onClick={() => onSwitch('autoRefresh')}
          trailing={
            <>
              <MonochromePower className="icon-md" />
              <CubeToggle
                checked={settings.autoRefresh}
                aria-label="Auto refresh"
                onCheckedChange={() => {}}
              />
            </>
          }
        />
        <CubeOverflowMenu.Item
          title="Maintenance mode"
          isSelected={false}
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
      </CubeOverflowMenu.Group>
    </CubeOverflowMenu>
  )
}
