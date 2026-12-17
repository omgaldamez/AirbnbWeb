# CLAUDE.md

Guía para Claude (Code y Cowork) al trabajar en este repositorio.

## Qué es este proyecto

Sitio web propio de un alojamiento que Omar renta en Airbnb. Objetivos, en orden:

1. Presentar el lugar con buenas fotos, amenidades, reglas y ubicación aproximada.
2. Posicionarse en buscadores (SEO) y en asistentes de IA (GEO, vía `llms.txt` y datos estructurados).
3. Llevar al huésped a reservar en el anuncio de Airbnb (CTA principal).
4. Más adelante: agentes (concierge para preguntas frecuentes, captura de consultas vía n8n). Ver `docs/AGENTES.md`.

Se publica en GitHub Pages con GitHub Actions.

## Comandos

```bash
npm install
npm run dev          # servidor local en http://localhost:8080
npm run build        # build de producción (genera dist/ y dist/404.html)
npm run preview      # previsualizar el build
npm run lint         # revisión de tipos con tsc
```

## Stack

- React 18 + TypeScript + Vite
- Tailwind CSS 3 con tokens de color en variables CSS (`src/index.css`), para cambiar la identidad visual sin tocar componentes
- React Router 6 (`BrowserRouter` con `basename` = `import.meta.env.BASE_URL`)
- Sin backend por ahora

La UI definitiva se decide después de investigar repositorios de referencia (`docs/UI-REFERENCIAS.md`). Mientras tanto los componentes son sobrios y fáciles de reemplazar.

## Estructura

- `src/content/listing.ts`: fuente única de verdad del contenido (textos ES/EN, amenidades, reglas, URL del anuncio). Toda la UI lee de aquí. Al cambiar datos clave (nombre, ciudad, capacidad) actualizar también `index.html` (meta y JSON-LD), `public/llms.txt` y `public/sitemap.xml`.
- `src/lib/i18n.tsx`: idioma ES/EN, guardado en `localStorage` como `preferred_language`.
- `src/pages/`: una página por ruta. Rutas actuales: `/`, `/reglas`, `/ubicacion`.
- `src/components/`: piezas reutilizables (Header, Footer, Seo, Gallery, etc.).
- `public/`: `robots.txt`, `sitemap.xml`, `llms.txt`, `og-image.png` (pendiente), `images/`.
- `docs/`: SEO, agentes, referencias de UI y prompt de arranque.

## Despliegue (GitHub Pages)

- Workflow en `.github/workflows/deploy.yml`, se dispara con push a `main`.
- `BASE_PATH` controla la ruta base: `/AirbnbWeb/` si se sirve en `usuario.github.io/AirbnbWeb`, `/` si hay dominio propio. Se define en el workflow.
- `vite.config.ts` copia `index.html` a `404.html` para que las rutas profundas funcionen en Pages.
- Con dominio propio: agregar `public/CNAME`, cambiar `BASE_PATH` a `/` y actualizar las URL absolutas en `index.html`, `robots.txt`, `sitemap.xml` y `llms.txt`.

## Reglas de trabajo (preferencias del dueño)

- Responder en español de México, tuteo. Sin emojis, sin guiones largos (em-dash) y sin construcciones de contraste tipo "X, no solo Y" o "X, no Y". Frases afirmativas directas. Aplica también a los textos del sitio.
- Omar hace `git commit` y `git push` él mismo. Preparar cambios y sugerir mensaje de commit. Nunca hacer push, borrar archivos en lote ni reescribir historial sin aprobación explícita.
- Nunca imprimir secretos (keys, tokens, contraseñas) en el chat. Enmascarar todo menos los primeros caracteres.
- Correcciones de bugs: aplicar directo. Cambios de gusto o diseño: proponer con opción A/B, con el comportamiento actual por defecto.
- Notas de trabajo locales en `_local/` (excluida de git). Si existe `_local/ESTADO_ACTUAL.md`, leerla primero y actualizarla en puntos de cierre natural (fin de una tarea o antes de cambiar de herramienta).
- Reparto de herramientas: build, tsc, lint, git y despliegue van en Claude Code. Decisiones, contenido, documentación y diseño de agentes van en Cowork. Decirlo cuando una tarea encaje mejor en la otra herramienta.

## Reglas específicas de un sitio de alojamiento

- **Privacidad y seguridad del lugar.** El repo es público. Nunca poner en el código ni en `public/`: dirección exacta, número interior, códigos de acceso, contraseña del WiFi, teléfono personal, nombres de vecinos o fotos donde se lean placas o números. La ubicación pública es la zona o colonia con un mapa aproximado. La guía completa para huéspedes confirmados vive fuera del repo (o detrás de un mecanismo privado que se defina después).
- **Marca de Airbnb.** Sin logo de Airbnb y sin imitar su interfaz. Se enlaza al anuncio con texto simple ("Reservar en Airbnb"). El sitio luce como del anfitrión.
- **Reseñas reales.** Solo reseñas de huéspedes reales del anuncio, con nombre de pila y fecha tal como aparecen, y enlace al anuncio como fuente. Nunca inventar ni redactar testimonios.
- **Precios y disponibilidad.** Sin precios fijos en el sitio salvo que Omar lo pida, porque cambian seguido. La disponibilidad se consulta en Airbnb (o vía iCal en una fase posterior).
- **Fotos.** Formato WebP, ancho máximo 1920 px, `alt` descriptivo en español, `width` y `height` declarados, `loading="lazy"` salvo la foto principal.
- **SEO.** Cada página nueva lleva título, descripción y URL canónica vía el componente `Seo`, y se agrega a `public/sitemap.xml`. Checklist completo en `docs/SEO.md`.
