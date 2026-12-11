// Bundled fonts (all SIL Open Font License, from the @fontsource packages).
// Each look names the families it uses; the website gets them as files, the
// handout and the clips get file:// URLs or embedded data.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT } from './content.mjs';

export const FAMILIES = {
  'Atkinson Next': { pkg: 'atkinson-hyperlegible-next', faces: [[400, 'normal'], [400, 'italic'], [700, 'normal'], [800, 'normal']] },
  'Atkinson Mono': { pkg: 'atkinson-hyperlegible-mono', faces: [[400, 'normal'], [700, 'normal']] },
  Nunito: { pkg: 'nunito', faces: [[400, 'normal'], [400, 'italic'], [700, 'normal'], [800, 'normal'], [900, 'normal']] },
};

// [{ family, weight, style, path, name }] for a list of family names.
export function faces(families) {
  return families.flatMap((family) => {
    const f = FAMILIES[family];
    if (!f) throw new Error(`Unknown font family "${family}" (see scripts/lib/fonts.mjs)`);
    return f.faces.map(([weight, style]) => ({
      family, weight, style,
      path: join(ROOT, 'node_modules', '@fontsource', f.pkg, 'files', `${f.pkg}-latin-${weight}-${style}.woff2`),
      name: `${f.pkg}-${weight}-${style}.woff2`,
    }));
  });
}

export function licenseFiles(families) {
  return [...new Set(families.map((family) => FAMILIES[family].pkg))]
    .map((pkg) => ({ path: join(ROOT, 'node_modules', '@fontsource', pkg, 'LICENSE'), name: `OFL-${pkg}.txt` }));
}

// @font-face rules. `base` is a URL prefix for the website; without it the
// rules point at node_modules (fast, for rendering) or embed the font data.
export function fontFaceCss(families, { embed = false, base = null } = {}) {
  return faces(families).map((f) => {
    let src;
    if (base !== null) src = `${base}${f.name}`;
    else if (embed) src = `data:font/woff2;base64,${readFileSync(f.path).toString('base64')}`;
    else src = pathToFileURL(f.path).href;
    return `@font-face { font-family: "${f.family}"; font-weight: ${f.weight}; font-style: ${f.style}; font-display: swap; src: url("${src}") format("woff2"); }`;
  }).join('\n');
}
