// The reconstructed screens, per language.
//
// Most pictures are drawn in code (src/illustrations/panels.mjs), so their
// text can be translated through content/translations/<lang>/illustrations.yaml.
// A hand-made SVG can be used instead: put it in content/illustrations/
// (or content/illustrations/<lang>/ for one language) and name it in the
// example's illustration.panels[].file.

import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { useStrings, seenStrings } from '../../src/illustrations/lib.mjs';
import { buildPanels } from '../../src/illustrations/panels.mjs';
import { readYamlIfExists, translationDir } from './i18n.mjs';

const ROOT = join(import.meta.dirname, '..', '..');
const cache = new Map();

export function illustrationTable(lang) {
  if (lang === 'en') return {};
  return readYamlIfExists(join(translationDir(ROOT, lang), 'illustrations.yaml')) || {};
}

export function panelsFor(lang) {
  if (cache.has(lang)) return cache.get(lang);
  useStrings(illustrationTable(lang));
  const raw = buildPanels();
  useStrings({});
  const out = Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, v.replace(/\n{2,}/g, '\n')]));
  cache.set(lang, out);
  return out;
}

// Every English string that appears in a drawn picture, for translators.
export function englishIllustrationStrings() {
  panelsFor('en');
  useStrings({});
  buildPanels();
  return seenStrings().filter((s) => /\p{L}{2,}|[€$£]/u.test(s));
}

// The SVG source for one panel file in one language.
export function illustrationSource(file, lang = 'en') {
  for (const p of [join(ROOT, 'content', 'illustrations', lang, file), join(ROOT, 'content', 'illustrations', file)]) {
    if (existsSync(p)) return readFileSync(p, 'utf8');
  }
  const drawn = panelsFor(lang)[file.replace(/\.svg$/, '')];
  if (drawn) return drawn;
  return null;
}
