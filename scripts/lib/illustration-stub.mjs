// Writes content/translations/<lang>/illustrations.yaml with every English
// string from the drawn pictures, keeping translations that already exist.
//   node scripts/lib/illustration-stub.mjs de fr es
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { useStrings, seenGroups } from '../../src/illustrations/lib.mjs';
import { buildPanels } from '../../src/illustrations/panels.mjs';
import { illustrationTable } from './illustrations.mjs';

useStrings({});
const names = Object.keys(buildPanels());
const groups = seenGroups().slice(-names.length);
const q = (s) => JSON.stringify(s);
for (const lang of process.argv.slice(2)) {
  const existing = illustrationTable(lang);
  const done = new Set();
  const out = [
    '# Text in the reconstructed screens, from English to this language.',
    '# Leave a value empty ("") to keep the English, for example for names,',
    '# addresses, codes and product names. "\\n" is a line break: keep the same',
    '# number of lines, and keep each line about as long as the English one,',
    '# because the screens have fixed space. Check with: npm run illustrations',
    '',
  ];
  groups.forEach((g, i) => {
    const strings = g.strings.filter((s) => /\p{L}{2,}|[€$£]/u.test(s) && !done.has(s));
    if (!strings.length) return;
    out.push(`# ${names[i]}: ${g.title}`);
    for (const s of strings) {
      done.add(s);
      out.push(`${q(s)}: ${q(existing[s] ?? '')}`);
    }
    out.push('');
  });
  mkdirSync(join('content', 'translations', lang), { recursive: true });
  writeFileSync(join('content', 'translations', lang, 'illustrations.yaml'), out.join('\n'));
  console.log(`${lang}: ${done.size} strings`);
}
