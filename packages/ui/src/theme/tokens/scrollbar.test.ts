import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { twMerge } from 'tailwind-merge'
import { describe, expect, it } from 'vitest'
import { dropdownMenu } from '../../components/CubeSearchBar/cubeSearchBarStyles'
import { logConsoleLog } from '../../components/CubeLogConsole/cubeLogConsoleStyles'
import { menuList } from '../../components/CubeOverflowMenu/cubeOverflowMenuStyles'
import { dashboardPanelContentBox } from '../../components/CubeDashboardPanel/cubeDashboardPanelStyles'
import { generalPanel } from '../../components/CubeGeneralPanel/cubeGeneralPanelStyles'
import { menu } from '../../components/CubeDropdown/cubeDropdownStyles'
import { textarea } from '../../components/CubeTextarea/cubeTextareaStyles'
import { classLists, PROSE, sourceFiles, srcDir } from './scanSource'

const read = (path: string) => readFileSync(join(srcDir, path), 'utf8')

const SCROLLBAR = 'cube-scrollbar'

describe('scrollbar tokens and style', () => {
  // The header comment names the Firefox properties too; read only the rules.
  const css = read('theme/tokens/scrollbar.css').replace(
    /\/\*[\s\S]*?\*\//g,
    '',
  )

  it('draws the Figma scroller: an 8 px bar, a 4 px thumb, #A9AFBC at 80 %', () => {
    expect(css).toMatch(/:root\s*\{[^}]*--cube-scrollbar-size:\s*8px/)
    expect(css).toContain('--cube-scrollbar-gap: 2px')
    expect(css).toContain('--cube-scrollbar-thumb: rgb(169 175 188 / 0.8)')
    expect(read('tailwind.css')).toContain('./theme/tokens/scrollbar.css')
  })

  it('is a rounded thumb on no track, for Chromium and Safari', () => {
    expect(css).toMatch(
      /\.cube-scrollbar::-webkit-scrollbar\s*\{[^}]*width:\s*var\(--cube-scrollbar-size\)[^}]*height:\s*var\(--cube-scrollbar-size\)/,
    )
    expect(css).toMatch(
      /\.cube-scrollbar::-webkit-scrollbar-track,\s*\.cube-scrollbar::-webkit-scrollbar-corner\s*\{\s*background:\s*transparent/,
    )
    expect(css).toMatch(
      /::-webkit-scrollbar-thumb\s*\{[^}]*background-color:\s*var\(--cube-scrollbar-thumb\)[^}]*border-radius:\s*9999px/,
    )
  })

  it('gives Firefox a thin bar, and only Firefox', () => {
    const block = css.match(
      /@supports not selector\(::-webkit-scrollbar\)\s*\{([\s\S]*)\}\s*$/,
    )

    expect(block?.[1]).toContain('scrollbar-width: thin')
    expect(block?.[1]).toContain(
      'scrollbar-color: var(--cube-scrollbar-thumb) transparent',
    )
    // Current Chromium reads these two, and then ignores the webkit rules.
    const outside = css.replace(block?.[0] ?? '', '')
    expect(outside).not.toMatch(/scrollbar-(?:width|color)\s*:/)
  })

  // A component merges what a caller passes in `className` into its own
  // classes with tailwind-merge. The scrollbar class is not a Tailwind class,
  // so it must be left alone when the caller changes the overflow itself.
  // (The classes sit in a variable because the Tailwind lint rule reads
  // `twMerge` arguments as one class list.)
  const callersOverflow = 'overflow-hidden'
  it.each([
    ['CubeDropdown menu', menu()],
    ['CubeSearchBar menu', dropdownMenu()],
    ['CubeOverflowMenu list', menuList()],
    ['CubeDashboardPanel content', dashboardPanelContentBox()],
    ['CubeGeneralPanel', generalPanel()],
    ['CubeLogConsole log', logConsoleLog()],
    ['CubeTextarea', textarea()],
  ])(
    'keeps the class of the %s when a className changes the overflow',
    (_name, own) => {
      const merged = twMerge(own, callersOverflow)

      expect(own.split(/\s+/)).toContain(SCROLLBAR)
      expect(merged.split(/\s+/)).toContain(SCROLLBAR)
      expect(merged.split(/\s+/)).toContain(callersOverflow)
    },
  )
})

