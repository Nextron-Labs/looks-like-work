// Loads the shared editorial content used by the website, the handout and
// the clips: config.yaml (organization settings), content/site.yaml
// (kit-wide text), content/ui.yaml (interface text) and
// content/examples/*.md (one file per pattern), with the translations in
// content/translations/<lang>/ laid over the English (see i18n.mjs).

import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import YAML from 'yaml';
import { Marked } from 'marked';
import { ICONS } from '../../src/icons.mjs';
import { COLORS } from '../../src/palette.mjs';
import { LANGUAGES, overlay, newReport, NOTHING, PROTECTED, translationDir, readYamlIfExists, formatDateIn, format } from './i18n.mjs';
import { illustrationSource } from './illustrations.mjs';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const CONTENT = join(ROOT, 'content');

const marked = new Marked({ gfm: true });

export function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

// Plain text with ==marked== words wrapped for the highlighter.
export function highlight(text) {
  return esc(text).replace(/==(.+?)==/g, '<span class="hl">$1</span>');
}

// The same text without the markers.
export function unmark(text) {
  return String(text ?? '').replace(/==(.+?)==/g, '$1');
}

// Inline Markdown (emphasis, code, links) for short fields.
export function md(text) {
  return marked.parseInline(String(text ?? '').trim());
}

// Block Markdown for longer fields and the research notes.
export function mdBlock(text) {
  return marked.parse(String(text ?? '').trim());
}

// Plain text for places where Markdown cannot render (video captions, alt text).
export function plain(text) {
  return String(text ?? '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`]/g, '')
    .trim();
}

// Dates are written as YYYY-MM-DD (or YYYY-MM when only the month is known)
// and shown in the language of the page.
export function formatDate(value, lang = 'en') {
  return formatDateIn(lang, value);
}

export { format };

export function isoDate(value) {
  if (!value) return '';
  return value instanceof Date ? value.toISOString().slice(0, 10) : String(value);
}

function readYaml(path) {
  // The YAML 1.2 core schema keeps dates as strings, which is what we want.
  return YAML.parse(readFileSync(path, 'utf8'));
}

function nonEmpty(v) {
  return typeof v === 'string' ? v.trim() !== '' : v != null;
}

export function loadConfig() {
  const raw = readYaml(join(ROOT, 'config.yaml')) || {};
  const report = raw.report || {};
  const clean = (v) => (typeof v === 'string' ? v.trim() : '');
  const languages = Array.isArray(raw.languages) && raw.languages.length
    ? raw.languages.map((l) => clean(String(l)).toLowerCase())
    : Object.keys(LANGUAGES);
  for (const l of languages) {
    if (!LANGUAGES[l]) throw new Error(`config.yaml: unknown language "${l}". Available: ${Object.keys(LANGUAGES).join(', ')}`);
  }
  const defaultLanguage = clean(raw.default_language).toLowerCase() || languages[0];
  if (!languages.includes(defaultLanguage)) {
    throw new Error(`config.yaml: default_language "${defaultLanguage}" must be one of the languages (${languages.join(', ')})`);
  }
  const config = {
    organization: clean(raw.organization),
    look: clean(raw.look),
    languages,
    defaultLanguage,
    tourUrl: clean(raw.tour_url),
    report: {
      team: clean(report.team),
      email: clean(report.email),
      phone: clean(report.phone),
      chat: clean(report.chat),
      url: clean(report.url),
      button: clean(report.button),
    },
  };
  const r = config.report;
  config.reportConfigured = [r.email, r.phone, r.chat, r.url, r.button].some(nonEmpty);
  return config;
}

// Contact details in the order employees should try them, worded in the
// language of the interface text.
export function buildContact(config, ui) {
  const r = config.report;
  const u = ui.contact;
  const team = r.team || u.team_default;
  const items = [];
  if (r.button) items.push({ kind: 'button', label: u.label_button, value: r.button });
  if (r.email) items.push({ kind: 'email', label: u.label_email, value: r.email, href: `mailto:${r.email}` });
  if (r.phone) items.push({ kind: 'phone', label: u.label_phone, value: r.phone, href: `tel:${r.phone.replace(/[^+\d]/g, '')}` });
  if (r.chat) items.push({ kind: 'chat', label: u.label_chat, value: r.chat });
  if (r.url) items.push({ kind: 'url', label: u.label_url, value: r.url.replace(/^https?:\/\//, '').replace(/\/$/, ''), href: r.url });

  let short;
  if (!config.reportConfigured) short = u.short_fallback;
  else if (r.email) short = format(u.with_detail, { team, detail: r.email });
  else if (r.phone) short = format(u.with_detail, { team, detail: r.phone });
  else short = team;

  // Phrase used in running text: "report it to ...".
  const phrase = config.reportConfigured ? short : u.phrase_fallback;
  const urgent = r.phone
    ? format(u.urgent_phone, { team, phone: r.phone })
    : config.reportConfigured
      ? format(u.urgent_configured, { team })
      : u.urgent_fallback;
  return { team, items, short, phrase, urgent, configured: config.reportConfigured };
}

// Replace {{placeholders}} in editorial text with organization settings.
export function filler(config, ui) {
  const org = config.organization;
  const map = {
    org: org || ui.contact.org_fallback,
    Org: org || ui.contact.Org_fallback,
    report: config.contact.phrase,
    report_short: config.contact.short,
    report_urgent: config.contact.urgent,
    team: config.contact.team,
    tour_url: config.tourUrl || ui.contact.tour_url_fallback,
  };
  const fill = (value) => {
    if (typeof value === 'string') {
      return value.replace(/\{\{\s*(\w+)\s*\}\}/g, (m, key) => (key in map ? map[key] : m));
    }
    if (Array.isArray(value)) return value.map(fill);
    if (value && typeof value === 'object') {
      return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v)]));
    }
    return value;
  };
  return fill;
}

