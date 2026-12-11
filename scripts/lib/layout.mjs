// Page shell and shared building blocks for the website.
//
// Every page lives in a language folder (dist/<lang>/…). `L` is that
// language's content: { lang, languages, ui, site, config, examples }.
// Paths are relative so the site works from any folder on any web server:
// `root` leads to the language folder, `base` to the site folder with the
// shared assets/, media/ and downloads/.

import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { ROOT, esc, md, mdBlock, plain, formatDate, format, inlineSvg, svgViewBox, highlight } from './content.mjs';
import { LANGUAGES } from './i18n.mjs';
import { icon } from '../../src/icons.mjs';
import { CREDIT } from '../../src/credit.mjs';

// The author and project links, for the footer and the About page.
export function creditLinks({ strong = false } = {}) {
  const name = strong ? `<strong>${esc(CREDIT.author)}</strong>` : esc(CREDIT.author);
  return {
    author: `<a href="${CREDIT.profile}">${name}</a>`,
    authorWithHandle: `<a href="${CREDIT.profile}">${esc(CREDIT.author)} (${esc(CREDIT.handle)})</a>`,
    handle: `<a href="${CREDIT.profile}">${esc(CREDIT.handle)}</a>`,
    org: `<a href="${CREDIT.orgUrl}">${esc(CREDIT.org)}</a>`,
    repo: `<a href="${CREDIT.repo}">GitHub</a>`,
  };
}

export const NAV = ['tour', 'examples', 'handout', 'report', 'about'];

