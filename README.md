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