export function parseFrontMatter(text, file) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error(`${file}: missing YAML front matter between --- lines`);
  let data;
  try {
    data = YAML.parse(m[1]);
  } catch (err) {
    throw new Error(`${file}: invalid YAML front matter: ${err.message}`);
  }
  return { data, body: m[2] };
}


const REQUIRED = ['id', 'order', 'title', 'summary', 'group', 'channels', 'roles', 'situation',
  'convincing', 'request', 'impact', 'do_now', 'carry_on', 'if_you_acted', 'illustration',
  'sources', 'reviewed'];

// English text with the translation for `lang` laid over it.
function translated(english, lang, name, keep = PROTECTED) {
  if (lang === 'en') return english;
  return overlay(english, readYamlIfExists(join(translationDir(ROOT, lang), name)), newReport(), '', keep);
}

export function loadUi(lang = 'en') {
  return translated(readYaml(join(CONTENT, 'ui.yaml')), lang, 'ui.yaml', NOTHING);
}

export function loadSite(config, ui, lang = 'en') {
  return filler(config, ui)(translated(readYaml(join(CONTENT, 'site.yaml')), lang, 'site.yaml'));
}

// A Markdown page (about.md, email.md) in the given language, or in English.
export function loadPage(name, lang = 'en') {
  const tr = join(translationDir(ROOT, lang), name);
  return readFileSync(lang !== 'en' && existsSync(tr) ? tr : join(CONTENT, name), 'utf8');
}

export function loadExamples(config, site, ui, lang = 'en') {
  const fill = filler(config, ui);
  const dir = join(CONTENT, 'examples');
  const files = readdirSync(dir).filter((f) => f.endsWith('.md')).sort();
  const groups = new Map(site.groups.map((g) => [g.id, g]));
  const examples = files.map((file) => {
    const en = parseFrontMatter(readFileSync(join(dir, file), 'utf8'), file);
    const data = en.data;
    const missing = REQUIRED.filter((k) => !nonEmpty(data[k]));
    if (missing.length) throw new Error(`${file}: missing field(s): ${missing.join(', ')}`);
    if (!groups.has(data.group)) throw new Error(`${file}: unknown group "${data.group}"`);
    if (!COLORS.includes(data.color)) throw new Error(`${file}: color must be one of ${COLORS.join(', ')}`);
    if (!ICONS[data.icon]) throw new Error(`${file}: icon must be one of ${Object.keys(ICONS).join(', ')}`);
    for (const k of ['channels', 'roles', 'convincing', 'sources']) {
      if (!Array.isArray(data[k]) || data[k].length === 0) throw new Error(`${file}: "${k}" must be a non-empty list`);
    }
    for (const s of data.sources) {
      for (const k of ['publisher', 'title', 'url']) {
        if (!nonEmpty(s[k])) throw new Error(`${file}: every source needs ${k}`);
      }
    }
    for (const p of data.illustration.panels || []) {
      if (!illustrationSource(p.file, 'en')) {
        throw new Error(`${file}: illustration ${p.file} is neither drawn in src/illustrations/panels.mjs nor in content/illustrations/`);
      }
      if (!nonEmpty(p.alt)) throw new Error(`${file}: illustration ${p.file} needs alt text`);
    }
    if (data.in_tour) {
      const t = data.tour || {};
      if (!Array.isArray(t.choices) || t.choices.length < 2) throw new Error(`${file}: tour.choices needs at least two choices`);
      if (!t.choices.some((c) => c.verdict === 'safe')) throw new Error(`${file}: at least one tour choice must be "safe"`);
      for (const c of t.choices) {
        if (!['safe', 'risky', 'partly'].includes(c.verdict)) throw new Error(`${file}: choice verdict must be safe, risky or partly`);
      }
    }
    // The translation, if there is one, replaces the text but not the structure.
    let body = en.body;
    let merged = data;
    const trPath = join(translationDir(ROOT, lang), 'examples', file);
    if (lang !== 'en' && existsSync(trPath)) {
      const tr = parseFrontMatter(readFileSync(trPath, 'utf8'), trPath);
      merged = overlay(data, tr.data);
      if (tr.body.trim()) body = tr.body;
    }
    const ex = fill(merged);
    ex.file = file;
    ex.notes = fill(body);
    ex.groupInfo = groups.get(ex.group);
    ex.reviewed = isoDate(ex.reviewed);
    ex.sources = ex.sources.map((s) => ({ ...s, published: isoDate(s.published), updated: isoDate(s.updated) }));
    return ex;
  });
  examples.sort((a, b) => a.order - b.order);
  const ids = new Set();
  for (const ex of examples) {
    if (ids.has(ex.id)) throw new Error(`duplicate example id "${ex.id}"`);
    ids.add(ex.id);
  }
  return examples;
}

