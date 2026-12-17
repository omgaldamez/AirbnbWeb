# Prompt de arranque: proyecto AirbnbWeb

Pegar esto al abrir el proyecto nuevo (Cowork o Claude Code) con la carpeta `AirbnbWeb` conectada.

---

Vamos a trabajar en AirbnbWeb, el sitio web de mi alojamiento en Airbnb. La carpeta ya tiene un esqueleto funcional (Vite + React + TypeScript + Tailwind, bilingüe ES/EN, con SEO montado y despliegue a GitHub Pages por Actions).

Antes de cualquier cosa lee `CLAUDE.md` (reglas de trabajo y del sitio) y, si existe, `_local/ESTADO_ACTUAL.md`. No releas documentos que ya estén en la conversación.

Estado actual:
- El código compila (`npm run build`) y genera `dist/` con `404.html` para rutas profundas.
- Rutas: `/`, `/reglas`, `/ubicacion`.
- Todo el contenido vive en `src/content/listing.ts`; los valores entre `[[ ]]` son pendientes.
- SEO: meta, OG, JSON-LD `VacationRental`, `robots.txt`, `sitemap.xml` y `llms.txt` con pendientes. Checklist en `docs/SEO.md`.
- La UI es provisional. Los colores están en variables CSS en `src/index.css`.

Siguientes pasos, en este orden:
1. Investigar repositorios de GitHub para la UI y llenar `docs/UI-REFERENCIAS.md`. Proponer 3 opciones con pros y contras antes de tocar código.
2. Llenar el contenido real conmigo (nombre, zona, capacidad, amenidades, reglas, reseñas reales, fotos).
3. Crear el repo en GitHub y publicar (yo hago commit y push).
4. Checklist SEO posterior al despliegue.
5. Más adelante, agentes según `docs/AGENTES.md`.

Recuerda: el repo es público, así que nada de dirección exacta, códigos, WiFi ni teléfono en el código.
