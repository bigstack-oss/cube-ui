import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import ts from 'typescript'

// Support for the tests that scan the source files for a class rule
// (`motion.test.ts`, `scrollbar.test.ts`). Not part of the package.

/** `src`, two folders up from here. */
export const srcDir = join(import.meta.dirname, '..', '..')

/**
 * A sentence in a string, such as "a transition of ...", has words that a class
 * list never has. A string with one of them is prose, not a class list.
 */
export const PROSE = /^(?:a|an|the|of|to|is|and|or|in|on|for|with|that|this)$/i

/**
 * The class lists written as string literals, read from the syntax tree: a
 * comment, an apostrophe in JSX text, or a `//` inside a string cannot confuse
 * it. A template literal with `${}` is one list, its parts joined by a space.
 */
export const classLists = (source: string, path = 'file') => {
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

/** Every source file of `src`, except tests and stories, as `a/b.ts`. */
export const sourceFiles = (dir = ''): string[] =>
  readdirSync(join(srcDir, dir), { withFileTypes: true }).flatMap((entry) => {
    const path = dir ? `${dir}/${entry.name}` : entry.name
    if (entry.isDirectory()) return sourceFiles(path)
    return /\.tsx?$/.test(entry.name) &&
      !/\.(test|stories)\.tsx?$/.test(entry.name)
      ? [path]
      : []
  })
