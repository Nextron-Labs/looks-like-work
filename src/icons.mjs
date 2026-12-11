// Symbols drawn for this kit: one per example and one per decision group.
// 24 x 24 grid, stroke only, so they take the colour of the surrounding text.
// Used by the website, the handout and the clips.

export const ICONS = {
  // Decision groups
  key: '<circle cx="7.5" cy="12" r="4"/><path d="M11.5 12H21M17.5 12v3.5M20.5 12v2.5"/>',
  terminal: '<rect x="2.5" y="4" width="19" height="16" rx="2.5"/><path d="m6.5 9.5 3 2.5-3 2.5M12 15h5"/>',
  door: '<path d="M4 21h16"/><path d="M6 21V4.5c0-.8.7-1.5 1.5-1.5h9c.8 0 1.5.7 1.5 1.5V21"/><path d="M6 3.8 13.5 6v15"/><circle cx="11.6" cy="13" r=".6" fill="currentColor"/>',
  coins: '<ellipse cx="9" cy="6.5" rx="6" ry="2.5"/><path d="M3 6.5v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4"/><path d="M3 10.5v4c0 1.4 2.7 2.5 6 2.5"/><ellipse cx="15" cy="15" rx="6" ry="2.5"/><path d="M9 15v3.5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V15"/>',

  // Examples
  file: '<path d="M6 2.8h8l4.2 4.2v14.2H6z"/><path d="M14 2.8V7h4.2"/><circle cx="11.2" cy="13.8" r="2.6"/><path d="m13.1 15.7 2.6 2.6"/>',
  'calendar-code': '<rect x="3" y="4.5" width="18" height="16.5" rx="2.2"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/><path d="M7 15h1.5M11.2 15h1.5M15.5 15H17"/>',
  video: '<rect x="2.5" y="6" width="13" height="12" rx="2"/><path d="m15.5 10.5 6-3.5v10l-6-3.5"/><path d="M9 9v5.5M6.8 12.3 9 14.5l2.2-2.2"/>',
  code: '<rect x="2.5" y="4" width="19" height="13" rx="1.5"/><path d="M9 8.5 6.5 10.5 9 12.5M15 8.5l2.5 2-2.5 2M12.8 8l-1.6 5"/><path d="M1.5 20h21"/>',
  checkbox: '<rect x="2.5" y="4" width="19" height="16" rx="2"/><path d="m6 9 2.5 2.5L13 7"/><path d="M6 15.5h2M10 15.5h8"/>',
  headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="13" width="4" height="6" rx="1.5"/><rect x="17.5" y="13" width="4" height="6" rx="1.5"/><path d="M19.5 19c0 1.5-1.5 2.5-4 2.5h-2"/>',
  app: '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><path d="M17 13v8M13 17h8"/>',
  bank: '<path d="M3 9.5 12 4l9 5.5"/><path d="M4 20h16M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/>',
  parcel: '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/><path d="m7.5 5.2 9 4.6"/>',
  face: '<path d="M3 7.5V4.5c0-.8.7-1.5 1.5-1.5h3M16.5 3h3c.8 0 1.5.7 1.5 1.5v3M21 16.5v3c0 .8-.7 1.5-1.5 1.5h-3M7.5 21h-3c-.8 0-1.5-.7-1.5-1.5v-3"/><circle cx="12" cy="10" r="3.3"/><path d="M6.8 18c.9-2.4 2.8-3.6 5.2-3.6s4.3 1.2 5.2 3.6"/>',
  gift: '<rect x="3.5" y="8.5" width="17" height="4" rx="1"/><path d="M5 12.5V21h14v-8.5M12 8.5V21"/><path d="M12 8.5C10.5 5 6.8 4.6 6.8 6.8S12 8.5 12 8.5zM12 8.5c1.5-3.5 5.2-3.9 5.2-1.7S12 8.5 12 8.5z"/>',
  receipt: '<path d="M5.5 2.8h13v18.4l-2.2-1.5-2.1 1.5-2.2-1.5-2.2 1.5-2.1-1.5-2.2 1.5z"/><path d="M9 7.5h6M9 11h6M9 14.5h3.5"/>',
  'phone-code': '<rect x="5.5" y="2.5" width="13" height="19" rx="2.5"/><path d="M10.5 18.5h3"/><rect x="8" y="7" width="8" height="5" rx="1.2"/><path d="M10 9.5h.01M12 9.5h.01M14 9.5h.01"/>',
};

export function icon(name, { cls = 'sym', title } = {}) {
  const body = ICONS[name] || ICONS.file;
  const label = title ? ` role="img" aria-label="${title}"` : ' aria-hidden="true"';
  return `<svg class="${cls}" viewBox="0 0 24 24"${label} focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
}
