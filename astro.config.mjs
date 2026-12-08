import { defineConfig } from 'astro/config';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sustituirMarcas } from './src/data/herramientas.js';

// Al terminar la construcción, sustituye en el HTML las marcas
// %%precio:…%%, %%fecha:…%%, %%enlace:…%% por los datos de src/data/herramientas.js.
function herramientas() {
  return {
    name: 'fichas-herramientas',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const raiz = fileURLToPath(dir);
        const recorrer = async (carpeta) => {
          for (const e of await readdir(carpeta, { withFileTypes: true })) {
            const ruta = join(carpeta, e.name);
            if (e.isDirectory()) await recorrer(ruta);
            else if (e.name.endsWith('.html')) {
              const html = await readFile(ruta, 'utf8');
              if (html.includes('%%')) await writeFile(ruta, sustituirMarcas(html));
            }
          }
        };
        await recorrer(raiz);
      }
    }
  };
}

export default defineConfig({
  site: 'https://conquecrear.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [herramientas()]
});
