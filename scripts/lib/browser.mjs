// Finds a Chromium-based browser for rendering the handout and the clips.
// Order: CHROME_PATH, an installed Google Chrome or Microsoft Edge, then a
// Chromium downloaded with "npx playwright-core install chromium".

import { existsSync } from 'node:fs';

export async function launchBrowser() {
  let chromium;
  try {
    ({ chromium } = await import('playwright-core'));
  } catch {
    throw new Error('playwright-core is missing. Run "npm install" first.');
  }
  const tries = [];
  if (process.env.CHROME_PATH) {
    if (!existsSync(process.env.CHROME_PATH)) throw new Error(`CHROME_PATH does not exist: ${process.env.CHROME_PATH}`);
    tries.push({ executablePath: process.env.CHROME_PATH });
  }
  tries.push({ channel: 'chrome' }, { channel: 'msedge' }, {});
  const errors = [];
  for (const opts of tries) {
    try {
      return await chromium.launch({ ...opts, headless: true });
    } catch (err) {
      errors.push(err.message.split('\n')[0]);
    }
  }
  throw new Error(
    'No Chromium-based browser found. Install Google Chrome, set CHROME_PATH to a Chrome/Chromium/Edge binary, ' +
    'or run "npx playwright-core install chromium".\n  ' + errors.join('\n  '),
  );
}
