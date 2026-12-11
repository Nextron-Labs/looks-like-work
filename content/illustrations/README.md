# Your own pictures (optional)

The reconstructed screens are drawn in code, in `src/illustrations/panels.mjs`,
so their text can be translated in `content/translations/<lang>/illustrations.yaml`.

To use a picture of your own instead, put an SVG here with the same file name
that the example names under `illustration.panels[].file`, for example
`shared-file-1.svg`. It is then used in every language. For one language
only, put it in a subfolder named after the language, for example
`content/illustrations/de/shared-file-1.svg`.

Your SVG needs a `viewBox`. Numbered marks are groups with
`data-anno="name"`; the example's `legend` lines and its clip steps
(`show: [name]`) refer to them. `npm run check` tells you when they don't match.
Keep pictures inert: invented names, `.example` addresses, no real logos.
