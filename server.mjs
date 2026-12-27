// Server lokal untuk mengecek hasil build di dist/: `npm run build` lalu `npm run preview`
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('./dist', import.meta.url));
const port = Number(process.env.PORT) || 3000;
const types = {
  '.html': 'text/html; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.gif': 'image/gif', '.avif': 'image/avif', '.woff2': 'font/woff2', '.mp4': 'video/mp4',
};
const isFile = (p) => stat(p).then((s) => s.isFile(), () => false);

createServer(async (req, res) => {
  let path;
  try {
    path = normalize(decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
  } catch {
    res.writeHead(400).end();
    return;
  }
  const base = join(root, path === sep ? 'index.html' : path);
  let file = null;
  if (base.startsWith(root + sep)) {
    // /about-us -> about-us.html, sama seperti aturan di public/.htaccess
    for (const c of [base, base.replace(/[\\/]$/, '') + '.html']) {
      if (await isFile(c)) { file = c; break; }
    }
  }
  const status = file ? 200 : 404;
  file ??= join(root, '404.html');
  res.writeHead(status, {
    'Content-Type': types[extname(file)] ?? 'application/octet-stream',
    'Cache-Control': 'no-cache',
  });
  res.end(await readFile(file));
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));
