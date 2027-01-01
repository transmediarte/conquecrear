// Fichas de herramientas: precios, planes y enlaces en un único sitio.
// Los artículos los usan con estas marcas, que se sustituyen al construir la web:
//   %%precio:herramienta:plan%%      → precio del plan (ej. 1,79 €)
//   %%renovacion:herramienta:plan%%  → precio de renovación
//   %%fecha:herramienta%%            → fecha de comprobación (ej. 8 de diciembre de 2026)
//   %%nota:herramienta%%             → condiciones del precio (IVA, permanencia…)
//   %%enlace:herramienta%%           → enlace de afiliado (o web oficial si no hay)
// Al cambiar un precio aquí, se actualiza en todos los artículos.

export const herramientas = {
  hostinger: {
    nombre: 'Hostinger',
    web: 'https://www.hostinger.com/es/precios',
    enlace: null, // PENDIENTE: enlace del programa de recomendados/afiliados
    comprobado: '2027-01-01',
    nota: 'sin IVA, contratando 48 meses',
    planes: {
      single: { nombre: 'Single', precio: 1.49, renovacion: 6.99 },
      premium: { nombre: 'Premium', precio: 1.99, renovacion: 9.99 },
      unlimited: { nombre: 'Unlimited', precio: 2.99, renovacion: 16.99 },
      cloud: { nombre: 'Pro', precio: 6.99, renovacion: 23.99 } // antes «Cloud Startup»; Hostinger lo llama ahora Pro (cloud)
    }
  },
  metricool: {
    nombre: 'Metricool',
    web: 'https://metricool.com/es/premium/',
    enlace: "https://i.mtr.cool/conquecrear",
    comprobado: '2027-01-01',
    nota: 'sin IVA, con pago anual',
    planes: {
      free: { nombre: 'Free', precio: 0 },
      starter: { nombre: 'Starter', precio: 16, mensual: 20 },
      advanced: { nombre: 'Advanced', precio: 43, mensual: 54 }
    }
  },
  procreate: {
    nombre: 'Procreate',
    web: 'https://apps.apple.com/es/app/procreate/id425073498',
    enlace: null, // Sin programa de afiliados: se usa la web oficial
    comprobado: '2026-12-08',
    nota: 'pago único en la App Store española',
    planes: {
      app: { nombre: 'Procreate', precio: 14.99 }
    }
  },
  'huion-kamvas-13': {
    nombre: 'Huion Kamvas 13 (Gen 3)',
    web: 'https://www.huion.com/es/pen_display/Kamvas/kamvas-13-gen-3.html',
    enlace: 'https://www.amazon.es/dp/B0CXXMJLB9?tag=conquecrear-21',
    comprobado: '2026-12-08',
    nota: 'precio de lanzamiento en Europa, IVA incluido; varía según tienda y ofertas',
    planes: {
      base: { nombre: 'Kamvas 13 (Gen 3)', precio: 279 }
    }
  },
  'wacom-cintiq-16': {
    nombre: 'Wacom Cintiq 16 (2025)',
    web: 'https://www.wacom.com/es-es/products/pen-displays/wacom-cintiq',
    enlace: 'https://www.amazon.es/dp/B0FGJWLXHS?tag=conquecrear-21',
    comprobado: '2026-12-08',
    nota: 'precio en una tienda española, IVA incluido; varía según tienda y ofertas',
    planes: {
      base: { nombre: 'Cintiq 16 (2025)', precio: 771.73 }
    }
  },
  'xppen-artist-13-pro': {
    nombre: 'XPPen Artist 13.3 Pro V2',
    web: 'https://www.xp-pen.com/la-es/product/artist-13-3-pro-v2.html',
    enlace: 'https://www.amazon.es/dp/B0DM1SCWWF?tag=conquecrear-21',
    comprobado: '2026-12-08',
    nota: 'precio variable según tienda',
    planes: {}
  }
};

const euros = (n) => n === 0 ? 'gratis' : new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: Number.isInteger(n) ? 0 : 2 }).format(n);
const fecha = (f) => new Date(f).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export function resolverMarca(tipo, id, plan) {
  const h = herramientas[id];
  if (!h) throw new Error(`Herramienta desconocida en %%${tipo}:${id}%%`);
  if (tipo === 'fecha') return fecha(h.comprobado);
  if (tipo === 'nota') return h.nota;
  if (tipo === 'enlace') return h.enlace || h.web;
  const p = h.planes[plan];
  if (!p) throw new Error(`Plan desconocido en %%${tipo}:${id}:${plan}%%`);
  if (tipo === 'precio') return euros(p.precio);
  if (tipo === 'renovacion') return euros(p.renovacion);
  if (tipo === 'mensual') return euros(p.mensual);
  throw new Error(`Marca desconocida: %%${tipo}%%`);
}

export const MARCA = /%%(precio|renovacion|mensual|fecha|nota|enlace):([a-z0-9-]+)(?::([a-z0-9-]+))?%%/g;
export const sustituirMarcas = (texto) => texto.replace(MARCA, (_, t, id, plan) => resolverMarca(t, id, plan));
