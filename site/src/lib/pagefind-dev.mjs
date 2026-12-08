// Serves the last built search index during `astro dev`, so the search page
// works there too. The index is only as fresh as the last `pnpm build`.
import { createReadStream, statSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const types = { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };

export function pagefindDev({ base = '/' } = {}) {
  return {
    name: 'pagefind-dev',
    hooks: {
      'astro:server:setup': ({ server, logger }) => {
        const root = fileURLToPath(new URL('../../dist/pagefind/', import.meta.url));
        const prefix = `${base}pagefind/`;
        try {
          statSync(root);
          logger.info('Serving the search index from the last build (dist/pagefind).');
        } catch {
          logger.info('No search index yet; run `pnpm build` once to use search in dev.');
        }
        server.middlewares.use((req, res, next) => {
          const path = decodeURIComponent((req.url ?? '').split('?')[0]);
          if (!path.startsWith(prefix)) return next();
          const file = resolve(root, path.slice(prefix.length));
          // Stay inside dist/pagefind.
          if (!file.startsWith(root.endsWith(sep) ? root : root + sep)) return next();
          try {
            if (!statSync(file).isFile()) return next();
          } catch {
            return next();
          }
          res.setHeader('Content-Type', types[extname(file)] ?? 'application/octet-stream');
          res.setHeader('Cache-Control', 'no-store');
          createReadStream(file).pipe(res);
        });
      },
    },
  };
}
