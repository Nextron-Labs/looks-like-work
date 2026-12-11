// One colour per example: set `color:` in the example's front matter.
// Each colour has a strong shade for symbols, numbers and borders and a soft
// shade for backgrounds. Every strong shade has at least 4.5:1 contrast on
// white and on its own soft shade, so text in it stays readable.
// The website, the handout and the clips all take their colours from here.

export const PALETTE = {
  blue: ['#2560c4', '#e1ecff'],
  teal: ['#0b6d78', '#d6f2f4'],
  violet: ['#7140c4', '#eee5ff'],
  pink: ['#ad2a68', '#ffe2ef'],
  amber: ['#855600', '#ffefc2'],
  coral: ['#b3431b', '#ffe7dc'],
  mint: ['#11744b', '#d9f4e6'],
  olive: ['#4f6a10', '#ebf4d0'],
};

export const COLORS = Object.keys(PALETTE);

// CSS custom properties plus a .c-<colour> class per colour that sets
// --accent and --accent-soft for everything inside it.
export function paletteCss() {
  const vars = Object.entries(PALETTE).map(([k, [strong, soft]]) => `  --p-${k}: ${strong};\n  --p-${k}-soft: ${soft};`).join('\n');
  const classes = COLORS.map((c) => `.c-${c} { --accent: var(--p-${c}); --accent-soft: var(--p-${c}-soft); }`).join('\n');
  return `/* Example colours (src/palette.mjs) */\n:root {\n${vars}\n}\n${classes}\n`;
}
