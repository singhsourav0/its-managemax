import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { statSync } from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { defineConfig, loadEnv, Plugin } from 'vite';

/** Runs Netlify Functions locally inside Vite dev server (`npm run dev`) using `.env`. */
function localNetlifyMailMiddleware(mode: string): Plugin {
  return {
    name: 'local-netlify-mail-middleware',
    configureServer(server) {
      Object.assign(process.env, loadEnv(mode, process.cwd(), ''));
      server.middlewares.use('/.netlify/functions/send-mail', async (req, res) => {
        if (!process.env.SMTP_PASS || !process.env.PGPASSWORD) {
          Object.assign(process.env, loadEnv(mode, process.cwd(), ''));
        }
        const chunks: Buffer[] = [];
        for await (const chunk of req) {
          chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
        }
        const body = Buffer.concat(chunks).toString('utf8');
        try {
          const fnPath = path.resolve(process.cwd(), 'netlify/functions/send-mail.mjs');
          const mtime = statSync(fnPath).mtimeMs;
          const fnUrl = `${pathToFileURL(fnPath).href}?v=${mtime}`;
          const mod = (await import(fnUrl)) as {
            handler: (event: Record<string, unknown>) => Promise<{
              statusCode?: number;
              headers?: Record<string, string>;
              body?: string;
            }>;
          };
          const result = await mod.handler({
            httpMethod: req.method || 'GET',
            headers: req.headers,
            body,
          });
          res.statusCode = result.statusCode || 200;
          if (result.headers) {
            for (const [key, val] of Object.entries(result.headers)) {
              res.setHeader(key, String(val));
            }
          }
          res.end(result.body || '');
        } catch (err) {
          console.error('Local Netlify function error:', err);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ ok: false, error: 'Local function execution failed.' }));
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  return {
    base: '/',
    plugins: [react(), tailwindcss(), localNetlifyMailMiddleware(mode)],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
  };
});
