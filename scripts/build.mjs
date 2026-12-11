// Builds the static website into dist/ from config.yaml and content/.
//   npm run build
//
// dist/index.html        language chooser (sends visitors to their language)
// dist/<lang>/…          the guide, examples and tour in each language
// dist/assets/           styles, scripts and fonts, shared by all languages
// dist/media/clips/<lang>/ and dist/downloads/   clips and handouts

import { mkdirSync, rmSync, writeFileSync, copyFileSync, existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, dirname, relative, basename } from 'node:path';
import { ROOT, loadConfig, loadAll, loadPage, handoutFingerprint, handoutFiles } from './lib/content.mjs';
import {
  page, chooserPage, notFoundPage, creditLinks, rootFor, tagRow, figure, clipBlock, sourcesList, contactBlock, fileSize, hasClip, symTile,
  esc, md, mdBlock, plain, formatDate, format, highlight,
} from './lib/layout.mjs';
import { LANGUAGES } from './lib/i18n.mjs';
import { faces, licenseFiles, fontFaceCss } from './lib/fonts.mjs';
import { getLook } from '../src/looks/index.mjs';
import { paletteCss } from '../src/palette.mjs';

// Options: --look <id> overrides config.yaml, --out <dir> builds elsewhere.
const argv = process.argv.slice(2);
const opt = (name) => { const i = argv.indexOf(`--${name}`); return i >= 0 ? argv[i + 1] : undefined; };
const DIST = opt('out') ? join(process.cwd(), opt('out')) : join(ROOT, 'dist');
const settings = loadConfig();
const look = getLook(opt('look') || settings.look);
const languages = settings.languages;
const langs = Object.fromEntries(languages.map((l) => [l, { ...loadAll(l), languages }]));

function write(rel, html) {
  const path = join(DIST, rel);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, html);
}

function copy(from, rel) {
  const to = join(DIST, rel);
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(from, to);
}

rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });

// ---------- shared assets ----------
for (const f of readdirSync(join(ROOT, 'src', 'assets'))) copy(join(ROOT, 'src', 'assets', f), `assets/${f}`);
for (const f of faces(look.families)) copy(f.path, `assets/fonts/${f.name}`);
for (const f of licenseFiles(look.families)) copy(f.path, `assets/fonts/${f.name}`);
write('assets/site.css', [
  `/* Fonts for the "${look.label}" look (SIL Open Font License, see fonts/OFL-*.txt) */`,
  fontFaceCss(look.families, { base: 'fonts/' }),
  readFileSync(join(ROOT, 'src', 'site.css'), 'utf8'),
  paletteCss(),
  `/* ---------- Look: ${look.label} (src/looks/${look.id}.css) ---------- */`,
  readFileSync(join(ROOT, 'src', 'looks', `${look.id}.css`), 'utf8'),
].join('\n'));

// Clips, posters and handouts, per language
const handoutInfoPath = join(ROOT, 'handout', 'build-info.json');
const handoutInfo = existsSync(handoutInfoPath) ? JSON.parse(readFileSync(handoutInfoPath, 'utf8')) : {};
const handoutStale = {};
for (const l of languages) {
  const clipDir = join(ROOT, 'media', 'clips', l);
  if (existsSync(clipDir)) {
    for (const f of readdirSync(clipDir)) if (/\.(mp4|jpg)$/.test(f)) copy(join(clipDir, f), `media/clips/${l}/${f}`);
  }
  const files = handoutFiles(l);
  for (const k of ['pdf', 'png', 'a4png']) if (existsSync(files[k])) copy(files[k], `downloads/${basename(files[k])}`);
  handoutStale[l] = !existsSync(files.pdf) || handoutInfo.fingerprints?.[l] !== handoutFingerprint(l);
}

