# Con Qué Crear

Web de conquecrear.com, hecha con Astro (HTML estático).

## Cómo se añade un artículo

Cada artículo es un archivo Markdown en `src/articulos/`. El nombre del archivo es la dirección del artículo.
Por ejemplo, `src/articulos/metricool-analisis.md` se publica en `/difundir/redes-sociales/metricool-analisis/`.

Encabezado de ejemplo:

```
---
titulo: "Metricool: análisis y opinión desde el uso real"
descripcion: "Qué ofrece Metricool, cuánto cuesta y para quién merece la pena."
fase: difundir            # crear | publicar | difundir | gestionar
subcategoria: redes-sociales
tipo: analisis            # analisis | comparativa | guia
fecha: 2027-01-15
actualizado: 2027-01-15
destacado: false
probado: true
veredicto: "Una línea, sin rodeos."
herramientas: [metricool]
borrador: false
---
```

Las fases y subcategorías están en `src/data/fases.js`.

## Lanzamiento

Mientras la web está en construcción no se indexa. Para lanzarla:
1. En `src/layouts/Base.astro`, cambiar `LANZADA` a `true`.
2. Sustituir `public/robots.txt` por la versión que indica el propio archivo.

## Enlaces de afiliado

En los artículos, los enlaces de afiliado se escriben en HTML con `rel="sponsored nofollow"` y, si se quiere, el nombre de la herramienta:

```html
<a href="https://..." rel="sponsored nofollow" data-herramienta="metricool">Ver planes de Metricool</a>
```

Umami cuenta cada clic como `clic-afiliado` (con destino, herramienta y página). El resto de enlaces externos se cuentan como `clic-externo`.

## Precios y enlaces de herramientas

Los precios, planes, fechas de comprobación y enlaces de afiliado están en `src/data/herramientas.js`.
En los artículos se usan marcas que se sustituyen al construir la web:

- `%%precio:hostinger:premium%%` → precio del plan
- `%%renovacion:hostinger:premium%%` → precio de renovación
- `%%mensual:metricool:starter%%` → precio con pago mensual
- `%%fecha:hostinger%%` → fecha de comprobación
- `%%nota:hostinger%%` → condiciones del precio
- `%%enlace:hostinger%%` → enlace de afiliado (o web oficial si aún no hay)

Al cambiar un dato en ese archivo, se actualiza en todos los artículos. Una marca mal escrita hace fallar la construcción, para que nunca se publique un precio roto.

## Amazon Afiliados

ID de afiliado: `conquecrear-21`. Enlace a un producto: `https://www.amazon.es/dp/ASIN?tag=conquecrear-21`, siempre con `rel="sponsored nofollow"`. El aviso obligatorio de Amazon ya está en el pie y en /afiliacion/. La cuenta es provisional hasta conseguir 3 ventas en 180 días (registro: 8 de diciembre de 2026).

## Calculadora de cuota de autónomos

Las tablas y el tipo están en `src/data/autonomos.js`. Cambian cada año: revisarlas en enero con la página oficial de la Seguridad Social y actualizar `anio`, `comprobado`, `tipo`, `tarifaPlana` y `tramos`.