// The generated handout files for one language.
export function handoutFiles(lang, dir = join(ROOT, 'handout')) {
  return {
    pdf: join(dir, `looks-like-work-handout-${lang}.pdf`),
    a4png: join(dir, `looks-like-work-handout-${lang}.png`),
    png: join(dir, `looks-like-work-email-${lang}.png`),
    html: join(dir, `looks-like-work-handout-${lang}.html`),
  };
}

// Everything for one language: settings, interface text, kit text, examples.
export function loadAll(lang = 'en') {
  const base = loadConfig();
  const ui = loadUi(lang);
  const config = { ...base, contact: buildContact(base, ui) };
  const site = loadSite(config, ui, lang);
  const examples = loadExamples(config, site, ui, lang);
  return { config, site, ui, examples, lang };
}

function hashFiles(h, dir, filter = () => true) {
  if (!existsSync(dir)) return;
  for (const f of readdirSync(dir).sort()) {
    const p = join(dir, f);
    if (filter(f) && !statSync(p).isDirectory()) h.update(f).update(readFileSync(p));
  }
}

// Fingerprint of everything that ends up on one language's handout, used to
// warn when the generated PDF/PNG are older than the content.
export function handoutFingerprint(lang = 'en') {
  const h = createHash('sha256');
  h.update(lang);
  for (const f of ['config.yaml', 'content/site.yaml', 'content/ui.yaml']) h.update(readFileSync(join(ROOT, f)));
  hashFiles(h, join(CONTENT, 'examples'));
  hashFiles(h, join(ROOT, 'src', 'handout'));
  hashFiles(h, join(ROOT, 'src', 'looks'), (f) => f.endsWith('.handout.css') || f.endsWith('.mjs'));
  hashFiles(h, join(ROOT, 'src'), (f) => f === 'icons.mjs');
  if (lang !== 'en') {
    const tr = translationDir(ROOT, lang);
    hashFiles(h, tr, (f) => f === 'site.yaml' || f === 'ui.yaml');
    hashFiles(h, join(tr, 'examples'));
  }
  return h.digest('hex').slice(0, 16);
}

// Fingerprint of what ends up in one example's clip in one language.
export function clipFingerprint(ex, { site, ui, lang = 'en' } = {}) {
  const h = createHash('sha256');
  h.update(JSON.stringify({
    lang, title: ex.title, clip: ex.clip, do_now: ex.do_now, carry_on: ex.carry_on,
    when: ex.tour?.when, who: ex.tour?.who, group: ex.groupInfo?.title, icon: ex.icon, color: ex.color,
    brand: site?.brand, ui: ui && { clip: ui.clip, figure: ui.figure, do: ui.example?.do_instead },
  }));
  for (const p of ex.illustration.panels) h.update(illustrationSource(p.file, lang));
  h.update(readFileSync(join(ROOT, 'src', 'clip.css')));
  return h.digest('hex').slice(0, 16);
}

// Inline an SVG illustration panel, with ids namespaced so several panels can
// share one page.
export function inlineSvg(file, prefix, { title, hideAnnotations = false, lang = 'en' } = {}) {
  let svg = illustrationSource(file, lang);
  svg = svg.replace(/<\?xml[^>]*>\s*/, '').replace(/<!--[\s\S]*?-->\s*/g, '');
  svg = svg.replace(/\bid="([^"]+)"/g, `id="${prefix}-$1"`);
  svg = svg.replace(/url\(#([^)]+)\)/g, `url(#${prefix}-$1)`);
  svg = svg.replace(/href="#([^"]+)"/g, `href="#${prefix}-$1"`);
  const label = title ? ` role="img" aria-label="${esc(title)}"` : ' aria-hidden="true"';
  svg = svg.replace(/<svg\b([^>]*)>/, (m, attrs) => {
    const cleaned = attrs.replace(/\s(width|height)="[^"]*"/g, '');
    return `<svg${cleaned}${label} focusable="false" class="panel-svg${hideAnnotations ? ' no-anno' : ''}">`;
  });
  return svg;
}

export function svgViewBox(file) {
  const svg = illustrationSource(file, 'en');
  const m = svg.match(/viewBox="([\d.\s-]+)"/);
  if (!m) throw new Error(`${file}: SVG needs a viewBox`);
  const [, , w, h] = m[1].trim().split(/\s+/).map(Number);
  return { w, h };
}
