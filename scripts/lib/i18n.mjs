// Languages and translations.
//
// English is the source: content/site.yaml, content/ui.yaml,
// content/about.md, content/email.md and content/examples/*.md hold the
// structure (ids, channels, roles, sources, clip timing) and the English text.
// A translation in content/translations/<lang>/ holds only text, in the same
// shape, and is laid over the English. Anything a translation leaves out
// falls back to English, so a half-finished translation still builds.

import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import YAML from 'yaml';

export const LANGUAGES = {
  en: { name: 'English', locale: 'en-GB' },
  de: { name: 'Deutsch', locale: 'de-DE' },
  fr: { name: 'Français', locale: 'fr-FR' },
  es: { name: 'Español', locale: 'es-ES' },
};

// Fields that are never translated: ids, settings, links and dates.
export const PROTECTED = new Set([
  'id', 'order', 'group', 'channels', 'roles', 'in_tour', 'reviewed', 'verdict', 'position',
  'icon', 'color', 'file', 'show', 'zoom', 'seconds', 'url', 'published', 'updated', 'tour_minutes',
]);

// Nothing in ui.yaml is protected: it is all interface text.
export const NOTHING = new Set();

// channels and roles are id lists in the examples but label maps in
// site.yaml; only the lists are protected.
const isProtected = (keep, key, value) =>
  keep.has(key) && !(value && typeof value === 'object' && !Array.isArray(value));

// Lay a translation over the English original. Lists are matched by position.
// `report` collects what is missing or doesn't fit, for "npm run translations".
export function overlay(base, tr, report = newReport(), path = '', keep = PROTECTED) {
  if (tr === undefined || tr === null) {
    collectMissing(base, report, path, keep);
    return base;
  }
  if (typeof base === 'string') {
    if (typeof tr === 'string') return tr;
    report.wrongType.push(path);
    return base;
  }
  if (Array.isArray(base)) {
    if (!Array.isArray(tr)) {
      report.wrongType.push(path);
      return base;
    }
    if (tr.length !== base.length) report.length.push(`${path} (English ${base.length}, translation ${tr.length})`);
    return base.map((b, i) => overlay(b, tr[i], report, `${path}[${i}]`, keep));
  }
  if (base && typeof base === 'object') {
    if (typeof tr !== 'object' || Array.isArray(tr)) {
      report.wrongType.push(path);
      return base;
    }
    const out = {};
    for (const [k, v] of Object.entries(base)) {
      out[k] = isProtected(keep, k, v) ? v : overlay(v, tr[k], report, path ? `${path}.${k}` : k, keep);
    }
    for (const k of Object.keys(tr)) {
      if (k === 'translated_from') continue;
      if (!(k in base)) report.extra.push(path ? `${path}.${k}` : k);
      else if (isProtected(keep, k, base[k])) report.protected.push(path ? `${path}.${k}` : k);
    }
    return out;
  }
  return base;
}

function collectMissing(base, report, path, keep) {
  if (typeof base === 'string') {
    if (base.trim()) report.missing.push(path);
  } else if (Array.isArray(base)) {
    base.forEach((b, i) => collectMissing(b, report, `${path}[${i}]`, keep));
  } else if (base && typeof base === 'object') {
    for (const [k, v] of Object.entries(base)) {
      if (!isProtected(keep, k, v)) collectMissing(v, report, path ? `${path}.${k}` : k, keep);
    }
  }
}

export function newReport() {
  return { missing: [], extra: [], protected: [], wrongType: [], length: [] };
}

export function translationDir(root, lang) {
  return join(root, 'content', 'translations', lang);
}

export function readYamlIfExists(path) {
  if (!existsSync(path)) return undefined;
  try {
    return YAML.parse(readFileSync(path, 'utf8')) ?? undefined;
  } catch (err) {
    throw new Error(`${path}: invalid YAML: ${err.message}`);
  }
}

export function listTranslatedExamples(root, lang) {
  const dir = join(translationDir(root, lang), 'examples');
  return existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.md')) : [];
}

// Dates are written as YYYY-MM-DD (or YYYY-MM when only the month is known).
export function formatDateIn(lang, value) {
  if (!value) return '';
  const s = value instanceof Date ? value.toISOString().slice(0, 10) : String(value);
  const m = s.match(/^(\d{4})-(\d{2})(?:-(\d{2}))?$/);
  if (!m) return s;
  const locale = (LANGUAGES[lang] || LANGUAGES.en).locale;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3] || 1)));
  const opts = m[3] ? { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' } : { month: 'long', year: 'numeric', timeZone: 'UTC' };
  return new Intl.DateTimeFormat(locale, opts).format(d);
}

// "{name}" placeholders in UI strings.
export function format(template, values = {}) {
  return String(template ?? '').replace(/\{(\w+)\}/g, (m, k) => (k in values ? String(values[k]) : m));
}
