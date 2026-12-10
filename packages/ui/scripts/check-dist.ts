// Load every entry in package.json "exports" with plain Node, the way a
// consumer's test runner, SSR or Node script does. Bundlers resolve imports
// that Node refuses (for example a subpath without its file extension in a
// package that has no "exports" map), so only a plain Node load catches them.
// It also checks that each format points to its own type declarations: in a
// "type": "module" package, `.d.ts` describes ES modules, so `require` needs
// `.d.cts` or TypeScript rejects the import in a CommonJS project.
import { existsSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

type FormatTarget = { types: string; default: string }
type ExportTarget = string | { import?: FormatTarget; require?: FormatTarget }

const expectedTypesExtension = { import: '.d.ts', require: '.d.cts' } as const

const packageRoot = join(dirname(fileURLToPath(import.meta.url)), '..')
const { exports } = JSON.parse(
  readFileSync(join(packageRoot, 'package.json'), 'utf8'),
) as { exports: Record<string, ExportTarget> }
const requireCjs = createRequire(import.meta.url)
const failures: string[] = []

for (const [subpath, target] of Object.entries(exports)) {
  // String targets are stylesheets, not JavaScript.
  if (typeof target === 'string') continue

  for (const [format, entry] of [
    ['import', target.import],
    ['require', target.require],
  ] as const) {
    if (!entry) continue
    const path = join(packageRoot, entry.default)
    const typesPath = join(packageRoot, entry.types)
    try {
      if (!entry.types.endsWith(expectedTypesExtension[format])) {
        throw new Error(
          `types must be a ${expectedTypesExtension[format]} file, got ${entry.types}`,
        )
      }
      if (!existsSync(typesPath)) throw new Error(`missing ${entry.types}`)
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
