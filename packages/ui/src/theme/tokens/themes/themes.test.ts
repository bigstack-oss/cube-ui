import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { CubeThemeName } from '../types'

// jsdom replaces the global `URL`, which `readFileSync` rejects, so resolve a
// plain path instead.
const themesDir = dirname(fileURLToPath(import.meta.url))

const readFile = (name: string) => readFileSync(join(themesDir, name), 'utf8')

const readTheme = (theme: CubeThemeName) => readFile(`${theme}.css`)

// The custom properties a theme file declares, with their values.
const tokensOf = (css: string) =>
  new Map(
    [...css.matchAll(/--(cube-color-[\w-]+):\s*([^;]+);/g)].map((match) => [
      match[1],
      // Prettier may wrap a long `var(...)` across lines; compare it unwrapped.
      match[2]!
        .replace(/\s+/g, ' ')
        .replace(/\(\s+/g, '(')
        .replace(/\s+\)/g, ')')
        .trim(),
    ]),
  )

const cosTokens = tokensOf(readTheme('cubeCOS'))
const componentTokens = tokensOf(readFile('componentTokens.css'))
// Every token a theme file may override: CubeCOS's plus the component tokens.
const baseTokens = new Set([...cosTokens.keys(), ...componentTokens.keys()])

describe('theme palettes', () => {
  it.each<CubeThemeName>(['cubeEMP', 'cubeAIR', 'cubeCMP'])(
    '%s only overrides tokens that CubeCOS or componentTokens define',
    (theme) => {
      const tokens = [...tokensOf(readTheme(theme)).keys()]
      const unknown = tokens.filter((token) => !baseTokens.has(token))

      expect(tokens.length).toBeGreaterThan(0)
      expect(unknown).toEqual([])
    },
  )

  it.each<CubeThemeName>(['cubeCOS', 'cubeEMP', 'cubeAIR', 'cubeCMP'])(
    '%s sets its own scene gradient',
    (theme) => {
      expect(
        tokensOf(readTheme(theme)).get('cube-color-scene-gradient'),
      ).toMatch(/^linear-gradient\(/)
    },
  )

  it.each<CubeThemeName>(['cubeEMP', 'cubeAIR', 'cubeCMP'])(
    '%s is imported and scoped to its theme name',
    (theme) => {
      expect(readFile('index.css')).toContain(`@import './${theme}.css';`)
      expect(readTheme(theme)).toContain(`[data-cube-theme='${theme}']`)
    },
  )

  it('cubeCMP sets its brand colors', () => {
    const tokens = tokensOf(readTheme('cubeCMP'))

    expect(tokens.get('cube-color-primary-DEFAULT')).toBe('#16bdce')
    expect(tokens.get('cube-color-secondary-DEFAULT')).toBe('#ff9259')
  })

  // CMP's design: white text on the orange Light button, and its brand
  // secondary color on a secondary hyperlink.
  it('cubeCMP gives the Light button white text', () => {
    expect(
      tokensOf(readTheme('cubeCMP')).get('cube-color-button-light-text'),
    ).toBe('var(--cube-color-scene-white)')
  })

  it('cubeCMP gives a secondary hyperlink its secondary color', () => {
    const tokens = tokensOf(readTheme('cubeCMP'))

    expect(tokens.get('cube-color-hyperlink-secondary')).toBe(
      'var(--cube-color-secondary-DEFAULT)',
    )
    expect(tokens.get('cube-color-hyperlink-secondary-hover')).toBe(
      'var(--cube-color-secondary-400)',
    )
  })

  it('keeps the CubeCOS Light button and secondary hyperlink colors', () => {
    expect(componentTokens.get('cube-color-button-light-text')).toBe(
      'var(--cube-color-dark-400)',
    )
    expect(componentTokens.get('cube-color-hyperlink-secondary')).toBe(
      'var(--cube-color-functional-border-darker)',
    )
    expect(componentTokens.get('cube-color-hyperlink-secondary-hover')).toBe(
      'var(--cube-color-functional-text-light)',
    )
  })

  it('defines scene-white as white in CubeCOS', () => {
    expect(cosTokens.get('cube-color-scene-white')).toBe('#ffffff')
  })

  // Components use scene-white for white surfaces and text, so a theme that
  // changes its grey-0 (like CubeCMP) still gets white panels.
  it.each<CubeThemeName>(['cubeEMP', 'cubeAIR', 'cubeCMP'])(
    '%s keeps scene-white white',
    (theme) => {
      expect(tokensOf(readTheme(theme)).has('cube-color-scene-white')).toBe(
        false,
      )
    },
  )
})

describe('component tokens', () => {
  it('are declared on every theme element, so nested themes re-resolve them', () => {
    expect(readFile('componentTokens.css')).toMatch(
      /:root,\s*\[data-cube-theme\]\s*\{/,
    )
  })

  it('load before the theme files, so a theme override wins', () => {
    const index = readFile('index.css')
    const first = index.indexOf("@import './componentTokens.css';")

    expect(first).toBeGreaterThan(-1)
    for (const theme of ['cubeCOS', 'cubeEMP', 'cubeAIR', 'cubeCMP']) {
      expect(index.indexOf(`@import './${theme}.css';`)).toBeGreaterThan(first)
    }
  })

  // Fixed defaults keep a color that a component hard-coded before it had a
  // token and that no CubeCOS token has. Keep this list short.
  const fixedDefaults = new Map([
    ['cube-color-table-row-selected-hover', '#ecf1ff'],
  ])

  const tokenDefaults = [...componentTokens].filter(
    ([token]) => !fixedDefaults.has(token!),
  ) as [string, string][]

  it.each(tokenDefaults)(
    '%s defaults to a CubeCOS token, not a fixed color',
    (_token, value) => {
      const reference = /^var\(--(cube-color-[\w-]+)\)$/.exec(value)?.[1]

      expect(reference && cosTokens.has(reference)).toBe(true)
    },
  )

  it.each([...fixedDefaults])(
    '%s keeps its fixed default %s',
    (token, value) => {
      expect(componentTokens.get(token)?.toLowerCase()).toBe(value)
    },
  )

  // A hovered trigger must still read as enabled, so its color can't be the
  // disabled one.
  it.each<CubeThemeName>(['cubeCOS', 'cubeEMP', 'cubeAIR', 'cubeCMP'])(
    '%s gives the date picker trigger a hover color unlike its disabled color',
    (theme) => {
      const tokens = new Map([
        ...componentTokens,
        ...tokensOf(readTheme(theme)),
      ])

      expect(tokens.get('cube-color-date-picker-trigger-hover')).not.toBe(
        tokens.get('cube-color-date-picker-trigger-disabled'),
      )
    },
  )

  // Any theme, CubeCOS included, may customize a component token in its own
  // file. A token no theme customizes is an exception that no longer exists:
  // remove it and let the component use the functional token again.
  it.each([...componentTokens.keys()])(
    '%s is customized by at least one theme',
    (token) => {
      const themes: CubeThemeName[] = [
        'cubeCOS',
        'cubeEMP',
        'cubeAIR',
        'cubeCMP',
      ]
      const customizedBy = themes.filter((theme) =>
        tokensOf(readTheme(theme)).has(token),
      )

      expect(customizedBy).not.toHaveLength(0)
    },
  )
})
