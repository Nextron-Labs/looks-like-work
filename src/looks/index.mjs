// The look of the website and the handout: a stylesheet laid over
// src/site.css (<id>.css), one laid over the handout's own styles
// (<id>.handout.css) and the font families it uses (scripts/lib/fonts.mjs).
// The drawn screens use Atkinson Hyperlegible, so every look loads it.
//
// To restyle the kit, edit friendly.css and friendly.handout.css, or add a
// look of your own here and name it with `look:` in config.yaml.

export const LOOKS = {
  friendly: {
    label: 'Friendly',
    families: ['Nunito', 'Atkinson Next', 'Atkinson Mono'],
  },
};

export const DEFAULT_LOOK = 'friendly';

export function getLook(id) {
  const key = id || DEFAULT_LOOK;
  if (!LOOKS[key]) throw new Error(`Unknown look "${key}" in config.yaml. Choose one of: ${Object.keys(LOOKS).join(', ')}`);
  return { id: key, ...LOOKS[key] };
}
