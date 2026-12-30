import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { extname, resolve, sep } from 'node:path';

const root = fileURLToPath(new URL('.', import.meta.url));
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.jpg': 'image/jpeg', '.png': 'image/png', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.json': 'application/json' };
const entryFiles = new Set(['index.html', 'styles.css', 'motion.css', 'app.js', 'place.json', 'actors.js', 'camera.js', 'model.js']);

export function createPreviewServer() {
  return createServer(async (request, response) => {
    if (!['GET', 'HEAD'].includes(request.method)) { response.writeHead(405, { Allow: 'GET, HEAD' }).end(); return; }
    try {
      const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
      const relative = path === '/' ? 'index.html' : path.slice(1);
      const filename = resolve(root, relative);
      if (!filename.startsWith(root + (root.endsWith(sep) ? '' : sep)) || (!entryFiles.has(relative) && !/^assets\/scenes\/[a-z0-9-]+\.(?:jpg|jpeg|png|webp)$/.test(relative))) {
        response.writeHead(404).end('Not found'); return;
      }
      const body = await readFile(filename);
      response.writeHead(200, { 'Content-Type': mime[extname(filename)] || 'application/octet-stream', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
      response.end(request.method === 'HEAD' ? undefined : body);
    } catch (error) {
      response.writeHead(error instanceof URIError ? 400 : error.code === 'ENOENT' ? 404 : 500).end('Unable to load resource');
    }
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const flag = process.argv.indexOf('--port');
  const port = Number(flag >= 0 ? process.argv[flag + 1] : process.env.PORT || 4352);
  const server = createPreviewServer();
  server.on('error', error => { console.error(`Preview failed: ${error.message}`); process.exitCode = 1; });
  server.listen(port, '127.0.0.1', () => console.log(`Place Flipbook: http://127.0.0.1:${port}/`));
}
