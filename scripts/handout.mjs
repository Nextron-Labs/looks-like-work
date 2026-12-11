// Renders the one-page handout from content/ and config.yaml, in every
// language listed in config.yaml:
//   handout/looks-like-work-handout-<lang>.pdf    A4, one page, for printing
//   handout/looks-like-work-handout-<lang>.png    the same page as an image
//   handout/looks-like-work-email-<lang>.png      single column, for an email body
//   handout/looks-like-work-handout-<lang>.html   standalone, editable print source
//
//   npm run handout
//   npm run handout -- --lang de     one language only

import { writeFileSync, readFileSync, mkdirSync, statSync, renameSync, rmSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { ROOT, loadConfig, loadAll, handoutFingerprint, handoutFiles } from './lib/content.mjs';
import { fontFaceCss } from './lib/fonts.mjs';
import { launchBrowser } from './lib/browser.mjs';
import { handoutHtml } from '../src/handout/template.mjs';
import { getLook } from '../src/looks/index.mjs';

// Options: --look <id> overrides config.yaml, --out <dir> writes elsewhere.
const argv = process.argv.slice(2);
const opt = (name) => { const i = argv.indexOf(`--${name}`); return i >= 0 ? argv[i + 1] : undefined; };
const OUT = opt('out') ? resolve(opt('out')) : join(ROOT, 'handout');
mkdirSync(OUT, { recursive: true });
const settings = loadConfig();
const languages = opt('lang') ? [opt('lang')] : settings.languages;
for (const l of languages) if (!settings.languages.includes(l)) throw new Error(`--lang ${l}: not in config.yaml's languages (${settings.languages.join(', ')})`);
const look = getLook(opt('look') || settings.look);
const lookCssPath = join(ROOT, 'src', 'looks', `${look.id}.handout.css`);
const lookCss = existsSync(lookCssPath) ? readFileSync(lookCssPath, 'utf8') : '';
const renderCss = fontFaceCss(look.families);
// If long contact details push the page over, the A4 layout is scaled down a
// little, but never below 90%, so the text stays legible when printed.
const FITS = [1, 0.97, 0.94, 0.92, 0.9];

const infoPath = join(OUT, 'build-info.json');
const info = existsSync(infoPath) ? JSON.parse(readFileSync(infoPath, 'utf8')) : {};
info.fingerprints = info.fingerprints || {};
const browser = await launchBrowser();
try {
  for (const lang of languages) await render(lang);
} finally {
  await browser.close();
}
writeFileSync(infoPath, JSON.stringify({
  ...info,
  generated: new Date().toISOString().slice(0, 10),
  look: look.id,
  reportConfigured: settings.reportConfigured,
  tourUrl: settings.tourUrl || null,
}, null, 2) + '\n');
if (!settings.reportConfigured) console.log('Note: no reporting contact in config.yaml; the handouts point to the company directory.');

async function render(lang) {
  const { config, site, ui, examples } = loadAll(lang);
  const files = handoutFiles(lang, OUT);
  const cards = examples.filter((e) => e.handout_card);
  if (cards.length < 4 || cards.length > 7) {
    throw new Error(`The handout is designed for about six examples; found ${cards.length} with handout_card.`);
  }
  const args = { config, site, ui, examples, lang, fontCss: renderCss, lookCss };
  const email = handoutHtml({ ...args, variant: 'email' });
  let fit = 1;
  const tmp = join(ROOT, '.cache');
  mkdirSync(tmp, { recursive: true });

  // A4: PDF and PNG
  const a4Path = join(tmp, `handout-a4-${lang}.html`);
  const ctx = await browser.newContext({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  let overflow;
  for (fit of FITS) {
    writeFileSync(a4Path, handoutHtml({ ...args, variant: 'a4', fit }));
    await page.goto(`file://${a4Path}`);
    await page.evaluate(() => document.fonts.ready);
    overflow = await page.evaluate(() => {
      const sheet = document.querySelector('.sheet');
      const last = sheet.lastElementChild.getBoundingClientRect();
      const box = sheet.getBoundingClientRect();
      const cards = [...document.querySelectorAll('.card')].map((c) => c.scrollHeight - c.clientHeight);
      return { bottomGap: Math.round(box.bottom - last.bottom), cardOverflow: Math.max(...cards) };
    });
    if (overflow.bottomGap >= 0 && overflow.cardOverflow <= 1) break;
  }
  if (overflow.bottomGap < 0 || overflow.cardOverflow > 1) {
    throw new Error(`The ${lang} handout doesn't fit on one A4 page, even at ${Math.round(fit * 100)}% (${-overflow.bottomGap} px too tall). ` +
      'Shorten the contact details in config.yaml or the handout text in content/.');
  }

  // Standalone source: the same page with the fonts embedded, so it opens anywhere.
  writeFileSync(files.html,
    handoutHtml({ ...args, variant: 'a4', fontCss: fontFaceCss(look.families, { embed: true }), fit }));
  await page.pdf({
    path: files.pdf,
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
    tagged: true,
  });
  await page.screenshot({ path: files.a4png, fullPage: false });
  await ctx.close();

  // Email PNG: 640 CSS px at 2x = 1280 px wide
  const emailPath = join(tmp, `handout-email-${lang}.html`);
  writeFileSync(emailPath, email);
  const ctx2 = await browser.newContext({ viewport: { width: 640, height: 800 }, deviceScaleFactor: 2 });
  const page2 = await ctx2.newPage();
  await page2.goto(`file://${emailPath}`);
  await page2.evaluate(() => document.fonts.ready);
  const sheet = await page2.$('.sheet');
  await sheet.screenshot({ path: files.png });
  await ctx2.close();

  // Smaller PNGs: if ffmpeg is installed, reduce them to a 128-colour palette.
  // Text and flat colours survive this unchanged and the email image halves in
  // size. Without ffmpeg the full-colour PNGs are kept.
  const ff = spawnSync('ffmpeg', ['-version']);
  if (!ff.error && ff.status === 0) {
    for (const src of [files.png, files.a4png]) {
      const tmpPng = join(ROOT, '.cache', `q-${lang}.png`);
      const res = spawnSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-i', src,
        '-vf', 'split[a][b];[a]palettegen=max_colors=128:stats_mode=full[p];[b][p]paletteuse=dither=none', tmpPng]);
      if (res.status === 0 && statSync(tmpPng).size < statSync(src).size) renameSync(tmpPng, src);
      else rmSync(tmpPng, { force: true });
    }
  }

  // Check the PDF really has one page.
  const pdf = readFileSync(files.pdf, 'latin1');
  const pages = (pdf.match(/\/Type\s*\/Page(?!s)/g) || []).length;
  if (pages !== 1) throw new Error(`Expected a one-page PDF for ${lang}, got ${pages} pages.`);
  info.fingerprints[lang] = handoutFingerprint(lang);
  console.log(`  ${lang}: ${files.pdf.replace(ROOT + '/', '')} (1 A4 page${fit < 1 ? `, scaled to ${Math.round(fit * 100)}% to fit` : ''}), PNGs for email and A4`);
}
