import type { CustomThemeConfig } from 'tailwindcss/types/config'
import defaultTheme from 'tailwindcss/defaultTheme.js'
import type { FlattenedObjectKeys } from './utils/genericTypes'
import { cubeAnimationKeyframes } from './utils/animationKeyframes'
import { cubeAnimations } from './utils/animations'

// Component tokens (themes/componentTokens.css): one component's own color,
// so a product can change it without touching the shared functional token.
// Tailwind gets them through `cubeTheme.colors`, but the public color class
// types below leave them out: they belong to one component and may be removed.
const cubeComponentColors = {
  badge: {
    text: 'var(--cube-color-badge-text)',
    'disabled-text': 'var(--cube-color-badge-disabled-text)',
  },
  button: {
    'light-text': 'var(--cube-color-button-light-text)',
  },
  hyperlink: {
    secondary: 'var(--cube-color-hyperlink-secondary)',
    'secondary-hover': 'var(--cube-color-hyperlink-secondary-hover)',
  },
  'status-label': {
    neutral: 'var(--cube-color-status-label-neutral)',
  },
  notification: {
    'neutral-border': 'var(--cube-color-notification-neutral-border)',
    'neutral-bg': 'var(--cube-color-notification-neutral-bg)',
  },
  message: {
    bg: 'var(--cube-color-message-bg)',
    'tag-bg': 'var(--cube-color-message-tag-bg)',
  },
  toggle: {
    checked: 'var(--cube-color-toggle-checked)',
    'checked-hover': 'var(--cube-color-toggle-checked-hover)',
    'checked-disabled': 'var(--cube-color-toggle-checked-disabled)',
    'checked-disabled-border':
      'var(--cube-color-toggle-checked-disabled-border)',
  },
  'content-switcher': {
    border: 'var(--cube-color-content-switcher-border)',
    hover: 'var(--cube-color-content-switcher-hover)',
    'selected-md': 'var(--cube-color-content-switcher-selected-md)',
    'radius-border': 'var(--cube-color-content-switcher-radius-border)',
  },
  'date-picker': {
    trigger: 'var(--cube-color-date-picker-trigger)',
    'trigger-hover': 'var(--cube-color-date-picker-trigger-hover)',
    'trigger-disabled': 'var(--cube-color-date-picker-trigger-disabled)',
    'trigger-selected-bg': 'var(--cube-color-date-picker-trigger-selected-bg)',
    'trigger-selected-hover-bg':
      'var(--cube-color-date-picker-trigger-selected-hover-bg)',
    'trigger-selected-text':
      'var(--cube-color-date-picker-trigger-selected-text)',
    'day-hover': 'var(--cube-color-date-picker-day-hover)',
    'day-accent': 'var(--cube-color-date-picker-day-accent)',
    'day-selected-hover': 'var(--cube-color-date-picker-day-selected-hover)',
  },
  'dropdown-filter': {
    border: 'var(--cube-color-dropdown-filter-border)',
    'selected-hover-border':
      'var(--cube-color-dropdown-filter-selected-hover-border)',
    'disabled-border': 'var(--cube-color-dropdown-filter-disabled-border)',
    'selected-bg': 'var(--cube-color-dropdown-filter-selected-bg)',
    'selected-hover-bg': 'var(--cube-color-dropdown-filter-selected-hover-bg)',
    'selected-text': 'var(--cube-color-dropdown-filter-selected-text)',
    'search-bg': 'var(--cube-color-dropdown-filter-search-bg)',
  },
  'search-bar': {
    'item-hover': 'var(--cube-color-search-bar-item-hover)',
  },
  'side-bar-nav': {
    current: 'var(--cube-color-side-bar-nav-current-bg)',
    'current-text': 'var(--cube-color-side-bar-nav-current-text)',
    hover: 'var(--cube-color-side-bar-nav-hover-bg)',
  },
  table: {
    'row-selected': 'var(--cube-color-table-row-selected)',
    'row-selected-hover': 'var(--cube-color-table-row-selected-hover)',
  },
}

