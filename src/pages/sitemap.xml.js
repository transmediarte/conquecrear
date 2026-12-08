import { fases } from '../data/fases.js';
import { articulos } from '../data/articulos.js';

export function GET({ site }) {
  const rutas = [
    '/', '/calculadoras/', '/calculadoras/tarifa-freelance/', '/calculadoras/cuota-autonomos/',
    '/como-probamos/', '/sobre-el-autor/', '/afiliacion/',
    '/aviso-legal/', '/privacidad/', '/cookies/',
    ...fases.map((f) => `/${f.slug}/`),
    ...fases.flatMap((f) => f.subcategorias.map((s) => `/${f.slug}/${s.slug}/`)),
    ...articulos.map((a) => a.url)
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rutas.map((r) => `  <url><loc>${new URL(r, site).href}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
