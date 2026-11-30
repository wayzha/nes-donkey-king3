import { serve } from 'bun';
import { join } from 'path';

const ROOT = import.meta.dir;
const PORT = 3000;

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.gba': 'application/octet-stream',
  '.png': 'image/png',
  '.json': 'application/json',
  '.wasm': 'application/wasm',
};

serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    let path = url.pathname === '/' ? '/index.html' : url.pathname;
    const filePath = join(ROOT, path);
    const file = Bun.file(filePath);

    if (await file.exists()) {
      const ext = path.substring(path.lastIndexOf('.'));
      return new Response(file, {
        headers: {
          'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
        },
      });
    }

    return new Response('Not Found', { status: 404 });
  },
});

console.log(`🦍 Donkey Kong dev server → http://localhost:${PORT}`);
