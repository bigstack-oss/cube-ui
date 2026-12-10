---
'@bigstack-oss/cube-ui': patch
---

The package now loads in plain Node (Vitest, SSR, Node scripts), not only through a bundler. The ESM build imports `tailwindcss/defaultTheme.js`, `dayjs/plugin/utc.js`, `dayjs/locale/zh-tw.js` and per-method `lodash/<name>.js`, which Node can resolve. The CommonJS build is now `dist/*.cjs`, so `require('@bigstack-oss/cube-ui')` works; before, Node read the `.js` files as ES modules and failed. `require` now resolves to its own type declarations (`dist/*.d.cts`), so TypeScript accepts the import in a CommonJS project. Apps can drop workarounds such as Vitest's `server.deps.inline: ['@bigstack-oss/cube-ui']`.
