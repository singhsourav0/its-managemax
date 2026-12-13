import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { statSync } from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { defineConfig, loadEnv, Plugin } from 'vite';

// Runs netlify/functions/send-mail.mjs locally during `npm run dev`.
function localMailPlugin(mode: string): Plugin {
  return {
    name: 'local-mail',
    configureServer(server) {
      Object.assign(process.env, loadEnv(mode, process.cwd(), ''));
      server.middlewares.use('/.netlify/functions/send-mail', async (req, res) => {
        const chunks: Buffer[] = [];
        for await (const chunk of req) chunks.push(Buffer.from(chunk));
        const fnPath = path.resolve(process.cwd(), 'netlify/functions/send-mail.mjs');
        const mod = await import(`${pathToFileURL(fnPath).href}?v=${statSync(fnPath).mtimeMs}`);
        const out = await mod.handler({
          httpMethod: req.method || 'GET',
          headers: req.headers,
          body: Buffer.concat(chunks).toString('utf8'),
        });
        res.statusCode = out.statusCode || 200;
        Object.entries(out.headers || {}).forEach(([k, v]) => res.setHeader(k, String(v)));
        res.end(out.body || '');
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  base: '/',
  plugins: [react(), tailwindcss(), localMailPlugin(mode)],
  resolve: {
    alias: { '@': path.resolve(__dirname, '.') },
  },
}));
