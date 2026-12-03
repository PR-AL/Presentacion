# Fundamentos del control: concepto, importancia y principios

Presentación del Equipo 04 basada en el capítulo 6 de Münch Galindo, *Administración*. **9 diapositivas, 6 turnos, 5 integrantes.** Las tres preguntas al grupo están en la diapositiva 8; la actividad se hace de forma verbal.

## Archivos principales

| Archivo | Descripción |
| --- | --- |
| `slides.md` | 9 diapositivas en formato Slidev (con notas del ponente). |
| `Guion-de-exposicion.md` | Reparto por turnos, preguntas externas y actividad. |
| `style.css` | Sistema visual (tipografías, colores, tarjetas y animaciones). |
| `global-top.vue` | Botón opcional de música ambiental. |
| `Fundamentos-del-control.pdf` | Versión PDF vectorial, 9 páginas 16:9. |
| `Fundamentos-del-control.pptx` | Versión PPTX con las 9 diapositivas y notas. |
| `Vista-general.jpg` | Vista previa de todas las diapositivas. |
| `tools/deploy-pages.ps1` | Publicación del sitio en la rama `gh-pages`. |
| `docs/fuente-texto.txt` | Texto extraído del documento base (archivo local, excluido del repositorio público). |
| `public/img/` | Imágenes de Pexels. |
| `public/audio/` | Audio CC0 de Freesound. |

## Uso

```bash
npm run dev          # Presentación en http://localhost:3030
npm run pdf          # Regenerar el PDF
npm run pptx         # Regenerar el PPTX
npm run build        # Generar sitio estático en dist/
npm run deploy       # Compilar y publicar en GitHub Pages
npm run verify:web   # Verificar el sitio publicado
```

## Sitio web

La presentación está publicada como sitio web (Slidev SPA) en:

**https://pr-al.github.io/Presentacion/**

GitHub Pages sirve el contenido de la rama `gh-pages`. Para actualizarlo después de editar `slides.md` o `style.css`, ejecuta `npm run deploy`.

Atajos útiles: `Espacio` o `→` avanzar, `←` retroceder, `o` vista general, `f` pantalla completa.

## Animaciones

- Transición entre diapositivas: `fade` (0.5 s), con fundido de entrada y salida.
- Entrada escalonada (`fadeUp`) de títulos, tarjetas, listas e imágenes en cada diapositiva.
- Se respeta la preferencia del sistema `prefers-reduced-motion`.

## Créditos

Equipo 04: Alexander Martínez González, Omar Perrusquia Alegría, Adrian Alejandro Cruz Vélez, Sebastian Solorio Barrón y Luis Fernando Garfías Romero.

Imágenes: Pexels (licencia Pexels). Audio: «Long Ambient Pad» de indigo.cloud (Freesound, CC0). Recursos localizados mediante búsqueda con Browser MCP.
