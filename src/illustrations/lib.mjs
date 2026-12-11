// Helpers to draw the reconstruction panels as plain SVG.
//
// Every visible string goes through tr(), which looks it up in the current
// language's table (content/translations/<lang>/illustrations.yaml) and falls
// back to the English text. Multi-line text is looked up as one string with
// line breaks, so a translation can wrap differently.

let STRINGS = {};
const SEEN = new Set();
let pending = [];
const GROUPS = [];

export function useStrings(table) {
  STRINGS = table || {};
}

export function seenStrings() {
  return [...SEEN];
}

// Strings per picture, in drawing order: [{ title, strings }].
export function seenGroups() {
  return GROUPS;
}

export function tr(s) {
  const key = String(s);
  SEEN.add(key);
  if (!pending.includes(key)) pending.push(key);
  const v = STRINGS[key];
  return typeof v === 'string' && v !== '' ? v : key;
}
export const F = 'Atkinson Next, Atkinson Hyperlegible, system-ui, sans-serif';
export const MONO = 'Atkinson Mono, ui-monospace, Menlo, Consolas, monospace';
export const C = {
  ink: '#1c2230', muted: '#5b6478', line: '#d6d0c2', bar: '#eceae4', bg: '#ffffff', soft: '#f6f4ef',
  blue: '#2f5fd0', link: '#1d4ed8', red: '#c8283c', hi: '#ffe45e', green: '#17663d', dark: '#1f2229', dark2: '#2a2e37',
};

export const x = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function t(px, py, raw, o = {}) {
  const str = o.raw ? raw : tr(raw);
  const { size = 17, weight = 400, fill = C.ink, anchor = 'start', mono = false, italic = false, ls } = o;
  const pre = /\s\s|^\s/.test(String(str)) ? ' xml:space="preserve"' : '';
  return `<text${pre} x="${px}" y="${py}" font-size="${size}"${weight !== 400 ? ` font-weight="${weight}"` : ''}${fill !== C.ink ? ` fill="${fill}"` : ` fill="${C.ink}"`}${anchor !== 'start' ? ` text-anchor="${anchor}"` : ''}${mono ? ` font-family="${MONO}"` : ''}${italic ? ' font-style="italic"' : ''}${ls ? ` letter-spacing="${ls}"` : ''}>${x(str)}</text>`;
}

export function lines(px, py, arr, o = {}) {
  const lh = o.lh || (o.size || 17) * 1.32;
  const text = tr(arr.join('\n')).split('\n');
  return text.map((s, i) => t(px, py + i * lh, s, { ...o, raw: true })).join('\n');
}

export const rect = (rx, ry, w, h, o = {}) =>
  `<rect x="${rx}" y="${ry}" width="${w}" height="${h}"${o.r ? ` rx="${o.r}"` : ''} fill="${o.fill || 'none'}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw || 1.5}"` : ''}${o.op ? ` fill-opacity="${o.op}"` : ''}/>`;

export function button(bx, by, w, h, label, o = {}) {
  const fill = o.fill || C.blue;
  const color = o.color || '#fff';
  return `${rect(bx, by, w, h, { r: o.r ?? 8, fill, stroke: o.stroke, sw: o.sw })}
${t(bx + w / 2, by + h / 2 + (o.size || 17) * 0.35, label, { size: o.size || 17, weight: 700, fill: color, anchor: 'middle' })}`;
}

export function watermark(w, h) {
  return t(w - 12, h - 10, 'Reconstruction · not a real screen', { size: 11.5, fill: '#8a8f9c', anchor: 'end' });
}

export function frame(w, h) {
  return rect(0.75, 0.75, w - 1.5, h - 1.5, { r: 12, fill: C.bg, stroke: C.line, sw: 1.5 });
}

// Desktop browser window with an address bar.
export function browser(w, h, url, o = {}) {
  return `${frame(w, h)}
<path d="M0.75 12.75a12 12 0 0 1 12-12h${w - 25.5}a12 12 0 0 1 12 12V46H0.75z" fill="${C.bar}"/>
<circle cx="20" cy="23" r="5.5" fill="#e06c5f"/><circle cx="38" cy="23" r="5.5" fill="#e8b84a"/><circle cx="56" cy="23" r="5.5" fill="#62b36a"/>
${rect(76, 10, w - 92, 26, { r: 13, fill: '#fff', stroke: C.line, sw: 1 })}
${o.lock === false ? '' : `<path d="M90 25v-3.5a4 4 0 0 1 8 0V25" fill="none" stroke="${C.muted}" stroke-width="1.6"/><rect x="88" y="24.5" width="12" height="8" rx="1.5" fill="${C.muted}"/>`}
${t(108, 28.5, url, { size: 13.5, mono: true, fill: C.muted })}
<line x1="0.75" y1="46" x2="${w - 0.75}" y2="46" stroke="${C.line}" stroke-width="1"/>`;
}

// Desktop app window with a title.
export function appWindow(w, h, title, o = {}) {
  const barFill = o.barFill || C.bar;
  const titleFill = o.titleFill || C.ink;
  return `${frame(w, h)}
