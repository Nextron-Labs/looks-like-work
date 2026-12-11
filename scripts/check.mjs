// Checks the kit before you publish it, in every language in config.yaml:
//   - every example has the required fields, valid sources and alt text
//   - illustration legends match the numbered marks in each picture
//   - clip steps only highlight marks that exist
//   - review dates aren't in the future or more than a year old
//   - translations aren't older than the English they were made from
//   - clips and handouts aren't older than the content
//   - every link inside dist/ points at a file that exists
//
//   npm run check
//   npm run check -- --links     also request every source URL (needs network)

import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { ROOT, loadConfig, loadAll, handoutFingerprint, handoutFiles, clipFingerprint, parseFrontMatter } from './lib/content.mjs';
import { illustrationSource } from './lib/illustrations.mjs';
import { translationDir, LANGUAGES } from './lib/i18n.mjs';

const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

let settings;
const all = {};
try {
  settings = loadConfig();
  for (const l of settings.languages) all[l] = loadAll(l);
} catch (e) {
  console.error(`✗ ${e.message}`);
  process.exit(1);
}
const config = settings;
const { examples } = all[settings.languages[0]];
const today = new Date().toISOString().slice(0, 10);
const yearAgo = new Date(Date.now() - 365 * 864e5).toISOString().slice(0, 10);

function annos(file, lang = 'en') {
  const svg = illustrationSource(file, lang) || '';
  return [...svg.matchAll(/data-anno="([^"]+)"/g)].map((m) => m[1]);
}

// Pictures in each language must keep the same numbered marks as in English.
for (const lang of settings.languages.filter((l) => l !== 'en')) {
  for (const ex of all[lang].examples) {
    for (const p of ex.illustration.panels) {
      if (annos(p.file, lang).join() !== annos(p.file).join()) err(`${lang}: ${p.file} has different numbered marks than the English picture`);
    }
  }
}

// Translations made from an older English text.
for (const lang of settings.languages.filter((l) => l !== 'en')) {
  const dir = join(translationDir(ROOT, lang), 'examples');
  for (const ex of examples) {
    const p = join(dir, ex.file);
    if (!existsSync(p)) { warn(`${lang}: ${ex.file} isn't translated yet; the English text is shown.`); continue; }
    const from = String(parseFrontMatter(readFileSync(p, 'utf8'), p).data.translated_from || '');
    if (!from) warn(`${lang}: ${ex.file} has no translated_from date.`);
    else if (from < ex.reviewed) warn(`${lang}: ${ex.file} was translated from the ${from} text; the English was reviewed on ${ex.reviewed}. Update the translation, then translated_from.`);
  }
}

