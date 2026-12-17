# AirbnbWeb

Sitio web del alojamiento de Omar: fotos, amenidades, reglas, ubicación aproximada y enlace directo para reservar en Airbnb. Bilingüe (ES/EN), optimizado para buscadores y asistentes de IA, publicado en GitHub Pages.

## Stack

- React 18 + TypeScript + Vite
- Tailwind CSS con tokens en variables CSS
- React Router 6
- GitHub Actions para desplegar en GitHub Pages

## Cómo correrlo

Requiere Node.js 20 o superior.

```sh
npm install
npm run dev
```

El servidor de desarrollo queda en `http://localhost:8080`.

```sh
npm run build     # revisión de tipos + build de producción
npm run preview   # previsualizar el build
npm run lint      # solo revisión de tipos
```

## Dónde se edita el contenido

Todo el texto y los datos del lugar viven en `src/content/listing.ts`. Los valores entre `[[ ]]` son pendientes. Al cambiar nombre, zona o capacidad, actualizar también `index.html`, `public/llms.txt` y `public/sitemap.xml` (ver `docs/SEO.md`).

## Publicar en GitHub Pages

1. Crear el repo `AirbnbWeb` en GitHub y subir este código a la rama `main`.
2. En el repo: Settings > Pages > Source: **GitHub Actions**.
3. Cada push a `main` despliega el sitio en `https://<usuario>.github.io/AirbnbWeb/`.

Con dominio propio: agregar `public/CNAME` con el dominio, cambiar `BASE_PATH` a `/` en `.github/workflows/deploy.yml` y actualizar las URL absolutas (`index.html`, `src/components/Seo.tsx`, `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`).

## Documentación

- `CLAUDE.md`: reglas de trabajo y del sitio para Claude Code y Cowork.
- `docs/SEO.md`: checklist de SEO y GEO.
- `docs/UI-REFERENCIAS.md`: plantilla para evaluar repos de referencia de UI.
- `docs/AGENTES.md`: hoja de ruta de agentes.
- `docs/PROMPT-ARRANQUE.md`: prompt para abrir el proyecto nuevo.