const cspWith = (scriptHash) => [
  "default-src 'self'",
  `script-src 'self'${scriptHash ? ` '${scriptHash}'` : ''}`,
  "style-src 'self'",
  "img-src 'self' data:",
  "media-src 'self'",
  "font-src 'self'",
  "connect-src 'none'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');
const CSP = cspWith();

// Relative path from a page (e.g. "examples/clickfix/index.html") back to
// its language folder.
export function rootFor(rel) {
  return '../'.repeat(rel.split('/').length - 1);
}

function head({ lang, title, description, base, alternates = '', csp = CSP }) {
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="referrer" content="no-referrer">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${alternates}<link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${base}assets/site.css">
<script src="${base}assets/js-flag.js"></script>`;
}

function langSwitch(L, rel, base) {
  if (L.languages.length < 2) return '';
  const links = L.languages.map((l) => `<li><a href="${base}${l}/${rel}" hreflang="${l}" lang="${l}"${l === L.lang ? ' aria-current="true"' : ''}><span aria-hidden="true">${l.toUpperCase()}</span><span class="visually-hidden">${esc(LANGUAGES[l].name)}</span></a></li>`).join('');
  return `<nav class="lang-switch" aria-label="${esc(L.ui.language.label)}"><ul>${links}</ul></nav>`;
}

export function page(L, { rel, title, description, current, body, scripts = [], bodyClass = '', header = true }) {
  const { site, ui, lang } = L;
  const root = rootFor(rel);
  const base = `${root}../`;
  const nav = NAV.map((key) => `<li><a href="${root}${key}/index.html"${key === current ? ' aria-current="page"' : ''}>${esc(ui.nav[key])}</a></li>`).join('');
  const fullTitle = title ? `${title} · ${site.title}` : `${site.title}: ${site.subtitle}`;
  const alternates = L.languages.length > 1
    ? `${L.languages.map((l) => `<link rel="alternate" hreflang="${l}" href="${base}${l}/${rel}">`).join('\n')}\n<link rel="alternate" hreflang="x-default" href="${base}index.html">\n`
    : '';
  return `<!doctype html>
<html lang="${lang}" class="no-js">
<head>
${head({ lang, title: fullTitle, description: description || site.description, base, alternates })}
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
<a class="skip-link" href="#main">${esc(ui.nav.skip)}</a>
${header ? `<header class="site-header">
  <div class="wrap">
    <a class="wordmark" href="${root}index.html"><span class="wm-name">${highlight(site.brand)}</span>${site.tagline ? `<span class="wm-tag">${esc(site.tagline)}</span>` : ''}</a>
    <nav class="site-nav" aria-label="${esc(ui.nav.main)}"><ul>${nav}</ul></nav>
    ${langSwitch(L, rel, base)}
  </div>
</header>` : ''}
<main id="main" tabindex="-1">
${body}
</main>
${footer(L, root)}
${scripts.map((s) => `<script src="${base}assets/${s}" defer></script>`).join('\n')}
</body>
</html>
`;
}

function footer(L, root) {
  const { site, ui } = L;
  return `<footer class="site-footer">
  <div class="wrap">
    <p><strong>${esc(site.title)}</strong> · ${esc(site.subtitle)} · ${esc(site.edition)}. ${esc(site.edition_note)}</p>
    <p>${esc(ui.footer.reconstructions)}</p>
    <p>${esc(ui.footer.privacy)} <a href="${root}about/index.html">${esc(ui.footer.about_link)}</a>.</p>
    <p class="credit-line">${(() => { const c = creditLinks(); return format(esc(ui.footer.credit), { author: c.authorWithHandle, org: c.org }); })()}</p>
  </div>
</footer>`;
}

// The language chooser at the top of the site folder. It sends visitors to
// their browser's language when it can (assets/lang.js); #choose keeps it.
export function chooserPage(langs, { defaultLanguage }) {
  const first = langs[defaultLanguage] || Object.values(langs)[0];
  const items = Object.entries(langs).map(([l, { site, ui }]) => `<li lang="${l}"><a href="${l}/index.html" hreflang="${l}">
      <span class="lc-name">${esc(LANGUAGES[l].name)}</span>
      <span class="lc-title">${highlight(site.brand)}</span>
      <span class="lc-sub">${esc(site.subtitle)}</span>
    </a></li>`).join('\n    ');
  const alternates = `${Object.keys(langs).map((l) => `<link rel="alternate" hreflang="${l}" href="${l}/index.html">`).join('\n')}\n<link rel="alternate" hreflang="x-default" href="index.html">\n`;
  return `<!doctype html>
<html lang="${defaultLanguage}" class="no-js">
<head>
${head({ lang: defaultLanguage, title: Object.values(langs).map(({ site }) => site.title).join(' · '), description: first.site.description, base: '', alternates })}
<script src="assets/lang.js"></script>
</head>
<body class="chooser-page">
<main id="main" class="wrap wrap--narrow" data-languages="${esc(Object.keys(langs).join(' '))}" data-default="${esc(defaultLanguage)}">
  <h1 class="visually-hidden">${esc(first.ui.language.choose)}</h1>
  <ul class="lang-choices">
    ${items}
  </ul>
</main>
</body>
</html>
`;
}

// Web servers show 404.html at whatever address was missing, often several
// folders deep, where relative links would point nowhere. A small inline
// script (allowed by its hash, so the policy stays strict) finds the site
// folder by trying to load the favicon from each parent folder, then loads
// the styles and points the links there. It also puts the visitor's
// language first. Without JavaScript the relative links work at the top level.
function notFoundScript(codes) {
  return `(function () {
  var langs = ${JSON.stringify(codes)};
  var html = document.documentElement;
  html.classList.remove('no-js'); html.classList.add('js');
  var path = location.pathname, dirs = [], d = path.replace(/[^/]*$/, '');
  while (d) { dirs.push(d); if (d === '/') break; d = d.replace(/[^/]*\\/$/, ''); }
  var main = document.getElementById('main');
  var wanted = null;
  for (var i = 0; i < langs.length && !wanted; i++) if (path.indexOf('/' + langs[i] + '/') !== -1) wanted = langs[i];
  var prefs = navigator.languages || [navigator.language || ''];
  for (var j = 0; j < prefs.length && !wanted; j++) { var c = String(prefs[j]).slice(0, 2).toLowerCase(); if (langs.indexOf(c) !== -1) wanted = c; }
  var first = wanted && main.querySelector('section[lang="' + wanted + '"]');
  if (first) main.insertBefore(first, main.firstChild);
  function use(root) {
    var css = document.createElement('link');
    css.rel = 'stylesheet'; css.href = root + 'assets/site.css';
    document.head.appendChild(css);
    var links = document.querySelectorAll('a[data-lang]');
    for (var k = 0; k < links.length; k++) links[k].href = root + links[k].getAttribute('data-lang') + '/index.html';
  }
  function probe(n) {
    if (n >= dirs.length) return;
    var img = new Image();
    img.onload = function () { use(dirs[n]); };
    img.onerror = function () { probe(n + 1); };
    img.src = dirs[n] + 'assets/favicon.svg';
  }
  probe(0);
})();`;
}

export function notFoundPage(langs, { defaultLanguage }) {
  const first = langs[defaultLanguage] || Object.values(langs)[0];
  const blocks = Object.entries(langs).map(([l, { ui }]) => `<section lang="${l}">
    <h1>${esc(ui.not_found.heading)}</h1>
    <p>${format(esc(ui.not_found.text), { link: `<a href="./${l}/index.html" data-lang="${l}">${esc(ui.not_found.link)}</a>` })}</p>
  </section>`).join('\n  ');
  const script = notFoundScript(Object.keys(langs));
  const hash = `sha256-${createHash('sha256').update(script).digest('base64')}`;
  const headHtml = head({ lang: defaultLanguage, title: `${first.ui.not_found.title} · ${first.site.title}`, description: first.site.description, base: './', csp: cspWith(hash) })
    .replace(/\n<script src="[^"]*js-flag\.js"><\/script>/, '');
  return `<!doctype html>
<html lang="${defaultLanguage}" class="no-js">
<head>
${headHtml}
</head>
<body class="chooser-page">
<main id="main" class="wrap wrap--narrow not-found">
  ${blocks}
</main>
<script>${script}</script>
</body>
</html>
`;
}

export function tagRow(ex, L, { group = true } = {}) {
  const { site, ui } = L;
  const ch = ex.channels.map((c) => `<li><span class="tag">${esc(site.channels[c] || c)}</span></li>`).join('');
  const ro = ex.roles.map((r) => `<li><span class="tag tag--role">${esc(site.roles[r] || r)}</span></li>`).join('');
  return `${group ? `<div class="tag-row"><span class="tag-legend">${esc(ui.tags.decision)}</span><span class="tag tag--group c-${ex.color}">${esc(ex.groupInfo.short)}</span></div>` : ''}
<div class="tag-row"><span class="tag-legend">${esc(ui.tags.arrives_by)}</span><ul class="tags" aria-label="${esc(ui.tags.channels)}">${ch}</ul></div>
<div class="tag-row"><span class="tag-legend">${esc(ui.tags.aimed_at)}</span><ul class="tags" aria-label="${esc(ui.tags.roles)}">${ro}</ul></div>`;
}

// The illustration panels for an example, with alt text per panel.
export function figure(ex, L, { prefix = ex.id, steps = true } = {}) {
  const { ui, lang } = L;
  const panels = ex.illustration.panels;
  const items = panels.map((p, i) => {
    const { w, h } = svgViewBox(p.file);
    const narrow = h > w;
    const svg = inlineSvg(p.file, `${prefix}-p${i + 1}`, { title: plain(p.alt), lang });
    const label = steps && panels.length > 1 ? `<p class="panel-step">${esc(format(ui.figure.screen, { n: i + 1 }))}</p>` : '';
    const legend = (p.legend || []).length
      ? `<ol class="panel-legend" aria-label="${esc(panels.length > 1 ? format(ui.figure.notice_on, { n: i + 1 }) : ui.figure.notice)}">${p.legend.map((l) => `<li>${md(l)}</li>`).join('')}</ol>`
      : '';
    return `<div class="panel${narrow ? ' panel--narrow' : ''}">${svg}${label}${legend}</div>`;
  }).join('');
  return `<figure class="panel-figure">
  <div class="panels">${items}</div>
  <figcaption><span class="recon-badge">${esc(ui.figure.reconstruction)}</span>${md(ex.illustration.caption || ui.figure.default_caption)}</figcaption>
</figure>`;
}

export function clipPath(ex, lang, ext = 'mp4') {
  return join(ROOT, 'media', 'clips', lang, `${ex.id}.${ext}`);
}

export function hasClip(ex, lang) {
  return Boolean(ex.clip) && existsSync(clipPath(ex, lang));
}

export function clipBlock(ex, L, base, { heading, level = 3 } = {}) {
  if (!ex.clip) return '';
  const { ui, lang } = L;
  const c = ui.clip;
  const steps = ex.clip.steps || [];
  const transcript = `<ol class="transcript">
    <li><strong>${esc(ex.title)}.</strong><span class="vis">${esc(c.title_card)}</span></li>
    ${steps.map((s) => `<li>${md(s.caption)}<span class="vis">${esc(c.on_screen)} ${md(s.visual)}</span></li>`).join('\n    ')}
    <li><strong>${esc(c.do_instead)}</strong> ${md(ex.do_now)} ${md(ex.carry_on)}<span class="vis">${esc(c.closing_card)}</span></li>
  </ol>`;
  const src = `${base}media/clips/${lang}/${ex.id}`;
  const video = hasClip(ex, lang)
    ? `<video controls playsinline muted preload="none" poster="${src}.jpg" aria-describedby="${ex.id}-clip-desc">
      <source src="${src}.mp4" type="video/mp4">
      ${esc(c.no_video)}
    </video>
    <p class="visually-hidden" id="${ex.id}-clip-desc">${esc(c.description)}</p>`
    : `<p><em>${esc(c.missing)}</em></p>`;
  return `<section class="clip" aria-label="${esc(c.label)}">
  <h${level}>${esc(heading || c.heading)}</h${level}>
  ${video}
  <details>
    <summary>${esc(c.transcript)}</summary>
    ${transcript}
  </details>
</section>`;
}

export function sourcesList(ex, L) {
  const { ui, lang } = L;
  return `<ul class="sources">
${ex.sources.map((s) => {
    const dates = [];
    if (s.published) dates.push(format(ui.sources.published, { date: formatDate(s.published, lang) }));
    if (s.updated) dates.push(format(ui.sources.updated, { date: formatDate(s.updated, lang) }));
    if (!s.published) dates.push(ui.sources.no_date);
    return `  <li><span class="pub">${esc(s.publisher)}</span>: <a href="${esc(s.url)}" rel="noreferrer" hreflang="en">${esc(s.title)}</a><br><span class="date">${esc(dates.join(', '))}</span>${s.note ? `<p class="note">${md(s.note)}</p>` : ''}</li>`;
  }).join('\n')}
</ul>`;
}

export function contactBlock(L, { headingLevel = 2, showUrgent = true } = {}) {
  const { config, site, ui } = L;
  const c = config.contact;
  const h = `h${headingLevel}`;
  const items = c.configured
    ? `<ul class="contact-list">${c.items.map((i) => `<li><span class="label">${esc(i.label)}</span><span>${i.href ? `<a href="${esc(i.href)}">${esc(i.value)}</a>` : esc(i.value)}</span></li>`).join('')}</ul>`
    : `<p>${md(ui.contact.directory)}</p>`;
  return `<${h}>${esc(site.report.title)}</${h}>
<p>${md(site.report.lead)}</p>
${c.configured ? `<p><strong>${esc(c.team)}</strong></p>` : ''}
${items}
${showUrgent ? `<p class="urgent">${md(site.report.acted_title)} ${md(site.report.acted_urgent)}</p>` : ''}`;
}

export function fileSize(path, lang = 'en') {
  if (!existsSync(path)) return '';
  const bytes = statSync(path).size;
  const n = new Intl.NumberFormat(LANGUAGES[lang].locale, { maximumFractionDigits: 1 });
  return bytes > 1024 * 1024 ? `${n.format(bytes / 1024 / 1024)} MB` : `${Math.round(bytes / 1024)} KB`;
}

// A symbol in a tile, in the example's colour (or the surrounding one).
export function symTile(name, color, size = '') {
  return `<span class="sym-tile${size ? ` sym-tile--${size}` : ''}${color ? ` c-${color}` : ''}">${icon(name)}</span>`;
}

export { esc, md, mdBlock, plain, formatDate, format, highlight };