// ---------- one language ----------
function buildLanguage(L) {
  const { lang, config, site, ui, examples } = L;
  const tourStops = examples.filter((e) => e.in_tour);
  const HANDOUT = handoutFiles(lang);
  const dl = (k) => `downloads/${basename(HANDOUT[k])}`;
  const out = (rel, opts) => write(`${lang}/${rel}`, page(L, { rel, ...opts }));
  const groupsWithExamples = site.groups.map((g) => ({ ...g, examples: examples.filter((e) => e.group === g.id) }));
  const when = (d) => formatDate(d, lang);

  function exampleCard(ex, root) {
    return `<li><article class="ex-card c-${ex.color}" data-channels="${esc(ex.channels.join(' '))}" data-roles="${esc(ex.roles.join(' '))}">
  <div class="card-top">${symTile(ex.icon)}<span class="entry-no">${esc(format(ui.examples.number, { n: ex.order }))}</span>${ex.in_tour ? `<span class="badge">${esc(ui.examples.in_tour)}</span>` : ''}</div>
  <h3><a href="${root}examples/${ex.id}/index.html">${esc(ex.title)}</a></h3>
  <p>${md(ex.summary)}</p>
  <ul class="tags" aria-label="${esc(ui.examples.filter_channel)}">${ex.channels.map((c) => `<li><span class="tag">${esc(site.channels[c] || c)}</span></li>`).join('')}</ul>
</article></li>`;
  }

  function handoutLinks(base) {
    const u = ui.handout_page;
    const items = [];
    if (existsSync(HANDOUT.pdf)) items.push(`<li><a href="${base}${dl('pdf')}" download><span class="dl-title">${esc(u.pdf)}</span><span class="dl-meta">${esc(format(u.pdf_meta, { size: fileSize(HANDOUT.pdf, lang) }))}</span></a></li>`);
    if (existsSync(HANDOUT.png)) items.push(`<li><a href="${base}${dl('png')}" download><span class="dl-title">${esc(u.email_png)}</span><span class="dl-meta">${esc(format(u.email_png_meta, { size: fileSize(HANDOUT.png, lang) }))}</span></a></li>`);
    if (existsSync(HANDOUT.a4png)) items.push(`<li><a href="${base}${dl('a4png')}" download><span class="dl-title">${esc(u.a4_png)}</span><span class="dl-meta">${esc(format(u.a4_png_meta, { size: fileSize(HANDOUT.a4png, lang) }))}</span></a></li>`);
    return items.length ? `<ul class="downloads">${items.join('')}</ul>` : `<p>${md(u.missing)}</p>`;
  }

  function ruleGroups() {
    return `<ul class="rule-groups" aria-label="${esc(ui.home.decisions_label)}">${site.groups.map((g) => `<li>${symTile(g.icon)}${esc(g.short)}</li>`).join('')}</ul>`;
  }

  // ---------- landing ----------
  {
    const rel = 'index.html';
    const root = rootFor(rel);
    const base = `${root}../`;
    const groups = groupsWithExamples.map((g) => `<div class="group-card">
    <div class="card-top">${symTile(g.icon)}<h3>${esc(g.title)}</h3></div>
    <p class="q">${esc(g.question)}</p>
    <ul>${g.examples.map((e) => `<li><a href="examples/${e.id}/index.html">${esc(e.title)}</a></li>`).join('')}</ul>
  </div>`).join('');
    const body = `<div class="wrap">
  <section class="hero" aria-labelledby="hero-title">
   <div class="hero-wrap">
    <div>
    <p class="kicker">${esc(site.landing.kicker)}</p>
    <h1 id="hero-title">${highlight(site.landing.heading)}</h1>
    <p class="lead">${md(site.landing.lead)}</p>
    <div class="btn-row">
      <a class="btn btn--primary btn--big" href="tour/index.html">${esc(format(ui.home.start_tour, { minutes: site.tour_minutes }))} <span class="arrow" aria-hidden="true">→</span></a>
      <a class="btn" href="examples/index.html">${esc(ui.home.browse)}</a>
      ${existsSync(HANDOUT.pdf) ? `<a class="btn" href="${base}${dl('pdf')}" download>${esc(ui.home.download_pdf)}</a>` : ''}
    </div>
    <p class="hero-note">${esc(site.landing.tour_note)}</p>
    </div>
    <div class="hero-art" aria-hidden="true">${tourStops.map((e) => symTile(e.icon, e.color)).join('')}</div>
   </div>
  </section>

  <aside class="rule-box" aria-labelledby="rule-title">
    <h2 id="rule-title">${esc(site.rule.title)}</h2>
    <p>${md(site.rule.text)}</p>
    ${ruleGroups()}
  </aside>

  <section class="section" aria-labelledby="groups-title">
    <div class="section-head"><h2 id="groups-title">${esc(format(ui.home.groups_title, { n: examples.length }))}</h2><a href="examples/index.html">${esc(ui.home.groups_link)}</a></div>
    <div class="group-grid">${groups}</div>
  </section>

  <section class="section split" aria-label="${esc(ui.home.handout_and_report)}">
    <div>
      <h2>${esc(ui.home.handout_title)}</h2>
      <div class="handout-promo">
        ${existsSync(HANDOUT.a4png) ? `<img src="${base}${dl('a4png')}" alt="${esc(ui.home.handout_alt)}" width="144" height="204">` : ''}
        <div>
          <p>${md(ui.home.handout_text)}</p>
          <a class="btn" href="handout/index.html">${esc(ui.home.handout_button)}</a>
        </div>
      </div>
    </div>
    <div class="report-box">
      ${contactBlock(L)}
      <p><a href="report/index.html">${esc(ui.home.acted_link)}</a></p>
    </div>
  </section>
</div>`;
    out(rel, { body, current: 'home' });
  }

  // ---------- examples index ----------
  {
    const rel = 'examples/index.html';
    const root = rootFor(rel);
    const u = ui.examples;
    const usedChannels = [...new Set(examples.flatMap((e) => e.channels))];
    const usedRoles = [...new Set(examples.flatMap((e) => e.roles))];
    const chip = (kind, key, label, pressed = false) => `<button type="button" class="chip" data-filter="${kind}" data-value="${esc(key)}" aria-pressed="${pressed}">${esc(label)}</button>`;
    const text = JSON.stringify({ all: u.showing_all, some: u.showing_some, someEveryone: u.showing_some_everyone });
    const body = `<div class="wrap">
  <h1 class="crumbs-h1">${esc(u.title)}</h1>
  <p class="lead">${md(u.lead)}</p>
  <div class="filters" id="filters" data-text="${esc(text)}" hidden>
    <fieldset><legend>${esc(u.filter_channel)}</legend><div class="chip-row">${chip('channel', 'all', u.all_channels, true)}${usedChannels.map((c) => chip('channel', c, site.channels[c] || c)).join('')}</div></fieldset>
    <fieldset><legend>${esc(u.filter_role)}</legend><div class="chip-row">${chip('role', 'all', u.all_roles, true)}${usedRoles.map((r) => chip('role', r, site.roles[r] || r)).join('')}</div></fieldset>
    <p class="filter-status" role="status" aria-live="polite"></p>
  </div>
  ${groupsWithExamples.map((g) => `<section class="examples-group" aria-labelledby="g-${g.id}">
    <h2 id="g-${g.id}">${symTile(g.icon, '', 'sm')}${esc(g.title)}</h2>
    <p class="q">${esc(g.question)}</p>
    <ul class="card-grid">${g.examples.map((e) => exampleCard(e, root)).join('')}</ul>
  </section>`).join('')}
</div>`;
    out(rel, { body, current: 'examples', title: u.title, scripts: ['browse.js'] });
  }

  // ---------- example pages ----------
  examples.forEach((ex, i) => {
    const rel = `examples/${ex.id}/index.html`;
    const root = rootFor(rel);
    const base = `${root}../`;
    const u = ui.example;
    const prev = examples[i - 1];
    const next = examples[i + 1];
    const tourLink = `<a href="${root}tour/index.html#${ex.id}">${esc(u.tour_link)}</a>`;
    const body = `<div class="wrap">
  <p class="crumbs"><a href="${root}examples/index.html">${esc(ui.examples.title)}</a> › ${esc(ex.groupInfo.title)}</p>
  <header class="ex-head c-${ex.color}">
    <div class="ex-title">${symTile(ex.icon, '', 'lg')}<h1>${esc(ex.title)}</h1></div>
    <p class="summary">${md(ex.summary)}</p>
    ${tagRow(ex, L)}
  </header>

  ${figure(ex, L)}

  <div class="prose">
    <h2>${esc(u.situation)}</h2>
    ${mdBlock(ex.situation)}
  </div>

  <div class="facts">
    <section class="fact"><h2>${esc(u.convincing)}</h2><ul>${ex.convincing.map((c) => `<li>${md(c)}</li>`).join('')}</ul></section>
    <section class="fact fact--request"><h2>${esc(u.request)}</h2><p class="request">${md(ex.request)}</p></section>
    <section class="fact fact--impact"><h2>${esc(u.impact)}</h2>${mdBlock(ex.impact)}</section>
  </div>

  <section class="do-box" aria-labelledby="do-${ex.id}">
    <h2 id="do-${ex.id}">${esc(u.do_instead)}</h2>
    <p class="now">${md(ex.do_now)}</p>
    <p>${md(ex.carry_on)}</p>
  </section>

  <section class="acted-box" aria-labelledby="acted-${ex.id}">
    <h2 id="acted-${ex.id}">${esc(u.acted)}</h2>
    <p>${md(ex.if_you_acted)} ${md(format(u.report_to, { report: config.contact.phrase }))} <a href="${root}report/index.html">${esc(u.what_to_tell)}</a>.</p>
  </section>

  ${clipBlock(ex, L, base, { level: 2 })}

  <div class="prose">
    ${ex.notes.trim() ? `<h2>${esc(u.notes)}</h2>\n${mdBlock(ex.notes)}` : ''}
    <h2>${esc(u.sources)}</h2>
    ${sourcesList(ex, L)}
    <p class="meta-line">${esc(format(u.reviewed, { date: when(ex.reviewed) }))}${ex.in_tour ? ` ${format(esc(u.in_tour), { link: tourLink })}` : ''}</p>
  </div>

  <nav class="pager" aria-label="${esc(u.more)}">
    ${prev ? `<a href="${root}examples/${prev.id}/index.html">← ${esc(prev.title)}</a>` : '<span></span>'}
    ${next ? `<a href="${root}examples/${next.id}/index.html">${esc(next.title)} →</a>` : ''}
  </nav>
</div>`;
    out(rel, { body, current: 'examples', title: ex.title, description: plain(ex.summary) });
  });

  // ---------- tour ----------
  {
    const rel = 'tour/index.html';
    const root = rootFor(rel);
    const base = `${root}../`;
    const u = ui.tour;
    const total = tourStops.length;
    const keys = u.keys;
    const intro = `<section class="stop" id="start" data-title="${esc(u.start)}" aria-labelledby="start-title">
  <div class="wrap wrap--narrow">
    <p class="kicker">${esc(site.title)} · ${esc(site.edition)}</p>
    <h2 id="start-title" tabindex="-1">${esc(site.tour.title)}</h2>
    <div class="intro-card">
      <p class="scene-text">${md(site.tour.intro)}</p>
      <ul class="intro-list">
        <li>${esc(format(u.stops, { n: total }))}</li>
        <li>${md(site.tour.how_to)}</li>
        <li>${esc(u.safe_note)}</li>
      </ul>
      <p class="no-js-note">${esc(u.no_js)}</p>
    </div>
  </div>
</section>`;

    const stops = tourStops.map((ex, i) => {
      const t = ex.tour;
      const choices = t.choices.map((c, j) => `<li>
          <button type="button" class="choice" data-key="${keys[j]}" data-verdict="${c.verdict}" aria-pressed="false">${md(c.text)}</button>
          <p class="choice-note ${c.verdict}" id="${ex.id}-why-${j}"><strong>${esc(site.verdicts[c.verdict])}.</strong> ${md(c.why)}</p>
        </li>`).join('');
      return `<section class="stop c-${ex.color}" id="${ex.id}" data-title="${esc(ex.title)}" aria-labelledby="${ex.id}-title">
  <div class="wrap">
    <p class="stop-meta"><span>${esc(format(u.stop_of, { n: i + 1, total }))}</span><span class="when">${esc(t.when)}</span><span>${esc(t.who)}</span><span class="grp">${esc(ex.groupInfo.title)}</span></p>
    <div class="stop-head">${symTile(ex.icon, '', 'lg')}<h2 id="${ex.id}-title" tabindex="-1">${esc(ex.title)}</h2></div>
    <h3 class="visually-hidden">${esc(u.what_you_see)}</h3>
    <div class="scene-text">${mdBlock(t.setup || ex.situation)}</div>
    ${figure(ex, L, { prefix: `tour-${ex.id}` })}
    <fieldset class="decision">
      <legend>${esc(t.question || u.question)}</legend>
      <ul class="choices">${choices}</ul>
      <p class="decision-hint"><span class="hint-js">${esc(u.hint)}</span><span class="hint-nojs">${esc(u.hint_nojs)}</span></p>
    </fieldset>
    <details class="debrief-wrap">
      <summary>${esc(u.see)}</summary>
      <div class="debrief">
        <p class="verdict" tabindex="-1" hidden></p>
        <h3 class="outcomes-title">${esc(u.outcomes)}</h3>
        <ul class="outcomes">${t.choices.map((c, j) => `<li class="${c.verdict}"><span class="k">${keys[j]}</span> <strong>${esc(site.verdicts[c.verdict])}.</strong> ${md(c.why)}</li>`).join('')}</ul>
        <h3>${esc(u.asked)}</h3>
        <p>${md(ex.request)}</p>
        <h3>${esc(u.impact)}</h3>
        ${mdBlock(ex.impact)}
        <section class="do-box" aria-label="${esc(u.do_instead)}">
          <h3>${esc(u.do_instead)}</h3>
          <p class="now">${md(ex.do_now)}</p>
          <p>${md(ex.carry_on)}</p>
        </section>
        ${clipBlock(ex, L, base, { heading: ui.clip.heading_tour, level: 3 })}
        <p><a href="${root}examples/${ex.id}/index.html">${esc(u.full_entry)}</a> ${esc(u.full_entry_after)}</p>
      </div>
    </details>
  </div>
</section>`;
    }).join('\n');

    const recap = `<section class="stop" id="recap" data-title="${esc(u.recap_label)}" aria-labelledby="recap-title">
  <div class="wrap wrap--narrow">
    <p class="kicker">${esc(u.last_stop)}</p>
    <h2 id="recap-title" tabindex="-1">${esc(site.tour.recap_title)}</h2>
    <p class="scene-text">${md(site.tour.recap_intro)}</p>
    <aside class="rule-box"><h3>${esc(site.rule.title)}</h3><p>${md(site.rule.text)}</p>${ruleGroups()}</aside>
    <ol class="recap-list">
      ${tourStops.map((ex) => `<li class="c-${ex.color}">${symTile(ex.icon, '', 'sm')}<div><span class="t">${esc(ex.title)}</span>${md(ex.do_now)}</div></li>`).join('\n      ')}
    </ol>
    <div class="report-box" id="report-now">
      ${contactBlock(L, { headingLevel: 3 })}
      <h3>${esc(site.report.share_title)}</h3>
      <ul class="checklist">${site.report.share.map((s) => `<li>${md(s)}</li>`).join('')}</ul>
      <h3>${esc(site.report.keep_title)}</h3>
      <ul>${site.report.keep.map((s) => `<li>${md(s)}</li>`).join('')}</ul>
      <p>${md(site.report.not_sure)}</p>
    </div>
    <p class="scene-text finish">${md(site.tour.finish)}</p>
    <div class="btn-row">
      <a class="btn btn--primary" href="${root}handout/index.html">${esc(u.get_handout)}</a>
      <a class="btn" href="${root}examples/index.html">${esc(format(u.browse_all, { n: examples.length }))}</a>
      <a class="btn" href="#start" data-restart>${esc(u.again)}</a>
    </div>
  </div>
</section>`;

    // Text the tour script needs, in this language.
    const text = JSON.stringify({
      start: u.start, recap: u.recap, stopOf: u.stop_of, begin: u.begin, next: u.next,
      title: site.tour.title, site: site.title, verdicts: site.verdicts,
    });
    const body = `<div class="tour-top" id="tour-top" hidden>
  <div class="wrap">
    <span class="progress-label" id="progress-label" aria-live="polite">${esc(u.start)}</span>
    <div class="progress" aria-hidden="true"><div class="progress-bar" id="progress-bar"></div></div>
  </div>
</div>
<div id="tour" data-total="${total}" data-text="${esc(text)}">
${intro}
${stops}
${recap}
</div>
<nav class="tour-nav" id="tour-nav" aria-label="${esc(u.nav)}" hidden>
  <div class="wrap">
    <button type="button" class="btn" id="tour-back"><span class="arrow" aria-hidden="true">←</span> ${esc(u.back)}</button>
    <button type="button" class="btn btn--primary" id="tour-next">${esc(u.next)} <span class="arrow" aria-hidden="true">→</span></button>
  </div>
</nav>`;
    out(rel, { body, current: 'tour', title: site.tour.title, scripts: ['tour.js'], bodyClass: 'tour-page' });
  }

  // ---------- handout page ----------
  {
    const rel = 'handout/index.html';
    const root = rootFor(rel);
    const base = `${root}../`;
    const u = ui.handout_page;
    const cards = examples.filter((e) => e.handout_card).sort((a, b) => a.handout_card.position - b.handout_card.position);
    const others = languages.filter((l) => l !== lang && existsSync(handoutFiles(l).pdf));
    const body = `<div class="wrap">
  <h1>${esc(u.title)}</h1>
  <p class="lead">${md(site.handout.intro)}</p>
  <div class="handout-preview">
    ${existsSync(HANDOUT.a4png) ? `<img src="${base}${dl('a4png')}" alt="${esc(u.image_alt)}" width="352" height="498">` : ''}
    <div>
      <h2>${esc(u.download)}</h2>
      ${handoutLinks(base)}
      ${others.length ? `<p class="other-langs">${esc(u.other_languages)} ${others.map((l) => `<a href="${base}downloads/${basename(handoutFiles(l).pdf)}" hreflang="${l}" lang="${l}" download>${esc(LANGUAGES[l].name)} (PDF)</a>`).join(' · ')}</p>` : ''}
      ${handoutStale[lang] ? `<p>${md(u.stale)}</p>` : ''}
      <h2>${esc(u.by_email)}</h2>
      <p>${md(format(u.by_email_text, { alt: u.alt, rule: site.rule.short }))}</p>
    </div>
  </div>
  <section class="section prose" aria-labelledby="handout-text">
    <h2 id="handout-text">${esc(u.says)}</h2>
    <p>${md(site.rule.text)}</p>
    <ol>
      ${cards.map((e) => `<li><strong>${esc(e.handout_card.title)}.</strong> ${esc(u.you_see)} ${md(e.handout_card.cue)}. ${esc(u.the_request)} ${md(format(ui.handout.quote, { text: e.handout_card.request }))} ${esc(u.do_this)} ${md(e.handout_card.response)}</li>`).join('\n      ')}
    </ol>
    <p>${md(site.handout.seasonal_tip)}</p>
    <p>${md(site.report.where)} ${md(site.report.acted_title)} ${md(site.report.acted_urgent)}</p>
  </section>
</div>`;
    out(rel, { body, current: 'handout', title: ui.nav.handout });
  }

  // ---------- report page ----------
  {
    const rel = 'report/index.html';
    const root = rootFor(rel);
    const acted = examples.map((e) => `<li><strong><a href="${root}examples/${e.id}/index.html">${esc(e.title)}</a>:</strong> ${md(e.if_you_acted)}</li>`).join('\n');
    const body = `<div class="wrap wrap--narrow">
  <div class="report-box">
    ${contactBlock(L, { headingLevel: 1 })}
  </div>
  <section class="section">
    <h2>${esc(site.report.share_title)}</h2>
    <ul class="checklist">${site.report.share.map((s) => `<li>${md(s)}</li>`).join('')}</ul>
    <h2>${esc(site.report.keep_title)}</h2>
    <ul>${site.report.keep.map((s) => `<li>${md(s)}</li>`).join('')}</ul>
    <p>${md(site.report.not_sure)}</p>
  </section>
  <section class="section prose">
    <h2>${esc(ui.report_page.by_situation)}</h2>
    <ul>${acted}</ul>
  </section>
</div>`;
    out(rel, { body, current: 'report', title: ui.report_page.title });
  }

  // ---------- about page ----------
  {
    const rel = 'about/index.html';
    const root = rootFor(rel);
    const u = ui.about_page;
    const allSources = examples.flatMap((e) => e.sources);
    const body = `<div class="wrap wrap--narrow prose">
  <h1>${esc(site.about.title)}</h1>
  <section class="credit-box" aria-labelledby="credit-title">
    <h2 id="credit-title">${esc(u.credit_heading)}</h2>
    <p>${(() => { const c = creditLinks({ strong: true }); return format(esc(u.credit_text), { title: esc(site.title), author: c.author, handle: c.handle, org: c.org, repo: c.repo }); })()}</p>
  </section>
  ${mdBlock(loadPage('about.md', lang))}
  <h2>${esc(u.all_sources)}</h2>
  ${examples.map((e) => `<h3><a href="${root}examples/${e.id}/index.html">${esc(e.title)}</a></h3>
  <p class="meta-line">${esc(format(u.reviewed, { date: when(e.reviewed) }))}</p>
  ${sourcesList(e, L)}`).join('\n')}
  <p class="meta-line">${esc(format(u.count, { sources: allSources.length, examples: examples.length }))}</p>
</div>`;
    out(rel, { body, current: 'about', title: site.about.title });
  }

  return tourStops;
}

const summary = [];
for (const l of languages) {
  const stops = buildLanguage(langs[l]);
  summary.push(`${l}: ${stops.filter((e) => hasClip(e, l)).length}/${stops.length} clips${handoutStale[l] ? ', handout outdated' : ''}`);
}

// ---------- language chooser and 404 ----------
write('index.html', chooserPage(langs, settings));
write('404.html', notFoundPage(langs, settings));

const en = langs[languages[0]];
console.log(`Built ${en.examples.length} examples and a ${en.examples.filter((e) => e.in_tour).length}-stop tour in ${languages.length} language(s) into ${relative(ROOT, DIST) || '.'}/ (look: ${look.label})`);
console.log(`  ${summary.join(' · ')}`);
if (!settings.reportConfigured) console.log('Note: no reporting contact in config.yaml yet; the site points people to the company directory.');
if (Object.values(handoutStale).some(Boolean)) console.log('Note: some handouts are missing or older than the content or config. Run "npm run handout".');
if (languages.some((l) => en.examples.some((e) => e.in_tour && !hasClip(e, l)))) console.log('Note: some tour stops have no clip yet. Run "npm run clips".');
