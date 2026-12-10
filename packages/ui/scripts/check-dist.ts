// Load every entry in package.json "exports" with plain Node, the way a
// consumer's test runner, SSR or Node script does. Bundlers resolve imports
// that Node refuses (for example a subpath without its file extension in a
// package that has no "exports" map), so only a plain Node load catches them.
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

type ExportTarget = string | { import?: string; require?: string }

const packageRoot = join(dirname(fileURLToPath(import.meta.url)), '..')
const { exports } = JSON.parse(
  readFileSync(join(packageRoot, 'package.json'), 'utf8'),
) as { exports: Record<string, ExportTarget> }
const requireCjs = createRequire(import.meta.url)
const failures: string[] = []

for (const [subpath, target] of Object.entries(exports)) {
  // String targets are stylesheets, not JavaScript.
  if (typeof target === 'string') continue

  for (const [format, file] of [
    ['import', target.import],
    ['require', target.require],
  ] as const) {
    if (!file) continue
    const path = join(packageRoot, file)
    try {
      if (format === 'import') await import(pathToFileURL(path).href)
      else requireCjs(path)
      // CLI status output, not debug logging.
      // eslint-disable-next-line no-console
      console.log(`ok    ${subpath} (${format})`)
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      failures.push(`${subpath} (${format}): ${message.split('\n')[0]}`)
      // CLI status output, not debug logging.
      // eslint-disable-next-line no-console
      console.log(`FAIL  ${subpath} (${format})`)
    }
  }
}

if (failures.length > 0) {
  console.error(`\n${failures.length} entry point(s) fail to load in Node:`)
  for (const failure of failures) console.error(`  ${failure}`)
  process.exit(1)
}
