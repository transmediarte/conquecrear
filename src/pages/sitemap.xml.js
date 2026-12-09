import { fases } from '../data/fases.js';
import { articulos } from '../data/articulos.js';

export function GET({ site }) {
  const rutas = [
    '/', '/calculadoras/', '/calculadoras/tarifa-freelance/', '/calculadoras/cuota-autonomos/', '/calculadoras/iva-irpf-factura/',
    '/como-probamos/', '/sobre-el-autor/', '/afiliacion/',
    '/aviso-legal/', '/privacidad/', '/cookies/',
    ...fases.map((f) => `/${f.slug}/`),
    ...fases.flatMap((f) => f.subcategorias.filter((s) => articulos.some((a) => a.fase === f.slug && a.subcategoria === s.slug)).map((s) => `/${f.slug}/${s.slug}/`))
  ];
  const fechas = Object.fromEntries(articulos.map((a) => [a.url, a.actualizado || a.fecha]));
  rutas.push(...articulos.map((a) => a.url));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rutas.map((r) => `  <url><loc>${new URL(r, site).href}</loc>${fechas[r] ? `<lastmod>${new Date(fechas[r]).toISOString().slice(0, 10)}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
