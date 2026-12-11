// Renders the silent, captioned explainer clips from the illustrations and
// the clip steps in each example's front matter, in every language listed in
// config.yaml.
//   media/clips/<lang>/<id>.mp4   1280x720 H.264, captions burned into the picture
//   media/clips/<lang>/<id>.jpg   poster frame
//
//   npm run clips                       render clips whose content changed
//   npm run clips -- --force            render all clips again
//   npm run clips -- clickfix           render one clip (in every language)
//   npm run clips -- --lang de          one language only
//
// Needs a Chromium-based browser (see scripts/lib/browser.mjs) and ffmpeg.

import { writeFileSync, readFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { ROOT, loadConfig, loadAll, inlineSvg, svgViewBox, clipFingerprint, esc, md, plain, format, highlight } from './lib/content.mjs';
import { fontFaceCss } from './lib/fonts.mjs';
import { launchBrowser } from './lib/browser.mjs';
import { icon } from '../src/icons.mjs';
import { paletteCss } from '../src/palette.mjs';
import { getLook } from '../src/looks/index.mjs';

const MEDIA = join(ROOT, 'media', 'clips');
const TMP = join(ROOT, '.cache', 'clips');
const FADE = 0.45;
const args = process.argv.slice(2);
const force = args.includes('--force');
const langIdx = args.indexOf('--lang');
const langArg = langIdx >= 0 ? args[langIdx + 1] : null;
const only = args.filter((a, i) => !a.startsWith('--') && i !== langIdx + 1);

const ff = spawnSync('ffmpeg', ['-version']);
if (ff.error || ff.status !== 0) {
  console.error('ffmpeg is needed to render clips (https://ffmpeg.org). The committed clips in media/clips/ still work without it.');
  process.exit(1);
}

const settings = loadConfig();
const languages = langArg ? [langArg] : settings.languages;
for (const l of languages) if (!settings.languages.includes(l)) throw new Error(`--lang ${l}: not in config.yaml's languages (${settings.languages.join(', ')})`);
const infoPath = join(MEDIA, 'build-info.json');
mkdirSync(MEDIA, { recursive: true });
const info = existsSync(infoPath) ? JSON.parse(readFileSync(infoPath, 'utf8')) : {};
const clipCss = readFileSync(join(ROOT, 'src', 'clip.css'), 'utf8');
const fonts = fontFaceCss(getLook(settings.look).families);

// Reading time for a caption: about 13 characters a second, within limits.
function seconds(text, min, max) {
  return Math.min(max, Math.max(min, plain(text).length / 13 + 1.3));
}

function sceneHtml(L, ex, step, k, nSteps) {
  const panelIdx = step.panels || [1];
  const panels = panelIdx.map((n) => ex.illustration.panels[n - 1]);
  const boxes = panels.map((p, i) => {
    const vb = svgViewBox(p.file);
    if (step.zoom && panels.length === 1) return { w: step.zoom[2], h: step.zoom[3], zoom: step.zoom };
    return { w: vb.w, h: vb.h };
  });
  const gap = 36;
  const availW = 1200 - gap * (panels.length - 1);
  const availH = 520;
  const scale = Math.min(availH / Math.max(...boxes.map((b) => b.h)), availW / boxes.reduce((s, b) => s + b.w, 0), 1.9);
  const show = new Set(step.show || []);
  const svgs = panels.map((p, i) => {
    let svg = inlineSvg(p.file, `c${k}-p${i}`, { lang: L.lang });
    const b = boxes[i];
    svg = svg.replace('<svg', `<svg width="${Math.round(b.w * scale)}" height="${Math.round(b.h * scale)}"`);
    if (b.zoom) svg = svg.replace(/viewBox="[^"]*"/, `viewBox="${b.zoom.join(' ')}"`);
    // Show only the annotations this step asks for.
    svg = svg.replace(/<g([^>]*)data-anno="([^"]+)"([^>]*)>/g, (m, a, name, c) =>
      show.has(name) ? m : `<g${a}data-anno="${name}"${c} visibility="hidden">`);
    return `<div class="panel">${svg}</div>`;
  }).join('');
  return `<section class="frame" data-frame="${k}">
  <div class="stage">${svgs}</div>
  <span class="tag">${esc(L.ui.figure.reconstruction)}</span>
  <span class="stepno"><span class="tile">${icon(ex.icon)}</span>${k} / ${nSteps}</span>
  <div class="caption"><p>${md(step.caption)}</p></div>
</section>`;
}

function clipHtml(L, ex, stopNo) {
  const { ui, site } = L;
  const steps = ex.clip.steps;
  return `<!doctype html><html lang="${L.lang}"><head><meta charset="utf-8"><style>${fonts}\n${paletteCss()}\n${clipCss}</style></head><body class="c-${ex.color}">
<section class="frame title-card" data-frame="0">
  <span class="tile">${icon(ex.icon)}</span>
  <p class="kicker">${esc(format(ui.clip.kicker, { n: stopNo, group: ex.groupInfo.title }))}</p>
  <h1>${esc(ex.title)}</h1>
  <p class="sub">${esc(ex.tour.when)} · ${esc(ex.tour.who)}</p>
  <p class="brand">${highlight(site.brand)}</p>
</section>
${steps.map((s, i) => sceneHtml(L, ex, s, i + 1, steps.length)).join('\n')}
<section class="frame end-card" data-frame="${steps.length + 1}">
  <p class="kicker">${esc(ui.example.do_instead)}</p>
  <p class="now">${md(ex.do_now)}</p>
  <p class="then">${md(ex.carry_on)}</p>
  <p class="brand">${highlight(site.brand)}</p>
</section>
</body></html>`;
}

