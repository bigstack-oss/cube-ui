import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { twMerge } from 'tailwind-merge'
import { describe, expect, it } from 'vitest'
import { classLists, sourceFiles, srcDir } from './scanSource'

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

  it('survives tailwind-merge when a `className` changes the overflow', () => {
    // A class tailwind-merge does not know is left alone, as it should be.
    // (The classes sit in variables because the Tailwind lint rule reads
    // `twMerge` arguments as one class list.)
    const before = `${SCROLLBAR} overflow-auto`
    const after = 'overflow-hidden'

    expect(twMerge(before, after)).toBe(`${SCROLLBAR} overflow-hidden`)
  })
})

// A sentence in a string also has words like `overflow-auto` in it only in
// prose; a list with a word like "of" or "the" is not a class list.
const PROSE = /^(?:a|an|the|of|to|is|and|or|in|on|for|with|that|this)$/i

const isScroll = (token: string) =>
  /^(?:[a-z-]+:)*overflow(?:-[xy])?-(?:auto|scroll)$/.test(token)

/** What is wrong with the scrollbars in a source file, as readable lines. */
const findScrollbarProblems = (source: string, path = 'file') =>
  classLists(source, path).flatMap((list) => {
    const tokens = list.split(/\s+/).filter(Boolean)
    return !tokens.some((t) => PROSE.test(t)) &&
      tokens.some(isScroll) &&
      !tokens.includes(SCROLLBAR)
      ? [`${path}: "${list}" scrolls and has no ${SCROLLBAR}`]
      : []
  })

/**
 * The Storybook documentation pages (code blocks, the test id tables) are not
 * components and are not drawn by a product; every other source file is read.
 */
const SCANNED = (path: string) => !path.startsWith('stories/overview/')

describe('scrollbars in the components', () => {
  it('finds a scrolling class list with no cube-scrollbar', () => {
    for (const list of [
      'overflow-auto',
      'flex overflow-y-auto',
      'md:overflow-x-scroll',
    ]) {
      expect(findScrollbarProblems(`const a = '${list}'`)).toHaveLength(1)
    }
    expect(
      findScrollbarProblems(`const a = '${SCROLLBAR} overflow-y-auto'`),
    ).toEqual([])
    expect(findScrollbarProblems(`const a = 'overflow-hidden'`)).toEqual([])
    expect(
      findScrollbarProblems(`const a = 'the overflow-auto of a list'`),
    ).toEqual([])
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
