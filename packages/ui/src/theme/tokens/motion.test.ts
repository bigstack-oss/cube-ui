import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import postcss from 'postcss'
import tailwindcss from 'tailwindcss'
import { twMerge } from 'tailwind-merge'
import ts from 'typescript'
import { describe, expect, it } from 'vitest'
import { cubePreset } from './cubePreset'

// `src`, two folders up from here.
const srcDir = join(import.meta.dirname, '..', '..')

const read = (path: string) => readFileSync(join(srcDir, path), 'utf8')

/** The CSS Tailwind writes for these classes, with the cube-ui preset. */
const generateCss = async (classes: string) => {
  const result = await postcss([
    tailwindcss({
      presets: [cubePreset],
      content: [{ raw: classes }],
      corePlugins: { preflight: false },
    }),
  ]).process('@tailwind utilities;', { from: undefined })
  return result.css
}

describe('motion tokens', () => {
  it('defines three durations and two easings, loaded with the themes', () => {
    const css = read('theme/tokens/motion.css')

    expect(css).toMatch(/:root\s*\{[^}]*--cube-duration-fast:\s*100ms/)
    expect(css).toContain('--cube-duration-base: 200ms')
    expect(css).toContain('--cube-duration-slow: 300ms')
    expect(css).toContain('--cube-ease-out: cubic-bezier(0, 0, 0.2, 1)')
    expect(css).toContain('--cube-ease-in-out: cubic-bezier(0.4, 0, 0.2, 1)')
    expect(read('tailwind.css')).toContain('./theme/tokens/motion.css')
  })

  it('reaches the transition properties through Tailwind', async () => {
    const css = await generateCss(
      'duration-[var(--cube-duration-fast)] ease-[var(--cube-ease-out)]',
    )

    expect(css).toMatch(
      /\.duration-\\\[var\\\(--cube-duration-fast\\\)\\\]\s*\{\s*transition-duration:\s*var\(--cube-duration-fast\)/,
    )
    expect(css).toMatch(
      /\.ease-\\\[var\\\(--cube-ease-out\\\)\\\]\s*\{\s*transition-timing-function:\s*var\(--cube-ease-out\)/,
    )
  })

  it('is a duration to tailwind-merge, so a `className` can replace it', () => {
    // A custom name like `duration-base` is not known to tailwind-merge: both
    // classes would stay, and the later rule in the stylesheet would win.
    // (The classes sit in variables because the Tailwind lint rule reads
    // `twMerge` arguments as one class list.)
    const base = 'duration-[var(--cube-duration-base)]'
    const longer = 'duration-500'
    const easeOut = 'ease-[var(--cube-ease-out)]'
    const easeInOut = 'ease-[var(--cube-ease-in-out)]'

    expect(twMerge(base, longer)).toBe(longer)
    expect(twMerge(easeOut, easeInOut)).toBe(easeInOut)
  })
})

const REDUCE = 'motion-reduce:transition-none'

/**
 * Where a keyframe animation (`animate-*`) is allowed without a `motion-reduce`
 * variant: the loading indicators. They run for as long as something loads, and
 * it is not decided yet whether reduced motion should stop, slow or keep them.
 */
const KEYFRAME_ALLOWED = ['CubeLoadingSpinner/', 'CubeSkeleton/']

/**
 * Where a duration or easing may be written by hand: the keyframe shorthands of
 * those same loading indicators (`1.5s ease-in-out infinite`). They keep their
 * own timing until it is decided what reduced motion does to them.
 */
const TIMING_ALLOWED = ['theme/tokens/utils/animations.ts']

/**
 * The class lists written as string literals, read from the syntax tree: a
 * comment, an apostrophe in JSX text, or a `//` inside a string cannot confuse
 * it. A template literal with `${}` is one list, its parts joined by a space.
 */
const classLists = (source: string, path = 'file') => {
  const file = ts.createSourceFile(
    path,
    source,
    ts.ScriptTarget.Latest,
    true,
    path.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  )
  const lists: string[] = []
  const visit = (node: ts.Node): void => {
    if (ts.isStringLiteralLike(node)) {
      lists.push(node.text)
      return
    }
    if (ts.isTemplateExpression(node)) {
      lists.push(
        [node.head.text, ...node.templateSpans.map((s) => s.literal.text)].join(
          ' ',
        ),
      )
      node.templateSpans.forEach((span) => visit(span.expression))
      return
    }
    ts.forEachChild(node, visit)
  }
  visit(file)
  return lists
}

// A sentence in a string, such as "a transition of ...", also has the word
// `transition`. A list with a word like "of" or "the" is not a class list.
const PROSE = /^(?:a|an|the|of|to|is|and|or|in|on|for|with|that|this)$/i

const isTransition = (token: string) =>
  /^(?:[a-z-]+:)*transition(?:-(?!none$)[^\s]+)?$/.test(token) &&
  !token.startsWith('motion-reduce:')

const isClassList = (tokens: string[]) => !tokens.some((t) => PROSE.test(t))

const isKeyframe = (token: string) => /^(?:[a-z-]+:)*animate-/.test(token)

// A duration or easing written by hand: `duration-200`, `ease-out`, a time in
// an arbitrary property. A zero delay is fine.
const isHandWritten = (token: string) =>
  /^(?:[a-z-]+:)*duration-\d+$/.test(token) ||
  /^(?:[a-z-]+:)*ease-(?:linear|in|out|in-out)$/.test(token) ||
  /^\[transition-[a-z-]+:.*(?<![\w.-])(?:[1-9]\d*|0\.\d*[1-9]\d*)m?s\b/.test(
    token,
  )

/** What is wrong with the motion in a source file, as readable lines. */
const findMotionProblems = (source: string, path = 'file') => {
  const problems: string[] = []
  const isAllowed = KEYFRAME_ALLOWED.some((dir) => path.includes(dir))
  const isTimingAllowed = TIMING_ALLOWED.includes(path)

  for (const list of classLists(source, path)) {
    const tokens = list.split(/\s+/).filter(Boolean)

    if (
      isClassList(tokens) &&
      tokens.some(isTransition) &&
      !tokens.includes(REDUCE)
    ) {
      problems.push(`${path}: "${list}" has a transition and no ${REDUCE}`)
    }
    if (tokens.some(isKeyframe) && !isAllowed) {
      problems.push(`${path}: "${list}" runs a keyframe animation`)
    }
    for (const token of tokens.filter(isHandWritten)) {
      if (isTimingAllowed) continue
      problems.push(`${path}: ${token} is written by hand, use a motion token`)
    }
  }

  return problems
}

/** Every source file of `src`, except tests and stories, as `a/b.ts`. */
const sourceFiles = (dir = ''): string[] =>
  readdirSync(join(srcDir, dir), { withFileTypes: true }).flatMap((entry) => {
    const path = dir ? `${dir}/${entry.name}` : entry.name
    if (entry.isDirectory()) return sourceFiles(path)
    return /\.tsx?$/.test(entry.name) &&
      !/\.(test|stories)\.tsx?$/.test(entry.name)
      ? [path]
      : []
  })

describe('motion in the components', () => {
  it('finds a transition with no reduced motion variant', () => {
    expect(findMotionProblems(`const a = 'transition-colors'`)).toHaveLength(1)
    expect(
      findMotionProblems(`const a = 'transition-[opacity,visibility] flex'`),
    ).toHaveLength(1)
    expect(
      findMotionProblems(
        `const a = 'transition-colors ${REDUCE} duration-[var(--cube-duration-fast)]'`,
      ),
    ).toEqual([])
    expect(findMotionProblems(`const a = 'transition-none'`)).toEqual([])
  })

  it('finds a duration or easing written by hand', () => {
    const lists = [
      'duration-200',
      'md:duration-300',
      'ease-in-out',
      '[transition-duration:200ms,0ms]',
    ]
    for (const list of lists) {
      expect(
        findMotionProblems(`const a = '${list} ${REDUCE}'`),
        list,
      ).toHaveLength(1)
    }
    expect(
      findMotionProblems(
        `const a = '[transition-duration:var(--cube-duration-base),0ms] ${REDUCE}'`,
      ),
    ).toEqual([])
  })

  it('finds a keyframe animation outside the loading indicators', () => {
    const source = `const a = 'animate-pulse'`

    expect(findMotionProblems(source, 'CubeToast/x.ts')).toHaveLength(1)
    expect(findMotionProblems(source, 'CubeSkeleton/x.tsx')).toEqual([])
  })

  it('allows a hand-written timing only in the loading indicators', () => {
    const source = `const a = 'cube-skeleton 1.5s ease-in-out infinite'`

    expect(findMotionProblems(source, 'CubeToast/x.ts')).toHaveLength(1)
    expect(
      findMotionProblems(source, 'theme/tokens/utils/animations.ts'),
    ).toEqual([])
  })

  it('reads strings, not the text around them', () => {
    // A `//` inside a string is not a comment.
    expect(
      findMotionProblems(`const a = 'bg-[url(//cdn/x.png)] transition-colors'`),
    ).toHaveLength(1)
    // An apostrophe in JSX text does not pair with a later quote.
    expect(
      findMotionProblems(
        `const a = <p>don't <i className='transition-colors' /></p>`,
        'x.tsx',
      ),
    ).toHaveLength(1)
    // A template literal is one list, whatever sits in `${}`.
    expect(
      findMotionProblems(`const a = \`transition-colors \${b} ${REDUCE}\``),
    ).toEqual([])
    expect(
      findMotionProblems(`const a = \`transition-colors \${b}\``),
    ).toHaveLength(1)
  })

  it('does not read comments or the words of a sentence', () => {
    const source = `// a transition-colors here\n/* duration-200 */\nconst a = "a transition of 200ms"`

    expect(findMotionProblems(source)).toEqual([])
  })

  it('has no transition without reduced motion, and no duration by hand, anywhere in src', () => {
    const files = sourceFiles()
    const withTransition = files.filter((file) =>
      classLists(read(file), file).some((list) =>
        list.split(/\s+/).some(isTransition),
      ),
    )

    // The scan must be looking at the right things: files outside the
    // components, and a file that does have a transition.
    expect(files).toContain('theme/tokens/cubePreset.ts')
    expect(withTransition).toContain(
      'components/CubeToggle/cubeToggleStyles.ts',
    )
    expect(
      files.flatMap((file) => findMotionProblems(read(file), file)),
    ).toEqual([])
  })
})