// A scrolling class, with any variants before it (`md:`, `data-[open]:`,
// `[&_div]:`) and an important mark (`!`): `overflow-auto`, `!overflow-y-auto`,
// `data-[state=open]:overflow-x-scroll`.
const isScroll = (token: string) =>
  /(?:^|:)!?overflow(?:-[xy])?-(?:auto|scroll)$/.test(token)

// A scroll set in a style object, `{ overflow: 'auto' }` or `overflowY: 'scroll'`,
// has no class to put `cube-scrollbar` on. Use a class instead.
const INLINE_SCROLL =
  /\boverflow(?:-?[xyXY])?['"]?\s*:\s*['"](?:auto|scroll)['"]/

/** What is wrong with the scrollbars in a source file, as readable lines. */
const findScrollbarProblems = (source: string, path = 'file') => [
  ...classLists(source, path).flatMap((list) => {
    const tokens = list.split(/\s+/).filter(Boolean)
    return !tokens.some((t) => PROSE.test(t)) &&
      tokens.some(isScroll) &&
      !tokens.includes(SCROLLBAR)
      ? [`${path}: "${list}" scrolls and has no ${SCROLLBAR}`]
      : []
  }),
  ...(INLINE_SCROLL.test(source)
    ? [`${path}: scrolls through a style object, use a class with ${SCROLLBAR}`]
    : []),
]

/**
 * What is read: every source file except the Storybook documentation pages
 * (code blocks, the test id tables), which no product draws. A `*.stories.tsx`
 * file is not read either (`sourceFiles` leaves them out), so a story's own
 * wrapper is not checked; put the class on it anyway, as the demos do. The
 * Scrollbar page keeps one bar native on purpose, to compare with.
 */
const SCANNED = (path: string) => !path.startsWith('stories/overview/')

describe('scrollbars in the components', () => {
  it('finds a scrolling class list with no cube-scrollbar', () => {
    for (const list of [
      'overflow-auto',
      'flex overflow-y-auto',
      'md:overflow-x-scroll',
      '!overflow-auto',
      'md:!overflow-y-auto',
      'data-[state=open]:overflow-auto',
      '[&_div]:overflow-x-auto',
    ]) {
      expect(findScrollbarProblems(`const a = '${list}'`)).toHaveLength(1)
    }
    expect(
      findScrollbarProblems(`const a = '${SCROLLBAR} overflow-y-auto'`),
    ).toEqual([])
    expect(findScrollbarProblems(`const a = 'overflow-hidden'`)).toEqual([])
    expect(
      findScrollbarProblems(`const a = '${SCROLLBAR} !overflow-auto'`),
    ).toEqual([])
    expect(
      findScrollbarProblems(`const a = 'the overflow-auto of a list'`),
    ).toEqual([])
  })

  it('finds a scroll set in a style object', () => {
    for (const style of [
      `{ overflow: 'auto' }`,
      `{ overflowY: 'scroll' }`,
      `{ 'overflow-x': "auto" }`,
    ]) {
      expect(findScrollbarProblems(`const a = ${style}`)).toHaveLength(1)
    }
    expect(findScrollbarProblems(`const a = { overflow: 'hidden' }`)).toEqual(
      [],
    )
  })

  it('has the cube-scrollbar class on every scrolling element', () => {
    const problems = sourceFiles()
      .filter(SCANNED)
      .flatMap((path) => findScrollbarProblems(read(path), path))

    expect(problems).toEqual([])
  })

  it('has it on the textarea too, which scrolls without an overflow class', () => {
    expect(read('components/CubeTextarea/cubeTextareaStyles.ts')).toContain(
      SCROLLBAR,
    )
  })
})