for (const ex of examples) {
  const where = `${ex.file || ex.id}`;
  if (ex.reviewed > today) err(`${where}: reviewed date ${ex.reviewed} is in the future`);
  else if (ex.reviewed < yearAgo) warn(`${where}: last reviewed ${ex.reviewed}, more than a year ago`);
  for (const s of ex.sources) {
    if (!/^https:\/\//.test(s.url)) err(`${where}: source URL should start with https:// (${s.url})`);
    if (s.published && s.published > today) err(`${where}: source "${s.title}" has a publication date in the future`);
  }
  const panelAnnos = ex.illustration.panels.map((p) => annos(p.file));
  ex.illustration.panels.forEach((p, i) => {
    const n = panelAnnos[i].length;
    const l = (p.legend || []).length;
    if (n !== l) err(`${where}: ${p.file} has ${n} numbered mark(s) but ${l} legend line(s)`);
  });
  if (ex.in_tour && !ex.clip) warn(`${where}: in the tour but has no clip steps`);
  for (const [k, step] of (ex.clip?.steps || []).entries()) {
    const idx = step.panels || [1];
    for (const n of idx) if (!ex.illustration.panels[n - 1]) err(`${where}: clip step ${k + 1} uses panel ${n}, which doesn't exist`);
    const avail = new Set(idx.flatMap((n) => panelAnnos[n - 1] || []));
    for (const name of step.show || []) if (!avail.has(name)) err(`${where}: clip step ${k + 1} shows "${name}", which isn't on its panel(s)`);
    if (!step.visual) err(`${where}: clip step ${k + 1} needs a "visual" line for the text version`);
  }
}

// Handout cards
const cards = examples.filter((e) => e.handout_card).sort((a, b) => a.handout_card.position - b.handout_card.position);
if (cards.length < 4 || cards.length > 7) err(`The handout needs 4 to 7 examples with handout_card; found ${cards.length}`);
const positions = cards.map((c) => c.handout_card.position);
if (new Set(positions).size !== positions.length) err('Two handout cards share the same position');

// Generated files, per language
const clipInfoPath = join(ROOT, 'media', 'clips', 'build-info.json');
const clipInfo = existsSync(clipInfoPath) ? JSON.parse(readFileSync(clipInfoPath, 'utf8')) : {};
const hInfoPath = join(ROOT, 'handout', 'build-info.json');
const hInfo = existsSync(hInfoPath) ? JSON.parse(readFileSync(hInfoPath, 'utf8')) : {};
for (const lang of settings.languages) {
  const L = all[lang];
  for (const ex of L.examples.filter((e) => e.in_tour && e.clip)) {
    if (!existsSync(join(ROOT, 'media', 'clips', lang, `${ex.id}.mp4`))) warn(`${lang}: no clip for tour stop "${ex.id}". Run "npm run clips".`);
    else if (clipInfo[`${lang}/${ex.id}`] !== clipFingerprint(ex, L)) warn(`${lang}: the clip for "${ex.id}" is older than its content. Run "npm run clips".`);
  }
  const pdf = handoutFiles(lang).pdf;
  if (!existsSync(pdf)) warn(`${lang}: no handout PDF yet. Run "npm run handout".`);
  else if (hInfo.fingerprints?.[lang] !== handoutFingerprint(lang)) {
    warn(`${lang}: the handout is older than the content or config.yaml. Run "npm run handout".`);
  } else {
    const raw = readFileSync(pdf, 'latin1');
    const pages = (raw.match(/\/Type\s*\/Page(?!s)/g) || []).length;
    if (pages !== 1) err(`${lang}: the handout PDF has ${pages} pages; it should have 1.`);
  }
}

if (!config.reportConfigured) warn('No reporting contact in config.yaml. The kit tells people to find IT or security in the company directory.');

// Internal links in dist/
const DIST = join(ROOT, 'dist');
if (existsSync(join(DIST, 'index.html'))) {
  const files = [];
  const walk = (d) => readdirSync(d).forEach((f) => {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html')) files.push(p);
  });
  walk(DIST);
  for (const lang of settings.languages) {
    if (!existsSync(join(DIST, lang, 'index.html'))) err(`dist/${lang}/ is missing. Run "npm run build".`);
  }
  let checked = 0;
  for (const f of files) {
    if (f === join(DIST, '404.html')) continue;
    const html = readFileSync(f, 'utf8');
    for (const m of html.matchAll(/(?:href|src|poster)="([^"]+)"/g)) {
      const url = m[1];
      if (/^(https?:|mailto:|tel:|data:|#)/.test(url)) continue;
      const target = join(dirname(f), url.split('#')[0].split('?')[0]);
      checked++;
      if (!existsSync(target)) err(`dist/${relative(DIST, f)} links to ${url}, which doesn't exist`);
      const hash = url.split('#')[1];
      if (hash && existsSync(target) && target.endsWith('.html')) {
        const t = readFileSync(target, 'utf8');
        if (!t.includes(`id="${hash}"`)) err(`dist/${relative(DIST, f)} links to #${hash} in ${url}, which has no such id`);
      }
    }
  }
  console.log(`Checked ${checked} internal links in ${files.length} pages.`);
} else {
  warn('dist/ hasn\'t been built, so internal links weren\'t checked. Run "npm run build".');
}

// Optional: request every source URL.
if (process.argv.includes('--links')) {
  const urls = [...new Set(examples.flatMap((e) => e.sources.map((s) => s.url)))];
  console.log(`Requesting ${urls.length} source URLs…`);
  await Promise.all(urls.map(async (url) => {
    try {
      const res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(20000), headers: { 'User-Agent': 'Mozilla/5.0 (link check)' } });
      // Some publishers answer automated requests with 403 or even 404, so
      // these are notes to check by hand, not failures.
      if (res.status >= 400) warn(`Source answered ${res.status}. Open it in a browser to confirm: ${url}`);
    } catch (e) {
      warn(`Couldn't reach ${url}: ${e.cause?.code || e.message}`);
    }
  }));
}

for (const w of warnings) console.log(`! ${w}`);
for (const e of errors) console.log(`✗ ${e}`);
console.log(errors.length ? `${errors.length} problem(s) to fix.` : `✓ ${examples.length} examples in ${settings.languages.length} language(s) (${settings.languages.map((l) => LANGUAGES[l].name).join(', ')}) look good${warnings.length ? ` (${warnings.length} note(s) above)` : ''}.`);
process.exit(errors.length ? 1 : 0);
