// The one-page handout. Text comes from content/ and config.yaml; this file
// only decides layout. Two variants share the markup:
//   a4     printable A4 page (PDF and A4 PNG)
//   email  single column, 640 px wide, for pasting into an email body

import { esc, md, formatDate, format, highlight } from '../../scripts/lib/content.mjs';
import { icon } from '../icons.mjs';
import { paletteCss } from '../palette.mjs';

function cardIcon(name) {
  return icon(name, { cls: 'icon' });
}

export function handoutHtml({ config, site, ui, examples, lang = 'en', variant, fontCss, lookCss = '', fit = 1 }) {
  const u = ui.handout;
  const cards = examples
    .filter((e) => e.handout_card)
    .sort((a, b) => a.handout_card.position - b.handout_card.position);
  const c = config.contact;
  const contactItems = c.configured
    ? c.items.map((i) => `<li><span class="k">${esc(i.label)}</span> <span class="v">${esc(i.value)}</span></li>`).join('')
    : `<li class="fallback">${md(u.directory)}</li>`;
  // "Full guide and 10-minute tour: …" with the address set apart, or the
  // "ask IT" fallback when config.yaml has no tour_url.
  const url = config.tourUrl.replace(/^https?:\/\//, '');
  const tourLine = url
    ? esc(site.handout.more).replace(esc(config.tourUrl), `<span class="url">${esc(url)}</span>`)
    : esc(site.handout.more);

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<title>${esc(site.handout.title)}: ${esc(site.handout.subtitle)}</title>
<style>
${fontCss}
${CSS}
${lookCss}
</style>
</head>
<body class="${variant}"${fit !== 1 ? ` style="--fit: ${fit}"` : ''}>
<article class="sheet">
  <header class="top">
    <div class="brand-row">
      <p class="brand">${highlight(site.brand)}</p>
      <p class="edition">${esc(format(u.edition, { edition: site.edition }))}</p>
    </div>
    <h1>${esc(site.handout.subtitle)}</h1>
    <p class="intro">${md(site.handout.intro)}</p>
  </header>

  <section class="rule">
    <h2>${esc(site.rule.title)}</h2>
    <p>${md(site.rule.text)}</p>
  </section>

  <ol class="cards">
    ${cards.map((e, i) => {
      const h = e.handout_card;
      return `<li class="card c-${e.color}">
      <div class="card-head">
        <span class="num">${i + 1}</span>${cardIcon(e.icon || h.icon)}
        <div><h3>${esc(h.title)}</h3><p class="who">${esc(h.who)}</p></div>
      </div>
      <dl>
        <div class="row cue"><dt>${esc(u.you_see)}</dt><dd>${md(h.cue)}</dd></div>
        <div class="row req"><dt>${esc(u.the_request)}</dt><dd>${md(format(u.quote, { text: h.request }))}</dd></div>
        <div class="row do"><dt>${esc(u.do_this)}</dt><dd>${md(h.response)}</dd></div>
      </dl>
    </li>`;
    }).join('\n    ')}
  </ol>

  <p class="seasonal">${md(site.handout.seasonal_tip)}</p>

  <div class="bottom${c.configured ? ' bottom--contact' : ''}">
    <section class="report">
      <h2>${esc(u.report_title)}</h2>
      <p>${esc(u.report_text)}</p>
      <ul class="contact">${contactItems}</ul>
      ${c.configured ? '' : `<p class="not-sure">${md(site.report.not_sure)}</p>`}
    </section>
    <section class="acted">
      <h2>${esc(site.report.acted_title)}</h2>
      <ol>
        ${u.acted.map((item, i) => `<li>${md(item)}${i === 0 && c.configured && config.report.phone ? ` ${esc(format(u.urgent_call, { phone: config.report.phone }))}` : ''}</li>`).join('\n        ')}
      </ol>
    </section>
  </div>

  <footer class="foot">
    <p>${tourLine}</p>
    <p>${esc(site.handout.footer)} ${esc(format(u.reviewed, { date: formatDate(site.reviewed, lang) }))}</p>
  </footer>
</article>
</body>
</html>
`;
}

const CSS = `
@page { size: A4; margin: 0; }
:root {
  --h-font: "Atkinson Next", system-ui, sans-serif;
  --h-head-font: var(--h-font);
  --h-mono: "Atkinson Mono", monospace;
  --h-paper: #ffffff;
  --h-ink: #1c2230;
  --h-ink-2: #4a5367;
  --h-line: #c9c0ad;
  --h-hi: #ffe45e;
  --h-hi-soft: #fff4b8;
  --h-red: #b3202d;
  --h-red-ink: #8f1923;
  --h-red-soft: #fbe7e6;
  --h-green: #17663d;
  --h-green-soft: #e2f2e7;
  --accent: var(--h-ink);
  --accent-soft: #f1ece0;
}
${paletteCss()}
h1, h2, h3 { font-family: var(--h-head-font); }
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body {
  font-family: var(--h-font); color: var(--h-ink); background: var(--h-paper);
  -webkit-print-color-adjust: exact; print-color-adjust: exact;
}
.sheet { background: var(--h-paper); }
p { margin: 0; }
h1, h2, h3 { margin: 0; }
strong { font-weight: 800; }
.hl { background: linear-gradient(transparent 52%, var(--h-hi) 52%, var(--h-hi) 92%, transparent 92%); padding: 0 .08em; }
.url { font-family: var(--h-mono); font-weight: 700; }

/* ---------- A4 ---------- */
.a4 .sheet { width: 210mm; height: 297mm; padding: 11mm 12mm 9mm; display: flex; flex-direction: column; gap: 3.6mm; overflow: hidden; }
.a4 .brand-row { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 2.5px solid var(--h-ink); padding-bottom: 2mm; margin-bottom: 3mm; }
.a4 .brand { font-weight: 800; font-size: 13pt; letter-spacing: -.01em; }
.a4 .edition { font-size: 9pt; font-weight: 700; color: var(--h-ink-2); }
.a4 h1 { font-size: 24pt; font-weight: 800; letter-spacing: -.02em; line-height: 1.05; margin-bottom: 2mm; }
.a4 .intro { font-size: 10.5pt; line-height: 1.38; max-width: 170mm; }
.a4 .rule { background: var(--h-hi-soft); border: 2px solid var(--h-ink); border-radius: 3mm; padding: 2.6mm 4mm; display: grid; grid-template-columns: auto 1fr; gap: 4mm; align-items: center; }
.a4 .rule h2 { font-size: 11pt; font-weight: 800; white-space: nowrap; }
.a4 .rule p { font-size: 10pt; line-height: 1.35; }
.a4 .cards { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 3mm; }
.a4 .card { border: 1.2px solid var(--h-line); border-top: 1.6mm solid var(--accent); border-radius: 3mm; padding: 2.4mm 3.4mm 3mm; break-inside: avoid; }
.a4 .card-head { display: grid; grid-template-columns: auto auto 1fr; gap: 2mm; align-items: center; margin-bottom: 1.6mm; }
.a4 .num { width: 5.6mm; height: 5.6mm; border-radius: 50%; background: var(--accent); color: #fff; font-weight: 800; font-size: 8.5pt; display: grid; place-items: center; }
.a4 .icon { width: 8mm; height: 8mm; color: var(--accent); }
.a4 h3 { font-size: 11pt; font-weight: 800; line-height: 1.15; }
.a4 .who { font-size: 8pt; color: var(--h-ink-2); font-weight: 700; margin-top: .4mm; }
.a4 dl { margin: 0; display: grid; grid-template-columns: minmax(17mm, max-content) 1fr; row-gap: 1.2mm; column-gap: 2.5mm; }
.a4 .row { display: grid; grid-column: 1 / -1; grid-template-columns: subgrid; font-size: 9.2pt; line-height: 1.3; }
.a4 dt { white-space: nowrap; font-weight: 800; font-size: 7.6pt; text-transform: uppercase; letter-spacing: .04em; padding-top: .5mm; color: var(--h-ink-2); }
.a4 dd { margin: 0; }
.a4 .req dt { color: var(--h-red); }
.a4 .req dd { font-weight: 700; }
.a4 .do { background: var(--h-green-soft); border-radius: 1.6mm; padding: 1.2mm 1.6mm; margin: .4mm -1.6mm 0; }
.a4 .do dt { color: var(--h-green); }
.a4 .do dd { font-weight: 800; }
.a4 .seasonal { font-size: 9.5pt; line-height: 1.35; border-left: 4px solid var(--h-hi); padding: 1mm 0 1mm 3mm; }
.a4 .bottom { display: grid; grid-template-columns: 0.85fr 1.15fr; gap: 3mm; margin-top: auto; }
.a4 .report, .a4 .acted { border-radius: 3mm; padding: 3mm 4mm; }
.a4 .report { border: 2px solid var(--h-ink); }
.a4 .acted { background: var(--h-red-soft); border: 2px solid var(--h-red); }
.a4 .bottom h2 { font-size: 11pt; font-weight: 800; margin-bottom: 1.2mm; }
.a4 .acted h2 { color: var(--h-red-ink); }
.a4 .bottom p, .a4 .bottom li { font-size: 9pt; line-height: 1.32; }
.a4 .bottom--contact { grid-template-columns: 0.92fr 1.08fr; }
/* Set by scripts/handout.mjs when long contact details need a little more room. */
.a4 .sheet > * { zoom: var(--fit, 1); }
.a4 .contact { list-style: none; padding: 0; margin: 1.6mm 0 0; display: grid; gap: .8mm; }
.a4 .contact li:not(.fallback) { display: grid; grid-template-columns: 15mm 1fr; gap: 1.5mm; align-items: baseline; }
.a4 .contact .k { font-weight: 800; font-size: 7.4pt; text-transform: uppercase; letter-spacing: .04em; color: var(--h-ink-2); }
.a4 .contact .v { font-weight: 700; overflow-wrap: anywhere; }
.a4 .contact .fallback { font-size: 9.5pt; }
.a4 .not-sure { margin: 1.6mm 0 0; font-size: 8.6pt; color: var(--h-ink-2); }
.a4 .acted ol { margin: 0; padding-left: 4.5mm; display: grid; gap: .8mm; }
.a4 .foot { border-top: 1px solid var(--h-line); padding-top: 2mm; display: flex; justify-content: space-between; gap: 6mm; font-size: 7.8pt; color: var(--h-ink-2); line-height: 1.3; }
.a4 .foot p:first-child { color: var(--h-ink); font-weight: 700; }

/* ---------- Email (single column, 640 px) ---------- */
.email { background: var(--h-paper); }
.email .sheet { width: 640px; padding: 28px 28px 24px; display: flex; flex-direction: column; gap: 16px; }
.email .brand-row { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 3px solid var(--h-ink); padding-bottom: 8px; margin-bottom: 12px; }
.email .brand { font-weight: 800; font-size: 20px; }
.email .edition { font-size: 13px; font-weight: 700; color: var(--h-ink-2); }
.email h1 { font-size: 34px; font-weight: 800; line-height: 1.08; letter-spacing: -.02em; margin-bottom: 8px; }
.email .intro { font-size: 17px; line-height: 1.45; }
.email .rule { background: var(--h-hi-soft); border: 2px solid var(--h-ink); border-radius: 12px; padding: 12px 16px; }
.email .rule h2 { font-size: 17px; font-weight: 800; margin-bottom: 4px; }
.email .rule p { font-size: 16px; line-height: 1.42; }
.email .cards { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; }
.email .card { border: 1.5px solid var(--h-line); border-top: 6px solid var(--accent); border-radius: 12px; padding: 12px 14px 14px; }
.email .card-head { display: grid; grid-template-columns: auto auto 1fr; gap: 10px; align-items: center; margin-bottom: 8px; }
.email .num { width: 26px; height: 26px; border-radius: 50%; background: var(--accent); color: #fff; font-weight: 800; font-size: 14px; display: grid; place-items: center; }
.email .icon { width: 34px; height: 34px; color: var(--accent); }
.email h3 { font-size: 19px; font-weight: 800; line-height: 1.15; }
.email .who { font-size: 13px; color: var(--h-ink-2); font-weight: 700; }
.email dl { margin: 0; display: grid; grid-template-columns: minmax(96px, max-content) 1fr; row-gap: 6px; column-gap: 12px; }
.email .row { display: grid; grid-column: 1 / -1; grid-template-columns: subgrid; font-size: 16px; line-height: 1.38; }
.email dt { white-space: nowrap; font-weight: 800; font-size: 12px; text-transform: uppercase; letter-spacing: .04em; padding-top: 3px; color: var(--h-ink-2); }
.email dd { margin: 0; }
.email .req dt { color: var(--h-red); }
.email .req dd { font-weight: 700; }
.email .do { background: var(--h-green-soft); border-radius: 8px; padding: 6px 8px; margin: 2px -8px 0; }
.email .do dt { color: var(--h-green); }
.email .do dd { font-weight: 800; }
.email .seasonal { font-size: 16px; line-height: 1.42; border-left: 5px solid var(--h-hi); padding: 4px 0 4px 12px; }
.email .bottom { display: grid; gap: 12px; }
.email .report, .email .acted { border-radius: 12px; padding: 12px 16px; }
.email .report { border: 2px solid var(--h-ink); }
.email .acted { background: var(--h-red-soft); border: 2px solid var(--h-red); }
.email .bottom h2 { font-size: 18px; font-weight: 800; margin-bottom: 6px; }
.email .acted h2 { color: var(--h-red-ink); }
.email .bottom p, .email .bottom li { font-size: 15.5px; line-height: 1.42; }
.email .contact { list-style: none; padding: 0; margin: 6px 0 0; display: grid; gap: 4px; }
.email .contact li:not(.fallback) { display: grid; grid-template-columns: 84px 1fr; gap: 8px; align-items: baseline; }
.email .contact .k { font-weight: 800; font-size: 12px; text-transform: uppercase; letter-spacing: .04em; color: var(--h-ink-2); }
.email .contact .v { font-weight: 700; overflow-wrap: anywhere; }
.email .not-sure { margin: 6px 0 0; font-size: 13px; color: var(--h-ink-2); }
.email .acted ol { margin: 0; padding-left: 20px; display: grid; gap: 4px; }
.email .foot { border-top: 1px solid var(--h-line); padding-top: 10px; font-size: 13px; color: var(--h-ink-2); line-height: 1.4; display: grid; gap: 4px; }
.email .foot p:first-child { color: var(--h-ink); font-weight: 700; }
`;
