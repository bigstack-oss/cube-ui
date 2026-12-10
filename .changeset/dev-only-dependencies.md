---
'@bigstack-oss/cube-ui': patch
---

Installing cube-ui no longer installs Storybook. Packages used only to build or document cube-ui moved to `devDependencies`: `storybook`, `@storybook/react`, `@storybook/react-vite`, `vite-plugin-svgr`, `autoprefixer`, `@types/lodash`, `classnames`, `prism-react-renderer` and `@fontsource/*`; the unused `prop-types` is removed. A new app now installs 88 packages instead of 272. cube-ui's CSS never loaded the `@fontsource` fonts: the app loads them, and an app that imports `@fontsource/inter`, `@fontsource/urbanist` or `@fontsource/noto-sans-tc` should list them in its own dependencies. The README's new Fonts section lists the weights the components use.
