// Shows how complete each translation is, and what doesn't line up with the
// English source.
//
//   npm run translations            all languages
//   npm run translations -- de      one language
//   npm run translations -- de -v   list every missing field

import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import YAML from 'yaml';
import { ROOT, CONTENT, parseFrontMatter } from './lib/content.mjs';
import { LANGUAGES, overlay, newReport, translationDir, readYamlIfExists, NOTHING, PROTECTED } from './lib/i18n.mjs';
import { englishIllustrationStrings } from './lib/illustrations.mjs';

const args = process.argv.slice(2);
const verbose = args.includes('-v') || args.includes('--verbose');
const langs = args.filter((a) => !a.startsWith('-'));
const targets = (langs.length ? langs : Object.keys(LANGUAGES).filter((l) => l !== 'en'));

let problems = 0;

function show(label, report, { extraNote } = {}) {
  const bad = [...report.extra.map((p) => `not in the English source: ${p}`),
    ...report.protected.map((p) => `must not be translated (leave it out): ${p}`),
    ...report.wrongType.map((p) => `different shape from the English (text vs. list): ${p}`),
    ...report.length.map((p) => `list length differs: ${p}`)];
  problems += bad.length;
  const status = report.missing.length ? `${report.missing.length} untranslated` : 'complete';
  console.log(`  ${bad.length ? '✗' : report.missing.length ? '·' : '✓'} ${label}: ${status}${extraNote ? `, ${extraNote}` : ''}`);
  for (const b of bad) console.log(`      ${b}`);
  if (verbose) for (const m of report.missing) console.log(`      missing: ${m}`);
}

for (const lang of targets) {
  if (!LANGUAGES[lang]) {
    console.error(`Unknown language "${lang}". Known: ${Object.keys(LANGUAGES).join(', ')}`);
    process.exit(1);
  }
  const dir = translationDir(ROOT, lang);
  console.log(`\n${LANGUAGES[lang].name} (${lang}): content/translations/${lang}/`);

  for (const name of ['site.yaml', 'ui.yaml']) {
    const enPath = join(CONTENT, name);
    if (!existsSync(enPath)) continue;
    const en = YAML.parse(readFileSync(enPath, 'utf8'));
    let tr;
    try {
      tr = readYamlIfExists(join(dir, name));
    } catch (e) {
      console.log(`  ✗ ${e.message}`);
      problems++;
      continue;
    }
    const report = newReport();
    overlay(en, tr, report, '', name === 'ui.yaml' ? NOTHING : PROTECTED);
    show(name, report);
  }

  for (const name of ['about.md', 'email.md']) {
    const ok = existsSync(join(dir, name)) && readFileSync(join(dir, name), 'utf8').trim();
    console.log(`  ${ok ? '✓' : '·'} ${name}: ${ok ? 'present' : 'missing (English is used)'}`);
  }

  // Illustrations: a table from English text to translated text.
  let table;
  try {
    table = readYamlIfExists(join(dir, 'illustrations.yaml')) || {};
  } catch (e) {
    console.log(`  ✗ ${e.message}`);
    problems++;
    table = {};
  }
  const enStrings = englishIllustrationStrings();
  const known = new Set(enStrings);
  const unknown = Object.keys(table).filter((k) => !known.has(k));
  // "" means "same as English" (names, addresses, codes); a missing key is untranslated.
  const missing = enStrings.filter((s) => !(s in table));
  const same = enStrings.filter((s) => s in table && !table[s]);
  problems += unknown.length;
  const kept = same.length ? `, ${same.length} kept as in English` : '';
  console.log(`  ${unknown.length ? '✗' : missing.length ? '·' : '✓'} illustrations.yaml: ${missing.length ? `${missing.length} of ${enStrings.length} strings untranslated${kept} (run node scripts/lib/illustration-stub.mjs ${lang} to list them)` : `complete${kept}`}`);
  for (const u of unknown) console.log(`      not an English string in the pictures: ${JSON.stringify(u)}`);
  if (verbose) for (const m of missing) console.log(`      missing: ${JSON.stringify(m)}`);

  const enFiles = readdirSync(join(CONTENT, 'examples')).filter((f) => f.endsWith('.md')).sort();
  for (const file of enFiles) {
    const en = parseFrontMatter(readFileSync(join(CONTENT, 'examples', file), 'utf8'), file);
    const trPath = join(dir, 'examples', file);
    if (!existsSync(trPath)) {
      console.log(`  · examples/${file}: missing (English is used)`);
      continue;
    }
    let tr;
    try {
      tr = parseFrontMatter(readFileSync(trPath, 'utf8'), `translations/${lang}/examples/${file}`);
    } catch (e) {
      console.log(`  ✗ ${e.message}`);
      problems++;
      continue;
    }
    const report = newReport();
    overlay(en.data, tr.data, report);
    if (!tr.body.trim() && en.body.trim()) report.missing.push('(research notes below the front matter)');
    const from = tr.data?.translated_from ? String(tr.data.translated_from instanceof Date ? tr.data.translated_from.toISOString().slice(0, 10) : tr.data.translated_from) : '';
    const reviewed = String(en.data.reviewed instanceof Date ? en.data.reviewed.toISOString().slice(0, 10) : en.data.reviewed);
    let note = '';
    if (!from) note = 'no translated_from date';
    else if (from < reviewed) note = `English was updated on ${reviewed}, translation is from ${from}`;
    show(`examples/${file}`, report, { extraNote: note });
  }
  for (const file of existsSync(join(dir, 'examples')) ? readdirSync(join(dir, 'examples')) : []) {
    if (file.endsWith('.md') && !enFiles.includes(file)) {
      console.log(`  ✗ examples/${file}: no English example with this file name`);
      problems++;
    }
  }
}

console.log(problems ? `\n${problems} problem(s) to fix.` : '\nNo problems. Untranslated text falls back to English.');
process.exit(problems ? 1 : 0);