export const cubeTheme = {
  screens: {
    'height-sm': {
      raw: '(min-height: 768px)',
    },
    'height-md': {
      raw: '(min-height: 864px)',
    },
    'height-lg': {
      raw: '(min-height: 960px)',
    },
    'height-xl': {
      raw: '(min-height: 1080px)',
    },
  },
  colors: {
    // Every color below resolves through a CSS custom property (defined in
    // `themes/*.css`) so a consuming product can swap colors at runtime
    // without a rebuild. Only `cubeCOS` sets all of them; other
    // themes only need to override the tokens that actually differ (e.g.
    // primary/secondary) - anything unset falls back to `cubeCOS`'s
    // value via normal CSS cascade.
    primary: {
      DEFAULT: 'var(--cube-color-primary-DEFAULT)',
      0: 'var(--cube-color-primary-0)',
      50: 'var(--cube-color-primary-50)',
      100: 'var(--cube-color-primary-100)',
      150: 'var(--cube-color-primary-150)',
      200: 'var(--cube-color-primary-200)',
      300: 'var(--cube-color-primary-300)',
      400: 'var(--cube-color-primary-400)',
      500: 'var(--cube-color-primary-500)',
      600: 'var(--cube-color-primary-600)',
      700: 'var(--cube-color-primary-700)',
      800: 'var(--cube-color-primary-800)',
      850: 'var(--cube-color-primary-850)',
    },
    secondary: {
      DEFAULT: 'var(--cube-color-secondary-DEFAULT)',
      0: 'var(--cube-color-secondary-0)',
      50: 'var(--cube-color-secondary-50)',
      100: 'var(--cube-color-secondary-100)',
      150: 'var(--cube-color-secondary-150)',
      200: 'var(--cube-color-secondary-200)',
      300: 'var(--cube-color-secondary-300)',
      400: 'var(--cube-color-secondary-400)',
      500: 'var(--cube-color-secondary-500)',
      600: 'var(--cube-color-secondary-600)',
      700: 'var(--cube-color-secondary-700)',
      800: 'var(--cube-color-secondary-800)',
      850: 'var(--cube-color-secondary-850)',
    },
    dark: {
      0: 'var(--cube-color-dark-0)',
      50: 'var(--cube-color-dark-50)',
      100: 'var(--cube-color-dark-100)',
      150: 'var(--cube-color-dark-150)',
      200: 'var(--cube-color-dark-200)',
      300: 'var(--cube-color-dark-300)',
      400: 'var(--cube-color-dark-400)',
      500: 'var(--cube-color-dark-500)',
      600: 'var(--cube-color-dark-600)',
      700: 'var(--cube-color-dark-700)',
      800: 'var(--cube-color-dark-800)',
      850: 'var(--cube-color-dark-850)',
    },
    grey: {
      0: 'var(--cube-color-grey-0)',
      50: 'var(--cube-color-grey-50)',
      100: 'var(--cube-color-grey-100)',
      150: 'var(--cube-color-grey-150)',
      200: 'var(--cube-color-grey-200)',
      300: 'var(--cube-color-grey-300)',
      400: 'var(--cube-color-grey-400)',
      500: 'var(--cube-color-grey-500)',
      600: 'var(--cube-color-grey-600)',
      700: 'var(--cube-color-grey-700)',
      800: 'var(--cube-color-grey-800)',
      850: 'var(--cube-color-grey-850)',
    },
    blue: {
      0: 'var(--cube-color-blue-0)',
      50: 'var(--cube-color-blue-50)',
      100: 'var(--cube-color-blue-100)',
      150: 'var(--cube-color-blue-150)',
      200: 'var(--cube-color-blue-200)',
      300: 'var(--cube-color-blue-300)',
      400: 'var(--cube-color-blue-400)',
      500: 'var(--cube-color-blue-500)',
      600: 'var(--cube-color-blue-600)',
      700: 'var(--cube-color-blue-700)',
      800: 'var(--cube-color-blue-800)',
      850: 'var(--cube-color-blue-850)',
    },
    green: {
      0: 'var(--cube-color-green-0)',
      50: 'var(--cube-color-green-50)',
      100: 'var(--cube-color-green-100)',
      150: 'var(--cube-color-green-150)',
      200: 'var(--cube-color-green-200)',
      300: 'var(--cube-color-green-300)',
      400: 'var(--cube-color-green-400)',
      500: 'var(--cube-color-green-500)',
      600: 'var(--cube-color-green-600)',
      700: 'var(--cube-color-green-700)',
      800: 'var(--cube-color-green-800)',
      850: 'var(--cube-color-green-850)',
    },
    yellow: {
      0: 'var(--cube-color-yellow-0)',
      50: 'var(--cube-color-yellow-50)',
      100: 'var(--cube-color-yellow-100)',
      150: 'var(--cube-color-yellow-150)',
      200: 'var(--cube-color-yellow-200)',
      300: 'var(--cube-color-yellow-300)',
      400: 'var(--cube-color-yellow-400)',
      500: 'var(--cube-color-yellow-500)',
      600: 'var(--cube-color-yellow-600)',
      700: 'var(--cube-color-yellow-700)',
      800: 'var(--cube-color-yellow-800)',
      850: 'var(--cube-color-yellow-850)',
    },
    red: {
      0: 'var(--cube-color-red-0)',
      50: 'var(--cube-color-red-50)',
      100: 'var(--cube-color-red-100)',
      150: 'var(--cube-color-red-150)',
      200: 'var(--cube-color-red-200)',
      300: 'var(--cube-color-red-300)',
      400: 'var(--cube-color-red-400)',
      500: 'var(--cube-color-red-500)',
      600: 'var(--cube-color-red-600)',
      700: 'var(--cube-color-red-700)',
      800: 'var(--cube-color-red-800)',
      850: 'var(--cube-color-red-850)',
    },
    scene: {
      gradient: 'var(--cube-color-scene-gradient)',
      background: 'var(--cube-color-scene-background)',
      white: 'var(--cube-color-scene-white)',
    },
    ...cubeComponentColors,
    functional: {
      title: 'var(--cube-color-functional-title)',
      text: 'var(--cube-color-functional-text)',
      'text-light': 'var(--cube-color-functional-text-light)',
      'hover-primary': 'var(--cube-color-functional-hover-primary)',
      'hover-secondary': 'var(--cube-color-functional-hover-secondary)',
      'hover-grey': 'var(--cube-color-functional-hover-grey)',
      'hover-grey-darker': 'var(--cube-color-functional-hover-grey-darker)',
      'border-divider': 'var(--cube-color-functional-border-divider)',
      'border-darker': 'var(--cube-color-functional-border-darker)',
      disable: 'var(--cube-color-functional-disable)',
      'disable-text': 'var(--cube-color-functional-disable-text)',
      'disable-light': 'var(--cube-color-functional-disable-light)',
      skeleton: 'var(--cube-color-functional-skeleton)',
    },
    status: {
      positive: 'var(--cube-color-status-positive)',
      'positive-text': 'var(--cube-color-status-positive-text)',
      negative: 'var(--cube-color-status-negative)',
      warning: 'var(--cube-color-status-warning)',
      paused: 'var(--cube-color-status-paused)',
      neutral: 'var(--cube-color-status-neutral)',
      'over-limit': 'var(--cube-color-status-over-limit)',
    },
    chart: {
      1: 'var(--cube-color-chart-1)',
      2: 'var(--cube-color-chart-2)',
      3: 'var(--cube-color-chart-3)',
      4: 'var(--cube-color-chart-4)',
      5: 'var(--cube-color-chart-5)',
      6: 'var(--cube-color-chart-6)',
      7: 'var(--cube-color-chart-7)',
      8: 'var(--cube-color-chart-8)',
      9: 'var(--cube-color-chart-9)',
      10: 'var(--cube-color-chart-10)',
      11: 'var(--cube-color-chart-11)',
      12: 'var(--cube-color-chart-12)',
      13: 'var(--cube-color-chart-13)',
      14: 'var(--cube-color-chart-14)',
      15: 'var(--cube-color-chart-15)',
      16: 'var(--cube-color-chart-16)',
      17: 'var(--cube-color-chart-17)',
      18: 'var(--cube-color-chart-18)',
      19: 'var(--cube-color-chart-19)',
      20: 'var(--cube-color-chart-20)',
      21: 'var(--cube-color-chart-21)',
      22: 'var(--cube-color-chart-22)',
      23: 'var(--cube-color-chart-23)',
      24: 'var(--cube-color-chart-24)',
      25: 'var(--cube-color-chart-25)',
      26: 'var(--cube-color-chart-26)',
      27: 'var(--cube-color-chart-27)',
      28: 'var(--cube-color-chart-28)',
      29: 'var(--cube-color-chart-29)',
      30: 'var(--cube-color-chart-30)',
      31: 'var(--cube-color-chart-31)',
      32: 'var(--cube-color-chart-32)',
    },
  },
  // One shadow, the same in every theme: a 2px halo that lifts a surface off
  // the page (menus, panels, cards, toasts, the toggle thumb). It is named on
  // Tailwind's size scale so that tailwind-merge sees `shadow-xs` as a shadow:
  // a `className="shadow-none"` passed to a component still replaces it. A
  // name outside that scale (`shadow-raised`) would not conflict, and the
  // later rule in the stylesheet would win.
  boxShadow: {
    xs: '0 0 2px 0 rgba(0, 0, 0, 0.2)',
  },
  fontFamily: {
    // Fallback to Noto Sans TC for Traditional Chinese.
    urbanist: ['Urbanist', 'Noto Sans TC', ...defaultTheme.fontFamily.sans],
    inter: ['Inter', 'Noto Sans TC', ...defaultTheme.fontFamily.sans],
    ['noto-sans-tc']: ['Noto Sans TC', ...defaultTheme.fontFamily.sans],
    sans: ['Inter', 'Noto Sans TC', ...defaultTheme.fontFamily.sans],
  },
  fontWeight: {
    regular: '400',
    medium: '500',
    semibold: '600',
  },
  keyframes: {
    ...cubeAnimationKeyframes,
  },
  animation: {
    ...cubeAnimations,
  },
} satisfies Partial<CustomThemeConfig>

type CubeColors = Omit<
  typeof cubeTheme.colors,
  keyof typeof cubeComponentColors
>

/**
 * Color scales with a `DEFAULT` step, e.g. `primary`. Tailwind names that step
 * without a suffix (`bg-primary`), so the class types below add it explicitly.
 */
type DefaultColorKey = {
  [Key in keyof CubeColors]: CubeColors[Key] extends { DEFAULT: string }
    ? Key
    : never
}[keyof CubeColors]

type ColorKey =
  | FlattenedObjectKeys<
      CubeColors,
      // Separator
      '-',
      // Excluded keys
      'DEFAULT'
    >
  | DefaultColorKey

export type BorderColorClass = `border-${ColorKey}`

export type BackgroundColorClass = `bg-${ColorKey}`

export type FillColorClass = `fill-${ColorKey}`

export type StrokeColorClass = `stroke-${ColorKey}`

export type TextColorClass = `text-${ColorKey}`
