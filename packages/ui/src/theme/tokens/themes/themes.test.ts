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
      match[2]!.trim(),
    ]),
  )

const cosTokens = tokensOf(readTheme('cubeCOS'))

describe('theme palettes', () => {
  it.each<CubeThemeName>(['cubeEMP', 'cubeAIR', 'cubeCMP'])(
    '%s only overrides tokens that CubeCOS defines',
    (theme) => {
      const tokens = [...tokensOf(readTheme(theme)).keys()]
      const unknown = tokens.filter((token) => !cosTokens.has(token))

      expect(tokens.length).toBeGreaterThan(0)
      expect(unknown).toEqual([])
    },
  )

  it.each<CubeThemeName>(['cubeCOS', 'cubeEMP', 'cubeAIR'])(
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

  it('cubeCMP inherits the CubeCOS scene gradient', () => {
    // The CMP design system defines no scene gradient.
    expect(
      tokensOf(readTheme('cubeCMP')).has('cube-color-scene-gradient'),
    ).toBe(false)
  })

  it('cubeCMP sets its brand colors', () => {
    const tokens = tokensOf(readTheme('cubeCMP'))

    expect(tokens.get('cube-color-primary-DEFAULT')).toBe('#16bdce')
    expect(tokens.get('cube-color-secondary-DEFAULT')).toBe('#ff9259')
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