function encode(frames, out) {
  // frames: [{ png, dur }]; each image shows for dur seconds, with cross-fades.
  const inputs = [];
  frames.forEach((f, i) => {
    const len = f.dur + (i < frames.length - 1 ? FADE : 0);
    inputs.push('-loop', '1', '-framerate', '30', '-t', len.toFixed(3), '-i', f.png);
  });
  const filters = [];
  let prev = '[0:v]';
  let offset = 0;
  for (let i = 1; i < frames.length; i++) {
    offset += frames[i - 1].dur;
    const label = `[v${i}]`;
    filters.push(`${prev}[${i}:v]xfade=transition=fade:duration=${FADE}:offset=${offset.toFixed(3)}${label}`);
    prev = label;
  }
  const res = spawnSync('ffmpeg', [
    '-y', '-hide_banner', '-loglevel', 'error',
    ...inputs,
    '-filter_complex', `${filters.join(';')};${prev}format=yuv420p[out]`,
    '-map', '[out]', '-r', '30', '-c:v', 'libx264', '-preset', 'slow', '-crf', '23', '-tune', 'stillimage',
    '-movflags', '+faststart', '-an', out,
  ], { stdio: 'inherit' });
  if (res.status !== 0) throw new Error(`ffmpeg failed for ${out}`);
}

const browser = await launchBrowser();
let rendered = 0;
try {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  for (const lang of languages) {
  const L = loadAll(lang);
  const OUT = join(MEDIA, lang);
  mkdirSync(OUT, { recursive: true });
  const tourStops = L.examples.filter((e) => e.in_tour);
  const todo = tourStops.filter((ex) => ex.clip && (!only.length || only.includes(ex.id)));
  for (const ex of todo) {
    const key = `${lang}/${ex.id}`;
    const fp = clipFingerprint(ex, L);
    const mp4 = join(OUT, `${ex.id}.mp4`);
    if (!force && !only.length && info[key] === fp && existsSync(mp4)) continue;
    const dir = join(TMP, lang, ex.id);
    rmSync(dir, { recursive: true, force: true });
    mkdirSync(dir, { recursive: true });
    const htmlPath = join(dir, 'clip.html');
    writeFileSync(htmlPath, clipHtml(L, ex, tourStops.indexOf(ex) + 1));
    await page.goto(`file://${htmlPath}`);
    await page.evaluate(() => document.fonts.ready);
    const steps = ex.clip.steps;
    const frames = [];
    const total = steps.length + 2;
    for (let k = 0; k < total; k++) {
      await page.evaluate((n) => {
        document.querySelectorAll('.frame').forEach((f) => f.classList.toggle('on', Number(f.dataset.frame) === n));
      }, k);
      const overflow = await page.evaluate((n) => {
        const p = document.querySelector(`.frame[data-frame="${n}"] .caption p`);
        return p ? p.getBoundingClientRect().height > p.parentElement.clientHeight - 12 : false;
      }, k);
      if (overflow) throw new Error(`${key}: the caption for step ${k} is too long for the caption band. Shorten it.`);
      // Title and closing cards: the text must stay clear of the wordmark and
      // the top edge. Longer text (often a translation) gets smaller type,
      // in two steps at most.
      const crowded = await page.evaluate((n) => {
        const f = document.querySelector(`.frame[data-frame="${n}"]`);
        if (!f.matches('.title-card, .end-card')) return false;
        const tooFull = () => {
          const brand = f.querySelector('.brand').getBoundingClientRect();
          const boxes = [...f.querySelectorAll('.kicker, h1, .sub, .now, .then')].map((e) => e.getBoundingClientRect());
          return boxes.some((r) => r.bottom > brand.top - 16) || boxes[0].top < 36;
        };
        for (const fit of ['', 'fit-1', 'fit-2']) {
          f.dataset.fit = fit;
          if (!tooFull()) return false;
        }
        return true;
      }, k);
      if (crowded) throw new Error(`${key}: the text on the ${k === 0 ? 'title' : 'closing'} card doesn't fit. Shorten the title, do_now or carry_on.`);
      const png = join(dir, `f${String(k).padStart(2, '0')}.png`);
      await page.screenshot({ path: png });
      let dur;
      if (k === 0) dur = 2.6;
      else if (k === total - 1) dur = seconds(`${ex.do_now} ${ex.carry_on}`, 5, 10);
      else dur = steps[k - 1].seconds || seconds(steps[k - 1].caption, 3.4, 7.5);
      frames.push({ png, dur });
      if (k === 0) await page.screenshot({ path: join(OUT, `${ex.id}.jpg`), type: 'jpeg', quality: 82 });
    }
    encode(frames, mp4);
    info[key] = fp;
    writeFileSync(infoPath, JSON.stringify(info, null, 2) + '\n');
    rendered++;
    const length = frames.reduce((s, f) => s + f.dur, 0);
    console.log(`  ${key}.mp4  ${length.toFixed(0)} s`);
  }
  }
  await ctx.close();
} finally {
  await browser.close();
}
writeFileSync(infoPath, JSON.stringify(info, null, 2) + '\n');
console.log(rendered ? `Rendered ${rendered} clip(s) into media/clips/<lang>/.` : 'Clips are up to date.');