<path d="M0.75 12.75a12 12 0 0 1 12-12h${w - 25.5}a12 12 0 0 1 12 12V40H0.75z" fill="${barFill}"/>
<circle cx="20" cy="20.5" r="5.5" fill="#e06c5f"/><circle cx="38" cy="20.5" r="5.5" fill="#e8b84a"/><circle cx="56" cy="20.5" r="5.5" fill="#62b36a"/>
${t(w / 2, 26, title, { size: 14.5, weight: 700, fill: titleFill, anchor: 'middle' })}
<line x1="0.75" y1="40" x2="${w - 0.75}" y2="40" stroke="${C.line}" stroke-width="1"/>`;
}

// Phone outline, portrait. Content area: x 16..w-16, y 64..h-30.
export function phone(w, h, o = {}) {
  return `<rect x="2" y="2" width="${w - 4}" height="${h - 4}" rx="40" fill="${C.ink}"/>
<rect x="12" y="12" width="${w - 24}" height="${h - 24}" rx="31" fill="${o.screen || '#fff'}"/>
<rect x="${w / 2 - 44}" y="20" width="88" height="22" rx="11" fill="${C.ink}"/>
${t(38, 38, o.time || '17:45', { size: 14, weight: 700, fill: o.statusFill || C.ink })}
<path d="M${w - 72} 36h3v-4h-3zM${w - 66} 36h3v-7h-3zM${w - 60} 36h3v-10h-3z" fill="${o.statusFill || C.ink}"/>
<rect x="${w - 52}" y="26" width="20" height="10" rx="2.5" fill="none" stroke="${o.statusFill || C.ink}" stroke-width="1.4"/><rect x="${w - 50}" y="28" width="13" height="6" rx="1" fill="${o.statusFill || C.ink}"/>`;
}

export function avatar(cx, cy, r, initials, fill = '#d9e2f7') {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>${t(cx, cy + r * 0.36, initials, { size: r * 0.9, weight: 700, anchor: 'middle', fill: C.ink, raw: true })}`;
}

// Annotation: red outline, numbered badge, optional label.
// label: { x, y, text, anchor } (text may be an array for two lines)
export function anno(id, n, box, label, o = {}) {
  const { x: bx, y: by, w, h } = box;
  const badge = o.badge || [bx, by];
  const parts = [
    `<rect x="${bx}" y="${by}" width="${w}" height="${h}" rx="${o.r ?? 8}" fill="${o.fill ? C.hi : 'none'}"${o.fill ? ' fill-opacity="0.38"' : ''} stroke="${C.red}" stroke-width="3.5"/>`,
    `<circle cx="${badge[0]}" cy="${badge[1]}" r="14" fill="${C.red}" stroke="#fff" stroke-width="2.5"/>`,
    `<text x="${badge[0]}" y="${badge[1] + 6}" font-size="17" font-weight="800" fill="#fff" text-anchor="middle">${n}</text>`,
  ];
  if (label) {
    const arr = Array.isArray(label.text) ? label.text : [label.text];
    arr.forEach((s, i) => {
      parts.push(`<text x="${label.x}" y="${label.y + i * 21}" font-size="17" font-weight="800" fill="${C.red}" text-anchor="${label.anchor || 'start'}" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${x(s)}</text>`);
    });
  }
  return `<g data-anno="${id}">\n${parts.join('\n')}\n</g>`;
}

export function svg(w, h, title, body) {
  const label = tr(title);
  watermark(w, h);
  GROUPS.push({ title, strings: pending });
  pending = [];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" font-family="${F}">
<title>${x(label)}</title>
${body}
${watermark(w, h)}
</svg>
`;
}

// A fake QR-like pattern that does not encode anything.
export function fakeQr(qx, qy, size) {
  const n = 21;
  const cell = size / n;
  let seed = 7;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  const out = [rect(qx - 8, qy - 8, size + 16, size + 16, { r: 6, fill: '#fff', stroke: C.line })];
  const finder = (fx, fy) => `${rect(qx + fx * cell, qy + fy * cell, cell * 7, cell * 7, { fill: C.ink })}${rect(qx + (fx + 1) * cell, qy + (fy + 1) * cell, cell * 5, cell * 5, { fill: '#fff' })}${rect(qx + (fx + 2) * cell, qy + (fy + 2) * cell, cell * 3, cell * 3, { fill: C.ink })}`;
  out.push(finder(0, 0), finder(14, 0), finder(0, 14));
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const inFinder = (i < 8 && j < 8) || (i > 12 && j < 8) || (i < 8 && j > 12);
    if (!inFinder && rnd() > 0.55) out.push(`<rect x="${(qx + i * cell).toFixed(1)}" y="${(qy + j * cell).toFixed(1)}" width="${cell.toFixed(1)}" height="${cell.toFixed(1)}" fill="${C.ink}"/>`);
  }
  return out.join('');
}
