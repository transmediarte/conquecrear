import { defineConfig } from 'astro/config';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sustituirMarcas } from './src/data/herramientas.js';
import sharp from 'sharp';

// Al terminar la construcción, sustituye en el HTML las marcas
// %%precio:…%%, %%fecha:…%%, %%enlace:…%% por los datos de src/data/herramientas.js,
// y a las imágenes de dentro de los artículos les añade ancho, alto y carga diferida.
async function optimizarImagenes(html, raiz) {
  const etiquetas = html.match(/<img\b[^>]*>/g) || [];
  for (const tag of etiquetas) {
    const m = tag.match(/src="(\/articulos\/[^"]+\/[^"]+)"/);
    if (!m || /\swidth=/.test(tag)) continue;
    try {
      const { width, height } = await sharp(join(raiz, m[1])).metadata();
      const nuevo = tag.replace('<img', `<img width="${width}" height="${height}" loading="lazy" decoding="async"`);
      html = html.replace(tag, nuevo);
    } catch {}
  }
  return html;
}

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
              const original = await readFile(ruta, 'utf8');
              let html = original.includes('%%') ? sustituirMarcas(original) : original;
              if (html.includes('<img')) html = await optimizarImagenes(html, raiz);
              if (html !== original) await writeFile(ruta, html);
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
