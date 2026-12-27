// Lee todos los artículos de src/articulos/*.md y los ordena por fecha.
// Campos del encabezado de cada artículo:
// titulo, descripcion, fase, subcategoria, tipo (analisis | comparativa | guia | opinion),
// fecha (AAAA-MM-DD), actualizado, destacado (true/false), probado (true/false),
// veredicto, herramientas (lista), imagen (ruta en public, 1200 × 675), imagenAlt,
// procedencia (texto: de dónde sale el producto o la licencia; se muestra en la cabecera),
// tituloSeo (opcional: etiqueta <title> distinta del H1)
const modulos = import.meta.glob('../articulos/*.md', { eager: true });

export const articulos = Object.entries(modulos)
  .map(([ruta, mod]) => {
    const slug = ruta.split('/').pop().replace(/\.md$/, '');
    const d = mod.frontmatter || {};
    return {
      slug,
      ...d,
      url: `/${d.fase}/${d.subcategoria}/${slug}/`,
      Content: mod.Content
    };
  })
  .filter((a) => !a.borrador)
  .sort((a, b) => String(b.fecha).localeCompare(String(a.fecha)));

export const tipos = { analisis: 'Análisis', comparativa: 'Comparativa', guia: 'Guía', opinion: 'Opinión' };
