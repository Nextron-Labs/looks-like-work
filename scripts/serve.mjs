// A small static file server for previewing dist/ locally.
//   npm run serve                 http://localhost:8080
//   PORT=3000 npm run serve
// Any static web server works in production; this one exists so a preview
// needs nothing beyond Node.

import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { resolve as resolvePath, join, normalize, extname, sep } from 'node:path';
import { ROOT } from './lib/content.mjs';

// --dir <folder> serves another build folder instead of dist/.
const dirArg = process.argv.indexOf('--dir');
const DIST = dirArg > 0 ? resolvePath(process.argv[dirArg + 1]) : join(ROOT, 'dist');
const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.HOST || '127.0.0.1';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.mp4': 'video/mp4',
  '.vtt': 'text/vtt; charset=utf-8',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
};

if (!existsSync(join(DIST, 'index.html'))) {
  console.error('dist/ is empty. Run "npm run build" first (or "npm run preview").');
  process.exit(1);
}

function resolve(urlPath) {
  let p = decodeURIComponent(urlPath.split('?')[0].split('#')[0]);
  p = normalize(p).replace(/^([/\\])+/, '');
  const full = join(DIST, p);
  if (full !== DIST && !full.startsWith(DIST + sep)) return null;
  if (existsSync(full) && statSync(full).isDirectory()) return join(full, 'index.html');
  return full;
}

const server = createServer((req, res) => {
  let file;
  try { file = resolve(req.url || '/'); } catch { file = null; }
  if (!file || !existsSync(file) || !statSync(file).isFile()) {
    const notFound = join(DIST, '404.html');
    if (existsSync(notFound)) {
      res.writeHead(404, { 'Content-Type': TYPES['.html'] });
      createReadStream(notFound).pipe(res);
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found\n');
    }
    return;
  }
  const size = statSync(file).size;
  const type = TYPES[extname(file).toLowerCase()] || 'application/octet-stream';
  const headers = { 'Content-Type': type, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache' };
  // Range requests, so video seeking works in every browser.
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
  if (range) {
    const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    if (start >= size || start > end) {
      res.writeHead(416, { 'Content-Range': `bytes */${size}` });
      res.end();
      return;
    }
    res.writeHead(206, { ...headers, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': end - start + 1 });
    if (req.method === 'HEAD') return res.end();
    createReadStream(file, { start, end }).pipe(res);
    return;
  }
  res.writeHead(200, { ...headers, 'Content-Length': size });
  if (req.method === 'HEAD') return res.end();
  createReadStream(file).pipe(res);
});

server.listen(PORT, HOST, () => {
  console.log(`Previewing dist/ at http://${HOST === '127.0.0.1' ? 'localhost' : HOST}:${PORT}/  (Ctrl+C to stop)`);
});
