import { readFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';

// Halaman yang belum dipindah ke Astro masih berupa HTML di public/.
// Hosting membukanya lewat URL bersih (/about-us); ini melakukan hal yang sama saat `npm run dev`.
const legacyPages = {
  name: 'legacy-pages',
  hooks: {
    'astro:server:setup': ({ server }) => {
      server.middlewares.use(async (req, res, next) => {
        const path = new URL(req.url, 'http://localhost').pathname;
        if (!/^\/(about-us|catalog|project|project\/[\w-]+)$/.test(path)) return next();
        try {
          const html = await readFile(new URL(`./public${path}.html`, import.meta.url));
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(html);
        } catch {
          next();
        }
      });
    },
  },
};

export default defineConfig({
  site: 'https://omahvisual.com',
  build: { format: 'file' },
  integrations: [legacyPages],
});
